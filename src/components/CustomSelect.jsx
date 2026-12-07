import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

export default function CustomSelect({ idPrefix, name = 'experience', options, value, onChange, required = true }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isUp, setIsUp] = useState(false);
  const [maxHeight, setMaxHeight] = useState(undefined);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const wrapRef = useRef(null);
  const btnRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setIsOpen(false);
        setIsUp(false);
        setFocusedIndex(-1);
      }
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  const openMenu = () => {
    const btn = btnRef.current;
    if (btn) {
      const host = wrapRef.current?.closest('.modal__card');
      const r = btn.getBoundingClientRect();
      const hr = host ? host.getBoundingClientRect() : { top: 0, bottom: window.innerHeight };
      const topBound = Math.max(0, hr.top);
      const botBound = Math.min(window.innerHeight, hr.bottom);
      const spaceBelow = botBound - r.bottom - 12;
      const spaceAbove = r.top - topBound - 12;
      const openUp = spaceBelow < 220 && spaceAbove > spaceBelow;
      setIsUp(openUp);
      const avail = Math.max(140, Math.min(270, openUp ? spaceAbove : spaceBelow));
      setMaxHeight(`${Math.round(avail)}px`);
    }
    setIsOpen(true);
    const cur = options.indexOf(value);
    setFocusedIndex(cur >= 0 ? cur : 0);
    requestAnimationFrame(() => {
      const selectedEl = menuRef.current?.querySelector('[aria-selected="true"]');
      selectedEl?.scrollIntoView({ block: 'nearest' });
    });
  };

  const closeMenu = (restoreFocus = false) => {
    setIsOpen(false);
    setIsUp(false);
    setFocusedIndex(-1);
    if (restoreFocus) btnRef.current?.focus();
  };

  const choose = (val) => {
    onChange(val);
    closeMenu(true);
  };

  const onKeyDown = (e) => {
    if (!isOpen && ['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
      e.preventDefault();
      openMenu();
      return;
    }
    if (!isOpen) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeMenu(true);
      return;
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      setFocusedIndex((prev) =>
        e.key === 'ArrowDown' ? (prev + 1) % options.length : (prev - 1 + options.length) % options.length
      );
    } else if ((e.key === 'Enter' || e.key === ' ') && focusedIndex >= 0) {
      e.preventDefault();
      choose(options[focusedIndex]);
    }
  };

  return (
    <div
      ref={wrapRef}
      className={`select${isOpen ? ' is-open' : ''}${isUp ? ' is-up' : ''}`}
      data-select
      onKeyDown={onKeyDown}
    >
      <select
        className="select__native"
        id={`${idPrefix}-exp`}
        name={name}
        required={required}
        tabIndex={-1}
        aria-hidden="true"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="" disabled>
          Choose an experience
        </option>
        {options.map((opt) => (
          <option value={opt} key={opt}>
            {opt}
          </option>
        ))}
      </select>
      <button
        ref={btnRef}
        type="button"
        className={`select__btn${value ? '' : ' is-placeholder'}`}
        id={`${idPrefix}-exp-btn`}
        aria-labelledby={`${idPrefix}-exp-label ${idPrefix}-exp-btn`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => (isOpen ? closeMenu() : openMenu())}
      >
        <span className="select__val">{value || 'Choose an experience'}</span>
        <Icon name="chevron" />
      </button>
      <ul
        ref={menuRef}
        className="select__menu"
        role="listbox"
        aria-labelledby={`${idPrefix}-exp-label`}
        tabIndex={-1}
        data-lenis-prevent
        style={maxHeight ? { maxHeight } : undefined}
      >
        {options.map((opt, idx) => (
          <li
            key={opt}
            role="option"
            className={`select__opt${focusedIndex === idx ? ' is-focused' : ''}`}
            data-value={opt}
            aria-selected={value === opt}
            onClick={() => choose(opt)}
          >
            <span>{opt}</span>
            <i aria-hidden="true" />
          </li>
        ))}
      </ul>
    </div>
  );
}
