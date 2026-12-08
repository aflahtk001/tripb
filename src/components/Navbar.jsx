import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { navLinks, services, site, waLink } from '../data/site';
import Icon from './Icon';
import SmartLink from './SmartLink';

export default function Navbar() {
  const { pathname } = useLocation();
  const current = pathname === '/' ? '/' : pathname.replace(/\/+$/, '') + '/';

  const [menuOpen, setMenuOpen] = useState(false);
  const [menuClosing, setMenuClosing] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const menuRef = useRef(null);
  const closeTimerRef = useRef(0);
  const menuOpenRef = useRef(false);

  const getMenuItems = () => {
    const el = menuRef.current;
    if (!el) return [];
    return [...el.querySelectorAll(':scope > ul > li, .nav__drawer-foot > *')];
  };

  const toggleDrop = useCallback((force) => {
    setDropOpen((prev) => {
      const next = typeof force === 'boolean' ? force : !prev;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduced && next && matchMedia('(max-width: 1080px)').matches) {
        requestAnimationFrame(() => {
          const lis = menuRef.current?.querySelectorAll('.drop ul li');
          if (lis?.length) {
            gsap.fromTo(
              lis,
              { opacity: 0, y: 8 },
              { opacity: 1, y: 0, duration: 0.3, stagger: 0.04, ease: 'power2.out', clearProps: 'transform,opacity' }
            );
          }
        });
      }
      return next;
    });
  }, []);

  const setMenu = useCallback((open) => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const menuItems = getMenuItems();

    if (open) {
      clearTimeout(closeTimerRef.current);
      menuOpenRef.current = true;
      setMenuClosing(false);
      setMenuOpen(true);
      document.body.classList.add('menu-open');
      if (!reduced && matchMedia('(max-width: 1080px)').matches && menuItems.length) {
        gsap.killTweensOf(menuItems);
        gsap.fromTo(
          menuItems,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.46, stagger: 0.05, delay: 0.14, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
      }
      return;
    }

    // A repeat close (link click, then route change) must not cancel the pending unlock.
    if (!menuOpenRef.current) return;
    menuOpenRef.current = false;
    setMenuOpen(false);

    if (!reduced && matchMedia('(max-width: 1080px)').matches) {
      setMenuClosing(true);
      if (menuItems.length) {
        gsap.killTweensOf(menuItems);
        gsap.to(menuItems, { opacity: 0, y: 14, duration: 0.2, stagger: { each: 0.02, from: 'end' }, ease: 'power2.in' });
      }
      closeTimerRef.current = window.setTimeout(() => {
        setMenuClosing(false);
        document.body.classList.remove('menu-open');
        setDropOpen(false);
        if (menuItems.length) gsap.set(menuItems, { clearProps: 'transform,opacity' });
      }, 520);
    } else {
      setMenuClosing(false);
      document.body.classList.remove('menu-open');
      setDropOpen(false);
      if (menuItems.length) gsap.set(menuItems, { clearProps: 'transform,opacity' });
    }
  }, []);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenu(false);
    };
    const onResize = () => {
      if (!matchMedia('(max-width: 1080px)').matches) {
        clearTimeout(closeTimerRef.current);
        menuOpenRef.current = false;
        setMenuOpen(false);
        setMenuClosing(false);
        setDropOpen(false);
        document.body.classList.remove('menu-open');
        const menuItems = getMenuItems();
        if (menuItems.length) {
          gsap.killTweensOf(menuItems);
          gsap.set(menuItems, { clearProps: 'transform,opacity' });
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      clearTimeout(closeTimerRef.current);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
      document.body.classList.remove('menu-open');
    };
  }, [setMenu]);

  useEffect(() => {
    setMenu(false);
  }, [pathname, setMenu]);

  const navCls = [
    'nav',
    isScrolled ? 'is-scrolled' : '',
    menuOpen || menuClosing ? 'is-menu-open' : '',
    menuClosing ? 'is-menu-closing' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <header className={navCls}>
      <SmartLink className="logo" to="/">
        <img className="logo__mark" src="/assets/images/brand/logo-mark.webp" alt="" />
        <span>
          TRIP B<small>VARKALA</small>
        </span>
      </SmartLink>
      <button
        className="nav__burger"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="menu"
        aria-label="Menu"
        onClick={() => setMenu(!menuOpen)}
      >
        <i />
        <i />
      </button>
      <nav ref={menuRef} className={`nav__menu${menuOpen ? ' is-open' : ''}`} id="menu" aria-label="Main">
        <div className="nav__drawer-bg" aria-hidden="true" />
        <ul>
          {navLinks.map((item) => {
            const isCur = item.to === current;
            if (item.isExperiences) {
              return (
                <li key={item.to} className={`drop${dropOpen ? ' is-open' : ''}`}>
                  <SmartLink
                    to={item.to}
                    aria-current={isCur ? 'page' : undefined}
                    onClick={(e) => {
                      if (matchMedia('(max-width: 1080px)').matches && !dropOpen) {
                        e.preventDefault();
                        toggleDrop(true);
                        return;
                      }
                      setMenu(false);
                    }}
                  >
                    {item.label}
                  </SmartLink>
                  <button
                    type="button"
                    className="drop__btn"
                    aria-expanded={dropOpen}
                    aria-label="Show experiences"
                    onClick={() => toggleDrop()}
                  >
                    <Icon name="chevron" />
                  </button>
                  <ul>
                    {services.map((s) => (
                      <li key={s.id}>
                        <SmartLink
                          to={s.url}
                          aria-current={s.url === current ? 'page' : undefined}
                          onClick={() => setMenu(false)}
                        >
                          {s.name}
                        </SmartLink>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            }
            return (
              <li key={item.to}>
                <SmartLink to={item.to} aria-current={isCur ? 'page' : undefined} onClick={() => setMenu(false)}>
                  {item.label}
                </SmartLink>
              </li>
            );
          })}
        </ul>
        <div className="nav__drawer-foot">
          <SmartLink className="nav__btn nav__btn--mobile" to={waLink()}>
            Plan Your Trip
          </SmartLink>
          <p className="nav__drawer-note">
            Varkala, Kerala · <a href={site.phoneHref}>{site.phone}</a>
          </p>
        </div>
      </nav>
      <SmartLink className="nav__btn nav__btn--desk" to={waLink()}>
        Plan Your Trip
      </SmartLink>
    </header>
  );
}
