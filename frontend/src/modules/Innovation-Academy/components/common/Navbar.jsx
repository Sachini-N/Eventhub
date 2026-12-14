import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { CONTACT_HREF } from '../../../../common/navigation';
import traceLogoGradient from '../../../../../../TRACE_Complete_Branding/assets/logos/svg/trace-logo-gradient.svg';
import traceLogoWhite from '../../../../../../TRACE_Complete_Branding/assets/logos/svg/trace-logo-white.svg';
import { useAuth } from '../../context/AuthContext';
import { toast } from '../../context/ToastContext';
import { userService } from '../../services/api';
import {
  Menu,
  X,
  User,
  LogOut,
  LayoutDashboard,
  Shield,
  ChevronDown,
  BookOpen,
  Calendar,
  GraduationCap,
  Sparkles,
  Bell,
  MessageSquare,
  CheckCircle2,
} from 'lucide-react';

export default function Navbar({ overlayHero = false }) {
  const { user, isAuthenticated, isAdmin, logout, openLoginModal, openRegisterModal } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [programsDropdownOpen, setProgramsDropdownOpen] = useState(false);
  const [workshopsDropdownOpen, setWorkshopsDropdownOpen] = useState(false);
  const [academyDropdownOpen, setAcademyDropdownOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const profileRef = useRef(null);
  const programsRef = useRef(null);
  const workshopsRef = useRef(null);
  const notificationsRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Fetch notifications for authenticated user
  const fetchNotifications = async () => {
    if (!isAuthenticated) return;
    try {
      const res = await userService.getNotifications();
      if (res.success && Array.isArray(res.data)) {
        setNotifications(res.data);
      }
    } catch (err) {
      // Ignore background notification fetch errors
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchNotifications();
      const interval = setInterval(fetchNotifications, 20000);
      return () => clearInterval(interval);
    } else {
      setNotifications([]);
    }
  }, [isAuthenticated]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleMarkNotificationRead = async (id, link) => {
    try {
      await userService.markNotificationRead(id);
      setNotifications((prev) =>
        prev.map((n) => (n._id === id || n.id === id ? { ...n, read: true } : n))
      );
    } catch (err) {
      console.warn('Failed to mark notification read:', err.message);
    }
    setNotificationsOpen(false);
    if (link) {
      navigate(link);
    }
  };

  const handleMarkAllRead = async () => {
    const unreadList = notifications.filter((n) => !n.read);
    for (const n of unreadList) {
      try {
        await userService.markNotificationRead(n._id || n.id);
      } catch (err) { }
    }
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileMenuOpen(false);
      }
      if (programsRef.current && !programsRef.current.contains(event.target)) {
        setProgramsDropdownOpen(false);
      }
      if (workshopsRef.current && !workshopsRef.current.contains(event.target)) {
        setWorkshopsDropdownOpen(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target)) {
        setNotificationsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavClick = (target) => {
    setMobileMenuOpen(false);
    setProgramsDropdownOpen(false);
    setWorkshopsDropdownOpen(false);

    if (target === '/') {
      if (location.pathname === '/') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        navigate('/');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (target.startsWith('#')) {
      if (location.pathname === '/') {
        const el = document.querySelector(target);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        navigate('/' + target);
      }
      return;
    }

    navigate(target);
  };

  useEffect(() => {
    if (!overlayHero) {
      setScrolled(false);
      return;
    }
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [overlayHero]);

  const isTransparent = overlayHero && !scrolled && !mobileMenuOpen;

  const isWorkshopRoute =
    location.pathname.startsWith('/workshops') ||
    location.pathname.includes('/workshops/') ||
    location.pathname === '/participant/workshops';

  const isProgramRoute =
    (location.pathname.startsWith('/programs') && !isWorkshopRoute) ||
    location.pathname === '/participant/programs';

  const handleProgramsClick = () => {
    setProgramsDropdownOpen(false);
    setWorkshopsDropdownOpen(false);
    setMobileMenuOpen(false);
    if (location.pathname === '/programs') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/programs');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleWorkshopsClick = () => {
    setWorkshopsDropdownOpen(false);
    setProgramsDropdownOpen(false);
    setMobileMenuOpen(false);
    if (location.pathname === '/workshops') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/workshops');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header
      data-over-hero={isTransparent ? '' : undefined}
      className={`academy-navigation ${overlayHero ? 'fixed top-0 inset-x-0' : 'sticky top-0'
        } z-50 transition-all duration-300 ${isTransparent
          ? 'bg-gradient-to-b from-trace-ink/75 via-trace-ink/35 to-transparent border-b border-transparent'
          : 'bg-white/95 backdrop-blur-md border-b border-trace-line/80 shadow-2xs'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between h-20">
          {/* Logo Lockup */}
          <a href="/home" className="flex items-center group py-2 pl-1 shrink-0">
            <img
              src={isTransparent ? traceLogoWhite : traceLogoGradient}
              alt="TRACE Sri Lanka"
              className="w-24 h-auto object-contain"
              loading="lazy" decoding="async"
            />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6">
            <a
              href="/home"
              className={`text-[14px] xl:text-[15px] font-semibold transition-colors whitespace-nowrap ${isTransparent ? 'text-white/90 hover:text-trace-iris-soft' : 'text-trace-ink hover:text-trace-royal'
                }`}
            >
              Home
            </a>
            <a
              href="/about"
              className={`text-[14px] xl:text-[15px] font-semibold transition-colors whitespace-nowrap ${isTransparent ? 'text-white/90 hover:text-trace-iris-soft' : 'text-trace-copy hover:text-trace-royal'
                }`}
            >
              About
            </a>
            <a
              href="/projects"
              className={`text-[14px] xl:text-[15px] font-semibold transition-colors whitespace-nowrap ${isTransparent ? 'text-white/90 hover:text-trace-iris-soft' : 'text-trace-copy hover:text-trace-royal'
                }`}
            >
              Projects
            </a>

            {/* Innovation Academy Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setAcademyDropdownOpen(true)}
              onMouseLeave={() => setAcademyDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => handleNavClick('/')}
                className={`academy-navigation__active text-[14px] xl:text-[15px] font-semibold transition-colors py-2 cursor-pointer inline-flex items-center gap-1 whitespace-nowrap ${isTransparent ? 'text-trace-iris-soft' : 'text-trace-royal'
                  }`}
              >
                <span>Innovation Academy</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${academyDropdownOpen ? 'rotate-180' : ''
                    }`}
                />
              </button>

              {academyDropdownOpen && (
                <div className="absolute left-0 top-full pt-1.5 w-60 z-50">
                  <div className="rounded-xl bg-white border border-trace-line shadow-xl py-2 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => {
                        setAcademyDropdownOpen(false);
                        handleNavClick('/');
                      }}
                      className="w-full text-left flex items-center gap-3 px-4 py-2 text-xs font-semibold text-trace-copy hover:bg-trace-iris-light hover:text-trace-royal transition-colors"
                    >
                      <GraduationCap className="w-4 h-4 text-trace-royal shrink-0" />
                      <span>Academy Home</span>
                    </button>
                    <Link
                      to="/programs"
                      onClick={() => setAcademyDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-2 text-xs font-semibold text-trace-copy hover:bg-trace-iris-light hover:text-trace-royal transition-colors"
                    >
                      <BookOpen className="w-4 h-4 text-trace-royal shrink-0" />
                      <span>Programs</span>
                    </Link>
                    {isAuthenticated && (
                      <Link
                        to="/participant/programs"
                        onClick={() => setAcademyDropdownOpen(false)}
                        className="flex items-center gap-3 px-4 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-50 transition-colors"
                      >
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>My Programs</span>
                      </Link>
                    )}
                    <Link
                      to="/workshops"
                      onClick={() => setAcademyDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-2 text-xs font-semibold text-trace-copy hover:bg-trace-iris-light hover:text-trace-royal transition-colors"
                    >
                      <Calendar className="w-4 h-4 text-trace-royal shrink-0" />
                      <span>Workshops</span>
                    </Link>
                    {isAuthenticated && (
                      <Link
                        to="/participant/workshops"
                        onClick={() => setAcademyDropdownOpen(false)}
                        className="flex items-center gap-3 px-4 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-50 transition-colors"
                      >
                        <Sparkles className="w-4 h-4 shrink-0" />
                        <span>My Workshops</span>
                      </Link>
                    )}
                    <Link
                      to="/facilitators"
                      onClick={() => setAcademyDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-2 text-xs font-semibold text-trace-copy hover:bg-trace-iris-light hover:text-trace-royal transition-colors"
                    >
                      <User className="w-4 h-4 text-trace-royal shrink-0" />
                      <span>Facilitator</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setAcademyDropdownOpen(false);
                        handleNavClick('/contact');
                      }}
                      className="w-full text-left flex items-center gap-3 px-4 py-2 text-xs font-semibold text-trace-copy hover:bg-trace-iris-light hover:text-trace-royal transition-colors border-t border-trace-line mt-1 pt-2"
                    >
                      <MessageSquare className="w-4 h-4 text-trace-royal shrink-0" />
                      <span>Academy Contact</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <a
              href="/events"
              className={`text-[14px] xl:text-[15px] font-semibold transition-colors whitespace-nowrap ${isTransparent ? 'text-white/90 hover:text-trace-iris-soft' : 'text-trace-copy hover:text-trace-royal'
                }`}
            >
              Events
            </a>
            <a
              href="/spaces"
              className={`text-[14px] xl:text-[15px] font-semibold transition-colors whitespace-nowrap ${isTransparent ? 'text-white/90 hover:text-trace-iris-soft' : 'text-trace-copy hover:text-trace-royal'
                }`}
            >
              Spaces
            </a>
            <a
              href="/community"
              className={`text-[14px] xl:text-[15px] font-semibold transition-colors whitespace-nowrap ${isTransparent ? 'text-white/90 hover:text-trace-iris-soft' : 'text-trace-copy hover:text-trace-royal'
                }`}
            >
              Community
            </a>
            <a
              href="/blog"
              className={`text-[14px] xl:text-[15px] font-semibold transition-colors whitespace-nowrap ${isTransparent ? 'text-white/90 hover:text-trace-iris-soft' : 'text-trace-copy hover:text-trace-royal'
                }`}
            >
              Blog
            </a>

          </nav>

          {/* Right Action Buttons / User Profile */}
          <div className="hidden lg:flex items-center gap-3">
            {isAuthenticated ? (
              <>
                {/* Notification Bell Dropdown */}
                <div className="relative" ref={notificationsRef}>
                  <button
                    type="button"
                    onClick={() => setNotificationsOpen(!notificationsOpen)}
                    className={`relative p-2 rounded-full border transition-all cursor-pointer ${isTransparent
                        ? 'border-white/25 bg-white/15 hover:bg-white/25 text-white backdrop-blur-md'
                        : 'border-trace-line hover:border-trace-royal bg-white hover:bg-trace-surface text-trace-copy hover:text-trace-royal'
                      }`}
                    aria-label="View notifications"
                    title="Notifications & Admin Replies"
                  >
                    <Bell className="w-4 h-4" />
                    {unreadCount > 0 && (
                      <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-red-600 text-white text-[10px] font-black flex items-center justify-center animate-pulse shadow-sm">
                        {unreadCount > 9 ? '9+' : unreadCount}
                      </span>
                    )}
                  </button>

                  {/* Notification Dropdown Menu */}
                  {notificationsOpen && (
                    <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-white border border-trace-line shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
                      {/* Header */}
                      <div className="px-4 py-3 bg-trace-iris-tint border-b border-trace-line flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Bell className="w-4 h-4 text-trace-royal" />
                          <h4 className="text-xs font-bold text-trace-ink">Notifications &amp; Replies</h4>
                          {unreadCount > 0 && (
                            <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-trace-iris-light text-trace-royal">
                              {unreadCount} new
                            </span>
                          )}
                        </div>
                        {unreadCount > 0 && (
                          <button
                            onClick={handleMarkAllRead}
                            className="text-[11px] font-semibold text-trace-royal hover:underline cursor-pointer"
                          >
                            Mark all read
                          </button>
                        )}
                      </div>

                      {/* Notification Items List */}
                      <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                        {notifications.length > 0 ? (
                          notifications.slice(0, 6).map((n) => (
                            <div
                              key={n._id || n.id}
                              onClick={() => handleMarkNotificationRead(n._id || n.id, n.link || '/participant/notifications')}
                              className={`p-3.5 hover:bg-trace-surface transition-colors cursor-pointer flex items-start gap-3 ${!n.read ? 'bg-trace-iris-tint/70' : ''
                                }`}
                            >
                              <div className="w-8 h-8 rounded-lg bg-trace-iris-light text-trace-royal flex items-center justify-center shrink-0 mt-0.5">
                                {n.title?.toLowerCase().includes('reply') ? (
                                  <MessageSquare className="w-4 h-4 text-trace-royal" />
                                ) : (
                                  <Bell className="w-4 h-4 text-trace-royal" />
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between gap-1 mb-0.5">
                                  <h5 className="text-xs font-bold text-trace-ink truncate">
                                    {n.title}
                                  </h5>
                                  {!n.read && (
                                    <span className="w-2 h-2 rounded-full bg-trace-iris shrink-0"></span>
                                  )}
                                </div>
                                <p className="text-[11px] text-trace-copy line-clamp-2 leading-relaxed">
                                  {n.message}
                                </p>
                                <span className="text-[9px] text-slate-400 block mt-1">
                                  {new Date(n.createdAt).toLocaleTimeString([], {
                                    hour: '2-digit',
                                    minute: '2-digit',
                                  })}{' '}
                                  • {new Date(n.createdAt).toLocaleDateString()}
                                </span>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="py-8 text-center px-4">
                            <Bell className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                            <p className="text-xs font-semibold text-trace-copy">No notifications yet</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">
                              When staff reply to your messages, they will appear here.
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Footer */}
                      <div className="p-2.5 bg-trace-surface border-t border-trace-line text-center">
                        <Link
                          to="/participant/notifications"
                          onClick={() => setNotificationsOpen(false)}
                          className="text-xs font-bold text-trace-royal hover:underline"
                        >
                          View All Notifications
                        </Link>
                      </div>
                    </div>
                  )}
                </div>

                {/* Profile Pill Trigger Button */}
                <div className="relative" ref={profileRef}>
                  <button
                    onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                    className="flex items-center gap-2.5 p-1.5 pl-2 pr-3 rounded-full border border-trace-line hover:border-trace-royal bg-white hover:bg-trace-surface transition-all shadow-sm group cursor-pointer"
                    aria-expanded={profileMenuOpen}
                  >
                    {/* Avatar Circle with Unread Dot */}
                    <div className="relative">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-trace-royal to-trace-iris-hover text-white flex items-center justify-center font-bold text-xs shadow-inner">
                        {user?.avatar ? (
                          <img
                            src={user.avatar}
                            alt={user.name}
                            className="w-full h-full object-cover rounded-full"
                            loading="lazy" decoding="async"
                          />
                        ) : (
                          <span>
                            {user?.name
                              ? user.name
                                .split(' ')
                                .map((n) => n[0])
                                .join('')
                                .slice(0, 2)
                                .toUpperCase()
                              : 'U'}
                          </span>
                        )}
                      </div>
                      {unreadCount > 0 && (
                        <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-red-600 rounded-full border-2 border-white animate-pulse"></span>
                      )}
                    </div>

                    {/* Name & Role Text */}
                    <div className="flex flex-col text-left">
                      <span className="text-xs font-bold text-trace-ink group-hover:text-trace-royal transition-colors max-w-[140px] truncate leading-tight">
                        {user?.name || 'My Profile'}
                      </span>
                      <span className="text-[10px] text-trace-muted font-medium leading-none">
                        {isAdmin ? 'Administrator' : 'Participant'}
                      </span>
                    </div>

                    <ChevronDown
                      className={`w-3.5 h-3.5 text-slate-400 group-hover:text-trace-royal transition-transform duration-200 ${profileMenuOpen ? 'rotate-180 text-trace-royal' : ''
                        }`}
                    />
                  </button>

                  {/* Profile Dropdown Menu */}
                  {profileMenuOpen && (
                    <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-white border border-trace-line shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                      {/* User Info Header */}
                      <div className="px-4 py-3 border-b border-trace-line bg-trace-iris-tint rounded-t-2xl">
                        <p className="text-xs font-bold text-trace-ink truncate">{user?.name}</p>
                        <p className="text-[11px] text-trace-muted truncate mt-0.5">{user?.email}</p>
                        <span className="inline-block mt-2 px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-trace-royal-light text-trace-royal-dark">
                          {isAdmin ? 'TRACE Admin' : 'TRACE Participant'}
                        </span>
                      </div>

                      {/* Navigation Items */}
                      <div className="py-1">
                        {isAdmin && (
                          <Link
                            to="/admin"
                            onClick={() => setProfileMenuOpen(false)}
                            className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-trace-copy hover:bg-trace-iris-light hover:text-trace-royal transition-colors"
                          >
                            <Shield className="w-4 h-4 text-trace-royal" />
                            <span>Admin Operations Portal</span>
                          </Link>
                        )}

                        <Link
                          to={isAdmin ? '/admin/settings' : '/participant/profile'}
                          onClick={() => setProfileMenuOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-trace-copy hover:bg-trace-iris-light hover:text-trace-royal transition-colors"
                        >
                          <User className="w-4 h-4 text-trace-royal" />
                          <span>My Profile &amp; Account</span>
                        </Link>

                        {!isAdmin && (
                          <>
                            <Link
                              to="/participant/notifications"
                              onClick={() => setProfileMenuOpen(false)}
                              className="flex items-center justify-between px-4 py-2 text-xs font-semibold text-trace-copy hover:bg-trace-iris-light hover:text-trace-royal transition-colors"
                            >
                              <div className="flex items-center gap-2.5">
                                <Bell className="w-4 h-4 text-trace-royal" />
                                <span>Notifications &amp; Replies</span>
                              </div>
                              {unreadCount > 0 && (
                                <span className="px-1.5 py-0.5 rounded-full text-[10px] font-black bg-red-600 text-white animate-pulse">
                                  {unreadCount}
                                </span>
                              )}
                            </Link>

                            <Link
                              to="/participant/programs"
                              onClick={() => setProfileMenuOpen(false)}
                              className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-trace-copy hover:bg-trace-iris-light hover:text-trace-royal transition-colors"
                            >
                              <BookOpen className="w-4 h-4 text-trace-royal" />
                              <span>My Enrolled Programs</span>
                            </Link>
                            <Link
                              to="/participant/workshops"
                              onClick={() => setProfileMenuOpen(false)}
                              className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-trace-copy hover:bg-trace-iris-light hover:text-trace-royal transition-colors"
                            >
                              <Calendar className="w-4 h-4 text-trace-royal" />
                              <span>My Workshops</span>
                            </Link>
                          </>
                        )}
                      </div>

                      {/* Sign Out Action */}
                      <div className="pt-1 border-t border-trace-line">
                        <button
                          onClick={() => {
                            setProfileMenuOpen(false);
                            navigate('/', { replace: true });
                            logout();
                            toast.success('Signed out successfully');
                          }}
                          className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-[#ba1a1a] hover:bg-red-50 transition-colors text-left cursor-pointer"
                        >
                          <LogOut className="w-4 h-4 text-[#ba1a1a]" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={openLoginModal}
                  className={`px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${isTransparent ? 'text-white/95 hover:text-trace-iris-soft' : 'text-trace-ink hover:text-trace-royal'
                    }`}
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={openRegisterModal}
                  className="academy-navigation__register px-5 py-2 rounded-lg bg-trace-iris hover:bg-trace-iris-hover text-white text-sm font-bold tracking-wide transition-all shadow-sm shadow-trace-iris/20 cursor-pointer"
                >
                  Register
                </button>
              </div>
            )}
          </div>

          {/* Mobile Right: Notification Bell (if logged in) + Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            {isAuthenticated && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('/participant/notifications');
                }}
                className={`relative p-2 rounded-full border transition-colors cursor-pointer ${isTransparent
                    ? 'border-white/25 bg-white/15 text-white backdrop-blur-md'
                    : 'border-trace-line hover:border-trace-royal bg-white text-trace-copy'
                  }`}
                aria-label="View notifications"
                title="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-red-600 text-white text-[10px] font-black flex items-center justify-center animate-pulse shadow-sm">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2.5 rounded-xl transition-colors cursor-pointer ${isTransparent ? 'text-white hover:bg-white/15' : 'text-trace-ink hover:bg-trace-iris-light'
                }`}
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-trace-border bg-white px-4 pt-3 pb-6 space-y-3 shadow-xl">
          <button
            onClick={() => handleNavClick('/')}
            className={`block w-full text-left px-3 py-2 rounded-md text-base font-semibold transition-colors ${location.pathname === '/' && !location.hash
                ? 'bg-trace-iris-light text-trace-royal'
                : 'text-trace-ink hover:bg-trace-iris-light'
              }`}
          >
            Home
          </button>

          {/* Mobile Programs Section */}
          <div>
            <button
              onClick={handleProgramsClick}
              className={`block w-full text-left px-3 py-2 rounded-md text-base font-semibold transition-colors ${isProgramRoute
                  ? 'bg-trace-iris-light text-trace-royal'
                  : 'text-trace-copy hover:bg-trace-iris-light'
                }`}
            >
              Programs
            </button>
            {isAuthenticated && (
              <div className="ml-3 mt-1 pl-3 border-l-2 border-trace-line space-y-1">
                <Link
                  to="/programs"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs font-semibold text-trace-copy hover:bg-trace-iris-light"
                >
                  <BookOpen className="w-3.5 h-3.5 text-trace-royal" />
                  <span>All Programs (Catalog)</span>
                </Link>
                <Link
                  to="/participant/programs"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs font-bold text-emerald-700 hover:bg-emerald-50"
                >
                  <GraduationCap className="w-3.5 h-3.5 text-emerald-600" />
                  <span>My Programs (Enrolled)</span>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Workshops Section */}
          <div>
            <button
              onClick={handleWorkshopsClick}
              className={`block w-full text-left px-3 py-2 rounded-md text-base font-semibold transition-colors ${isWorkshopRoute
                  ? 'bg-trace-iris-light text-trace-royal'
                  : 'text-trace-copy hover:bg-trace-iris-light'
                }`}
            >
              Workshops
            </button>
            {isAuthenticated && (
              <div className="ml-3 mt-1 pl-3 border-l-2 border-trace-line space-y-1">
                <Link
                  to="/workshops"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs font-semibold text-trace-copy hover:bg-trace-iris-light"
                >
                  <Calendar className="w-3.5 h-3.5 text-trace-royal" />
                  <span>All Workshops (Catalog)</span>
                </Link>
                <Link
                  to="/participant/workshops"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs font-bold text-emerald-700 hover:bg-emerald-50"
                >
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                  <span>My Workshops (Enrolled)</span>
                </Link>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleNavClick('/facilitators')}
            className={`block w-full text-left px-3 py-2 rounded-md text-base font-semibold transition-colors ${location.pathname.startsWith('/facilitators')
                ? 'bg-trace-iris-light text-trace-royal'
                : 'text-trace-copy hover:bg-trace-iris-light'
              }`}
          >
            Facilitator
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('/contact')}
            className={`block w-full text-left px-3 py-2 rounded-md text-base font-semibold transition-colors ${location.pathname === '/contact'
                ? 'bg-trace-iris-light text-trace-royal'
                : 'text-trace-copy hover:bg-trace-iris-light'
              }`}
          >
            Academy Contact
          </button>

          <a
            href={CONTACT_HREF}
            onClick={() => setMobileMenuOpen(false)}
            className="block w-full text-left px-3 py-2 rounded-md text-base font-semibold transition-colors text-trace-copy hover:bg-trace-iris-light"
          >
            Contact Us
          </a>

          <div className="pt-4 border-t border-trace-line flex flex-col gap-2">
            {isAuthenticated ? (
              <div className="space-y-3">
                {/* Profile Identity Card */}
                <div className="flex items-center gap-3 p-3 rounded-xl bg-trace-iris-tint border border-trace-line">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-trace-royal to-trace-iris-hover text-white flex items-center justify-center font-bold text-sm shrink-0">
                    {user?.name
                      ? user.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')
                        .slice(0, 2)
                        .toUpperCase()
                      : 'U'}
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-sm font-bold text-trace-ink truncate">{user?.name}</span>
                    <span className="text-xs text-trace-muted truncate">{user?.email}</span>
                    <span className="text-[10px] font-bold text-trace-royal uppercase tracking-wider">
                      {isAdmin ? 'Admin' : 'Participant'}
                    </span>
                  </div>
                </div>

                {/* Profile Links */}
                <div className="space-y-1">
                  {isAdmin && (
                    <Link
                      to="/admin"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 text-sm font-semibold text-trace-copy hover:bg-trace-iris-light rounded-lg"
                    >
                      <Shield className="w-4 h-4 text-trace-royal" />
                      <span>Admin Operations Portal</span>
                    </Link>
                  )}

                  <Link
                    to={isAdmin ? '/admin/settings' : '/participant/profile'}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 text-sm font-semibold text-trace-copy hover:bg-trace-iris-light rounded-lg"
                  >
                    <User className="w-4 h-4 text-trace-royal" />
                    <span>My Profile &amp; Settings</span>
                  </Link>

                  {!isAdmin && (
                    <>
                      <Link
                        to="/participant/notifications"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center justify-between px-3 py-2 text-sm font-semibold text-trace-copy hover:bg-trace-iris-light rounded-lg"
                      >
                        <div className="flex items-center gap-2.5">
                          <Bell className="w-4 h-4 text-trace-royal" />
                          <span>Notifications &amp; Replies</span>
                        </div>
                        {unreadCount > 0 && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-red-600 text-white animate-pulse">
                            {unreadCount}
                          </span>
                        )}
                      </Link>
                      <Link
                        to="/participant/programs"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 text-sm font-semibold text-trace-copy hover:bg-trace-iris-light rounded-lg"
                      >
                        <BookOpen className="w-4 h-4 text-trace-royal" />
                        <span>My Enrolled Programs</span>
                      </Link>
                      <Link
                        to="/participant/workshops"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 text-sm font-semibold text-trace-copy hover:bg-trace-iris-light rounded-lg"
                      >
                        <Calendar className="w-4 h-4 text-trace-royal" />
                        <span>My Workshops</span>
                      </Link>
                    </>
                  )}
                </div>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate('/', { replace: true });
                    logout();
                    toast.success('Signed out successfully');
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm font-semibold text-[#ba1a1a] hover:bg-red-50 rounded-lg text-left"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openLoginModal();
                  }}
                  className="py-2.5 text-center font-semibold text-trace-ink bg-trace-iris-light hover:bg-trace-iris-light rounded-lg cursor-pointer transition-colors"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openRegisterModal();
                  }}
                  data-academy-register
                  className="py-2.5 text-center font-bold text-white bg-trace-iris hover:bg-trace-iris-hover rounded-lg shadow-sm cursor-pointer transition-colors"
                >
                  Register
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

