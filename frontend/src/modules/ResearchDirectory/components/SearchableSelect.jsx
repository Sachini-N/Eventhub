import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Search, X } from 'lucide-react';

export default function SearchableSelect({
  id,
  label,
  options = [],
  groups = [],
  value,
  onChange,
  defaultLabel = 'Select University',
  placeholder = 'Search institutions...',
  disabled = false,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const containerRef = useRef(null);
  const searchInputRef = useRef(null);

  const { selectableOptions, renderItems } = useMemo(() => {
    const q = query.trim().toLowerCase();
    const allItem = { value: '', label: defaultLabel, isAll: true };
    const flatSelectable = [allItem];
    const items = [{ type: 'option', option: allItem, selectableIdx: 0 }];

    if (groups.length > 0) {
      for (const group of groups) {
        const matchingOpts = q
          ? group.options.filter((opt) => opt.toLowerCase().includes(q))
          : group.options;
        if (matchingOpts.length === 0) continue;

        items.push({ type: 'header', label: group.label });
        for (const opt of matchingOpts) {
          const optionObj = { value: opt, label: opt, isAll: false };
          const selectableIdx = flatSelectable.length;
          flatSelectable.push(optionObj);
          items.push({ type: 'option', option: optionObj, selectableIdx });
        }
      }
    } else {
      const list = q
        ? options.filter((opt) => opt.toLowerCase().includes(q))
        : options;
      for (const opt of list) {
        const optionObj = { value: opt, label: opt, isAll: false };
        const selectableIdx = flatSelectable.length;
        flatSelectable.push(optionObj);
        items.push({ type: 'option', option: optionObj, selectableIdx });
      }
    }

    return { selectableOptions: flatSelectable, renderItems: items };
  }, [options, groups, query, defaultLabel]);

  useEffect(() => {
    if (!isOpen) return;
    setHighlightedIndex(0);
    const timer = setTimeout(() => {
      searchInputRef.current?.focus();
    }, 10);
    return () => clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  function selectOption(optionValue) {
    onChange(optionValue);
    setIsOpen(false);
    setQuery('');
  }

  function handleKeyDown(event) {
    if (!isOpen) {
      if (
        event.key === 'Enter' ||
        event.key === ' ' ||
        event.key === 'ArrowDown'
      ) {
        event.preventDefault();
        setIsOpen(true);
      }
      return;
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      setIsOpen(false);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHighlightedIndex((prev) =>
        Math.min(prev + 1, Math.max(selectableOptions.length - 1, 0))
      );
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlightedIndex((prev) => Math.max(prev - 1, 0));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const target = selectableOptions[highlightedIndex];
      if (target) {
        selectOption(target.value);
      }
    }
  }

  return (
    <div ref={containerRef} className="relative" onKeyDown={handleKeyDown}>
      {label && (
        <label
          htmlFor={id}
          className="mb-1.5 block text-xs font-semibold text-[#475569]"
        >
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        <button
          id={id}
          type="button"
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
          className={`flex w-full items-center justify-between rounded-lg border bg-white py-2.5 pl-3.5 text-left text-sm transition focus:outline-none focus:ring-2 focus:ring-[#4F35E3]/25 ${
            value && !disabled ? 'pr-14' : 'pr-9'
          } ${
            isOpen
              ? 'border-[#4F35E3] ring-2 ring-[#4F35E3]/20'
              : 'border-[#E2E8F0] hover:border-[#CBD5E1]'
          } ${disabled ? 'cursor-not-allowed bg-[#F8F9FD] opacity-60' : ''}`}
        >
          <span
            className={`block truncate ${
              value ? 'font-medium text-[#0F172A]' : 'text-[#475569]'
            }`}
          >
            {value || defaultLabel}
          </span>
        </button>

        <div className="pointer-events-none absolute right-2.5 flex items-center gap-1">
          {value && !disabled && (
            <button
              type="button"
              aria-label="Clear university selection"
              onClick={() => selectOption('')}
              className="pointer-events-auto rounded p-0.5 text-[#64748B] transition hover:bg-[#F8F9FD] hover:text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#4F35E3]/30"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
          <ChevronDown
            className={`h-4 w-4 text-[#64748B] transition-transform ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </div>
      </div>

      {isOpen && (
        <div className="absolute z-30 mt-1.5 w-full overflow-hidden rounded-xl border border-[#EBEFF5] bg-white shadow-xl">
          <div className="border-b border-[#EBEFF5] p-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setHighlightedIndex(0);
                }}
                placeholder={placeholder}
                className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8F9FD] py-1.5 pl-8 pr-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#4F35E3] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <ul role="listbox" className="max-h-72 overflow-y-auto py-1 text-sm">
            {selectableOptions.length === 1 && query.trim() !== '' ? (
              <li className="px-3 py-2 text-xs text-[#64748B]">
                No matching affiliation found for "{query.trim()}"
              </li>
            ) : (
              renderItems.map((entry, _idx) => {
                if (entry.type === 'header') {
                  return (
                    <li
                      key={`group-${entry.label}`}
                      role="presentation"
                      className="sticky top-0 z-10 border-y border-[#EBEFF5] bg-[#F8F9FD] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#4F35E3]"
                    >
                      {entry.label}
                    </li>
                  );
                }

                const opt = entry.option;
                const isSelected = value === opt.value;
                const isHighlighted = entry.selectableIdx === highlightedIndex;
                return (
                  <li
                    key={opt.value || '__all__'}
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => setHighlightedIndex(entry.selectableIdx)}
                    onClick={() => selectOption(opt.value)}
                    className={`flex cursor-pointer items-center justify-between gap-2 px-3 py-2 transition ${
                      isHighlighted
                        ? 'bg-[#EEF2FF] text-[#4F35E3]'
                        : 'text-[#1E293B]'
                    } ${opt.isAll ? 'border-b border-[#EBEFF5] font-medium' : ''}`}
                  >
                    <span className="truncate">{opt.label}</span>
                    {isSelected && (
                      <Check className="h-4 w-4 shrink-0 text-[#4F35E3]" />
                    )}
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
