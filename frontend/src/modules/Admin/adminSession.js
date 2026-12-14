import { authService } from '../Innovation-Academy/services/api';

const EVENT_ROLES = new Set(['admin', 'super_admin', 'branch_admin']);
const ADMIN_STORAGE_KEYS = [
  'eventhub_token', 'eventhub_refresh_token', 'eventhub_user', 'trace_token', 'trace_user',
];

async function eventAuth(path, options) {
  const response = await fetch(`/api/auth/${path}`, options);
  if (!response.ok) return null;
  const result = await response.json();
  return result.success ? result.data : null;
}

export async function restoreAdminSessions() {
  const eventToken = localStorage.getItem('eventhub_token');
  const academyToken = localStorage.getItem('trace_token');
  const [events, academy] = await Promise.allSettled([
    eventToken ? eventAuth('me', { headers: { Authorization: `Bearer ${eventToken}` } }) : null,
    academyToken ? authService.getMe() : null,
  ]);
  const eventUser = events.status === 'fulfilled' ? events.value : null;
  const academyUser = academy.status === 'fulfilled' && academy.value?.success ? academy.value.user : null;

  return {
    events: EVENT_ROLES.has(eventUser?.role) ? { user: eventUser, token: eventToken } : null,
    academy: academyUser?.role === 'admin' ? { user: academyUser, token: academyToken } : null,
  };
}

async function signInToEvents(credentials) {
  const result = await eventAuth('login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });
  if (!result?.token || !EVENT_ROLES.has(result.user?.role)) return null;

  return { user: result.user, token: result.token, refreshToken: result.refreshToken };
}

async function signInToAcademy(credentials) {
  const result = await authService.login(credentials);
  if (!result.success || !result.token || result.user?.role !== 'admin') return null;

  return { user: result.user, token: result.token };
}

export async function signInToAdmin(credentials, scope) {
  const sessions = {};
  if (scope !== 'academy') {
    const events = await signInToEvents(credentials).catch(() => null);
    if (events) sessions.events = events;
  }
  if (scope !== 'events') {
    const academy = await signInToAcademy(credentials).catch(() => null);
    if (academy) sessions.academy = academy;
  }
  return sessions;
}

export function storeAdminSessions({ events, academy }) {
  if (events) {
    localStorage.setItem('eventhub_user', JSON.stringify(events.user));
    if (events.refreshToken) localStorage.setItem('eventhub_refresh_token', events.refreshToken);
    else localStorage.removeItem('eventhub_refresh_token');
    localStorage.setItem('eventhub_token', events.token);
  }
  if (academy) {
    localStorage.setItem('trace_user', JSON.stringify(academy.user));
    localStorage.setItem('trace_token', academy.token);
  }
}

export function clearAdminSessions() {
  for (const key of ADMIN_STORAGE_KEYS) localStorage.removeItem(key);
  for (const type of ['registrations', 'users', 'bookings']) {
    sessionStorage.removeItem(`eventhub_admin_cached_${type}`);
  }
}
