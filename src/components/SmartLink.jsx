import { Link, useLocation } from 'react-router-dom';
import { getLenis } from '../hooks/scrollManager';

export function scrollToHash(hash, immediate = false) {
  if (!hash || hash.length < 2) return false;
  const target = document.getElementById(hash.slice(1));
  if (!target) return false;
  const offset = -96;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lenis = getLenis();
  if (reduced || immediate) {
    if (lenis) lenis.scrollTo(target, { immediate: true, offset });
    else window.scrollTo(0, Math.max(0, target.getBoundingClientRect().top + window.scrollY + offset));
    return true;
  }
  if (lenis) {
    lenis.scrollTo(target, {
      offset,
      duration: 1.2,
      easing: (t) => 1 - Math.pow(1 - t, 4),
    });
  } else {
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY + offset);
    window.scrollTo({ top, behavior: 'smooth' });
  }
  return true;
}

export default function SmartLink({ to, className = '', children, onClick, ...rest }) {
  const { pathname } = useLocation();
  const isDirectScheme = /^(tel:|mailto:)/i.test(to);
  const isExternal = /^https?:\/\//i.test(to) || to === '#';
  const openBlank = /^https?:\/\//i.test(to);

  if (isDirectScheme) {
    return (
      <a href={to} className={className} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }

  if (isExternal) {
    return (
      <a
        href={to}
        className={className}
        target={openBlank ? '_blank' : undefined}
        rel={openBlank ? 'noopener noreferrer' : undefined}
        onClick={onClick}
        {...rest}
      >
        {children}
      </a>
    );
  }

  if (to.startsWith('#')) {
    return (
      <a
        href={to}
        className={className}
        onClick={(e) => {
          onClick?.(e);
          if (e.defaultPrevented) return;
          if (scrollToHash(to)) {
            e.preventDefault();
            if (window.history.pushState) window.history.pushState(null, '', to);
          }
        }}
        {...rest}
      >
        {children}
      </a>
    );
  }

  const [targetPath, hashPart] = to.split('#');
  const normCurrent = pathname === '/' ? '/' : pathname.replace(/\/+$/, '') + '/';
  const normTarget = !targetPath || targetPath === '/' ? '/' : targetPath.replace(/\/+$/, '') + '/';

  if (hashPart && normCurrent === normTarget) {
    const hash = '#' + hashPart;
    return (
      <a
        href={to}
        className={className}
        onClick={(e) => {
          onClick?.(e);
          if (e.defaultPrevented) return;
          if (scrollToHash(hash)) {
            e.preventDefault();
            if (window.history.pushState) window.history.pushState(null, '', hash);
          }
        }}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <Link to={to} className={className} onClick={onClick} {...rest}>
      {children}
    </Link>
  );
}
