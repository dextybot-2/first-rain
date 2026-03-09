import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './StaggeredMenu.css';

export const StaggeredMenu = ({
  position = 'right',
  colors = ['#93c5fd', '#2563eb'],
  items = [],
  socialItems = [],
  displaySocials = true,
  displayItemNumbering = true,
  className,
  logoUrl = '/vite.svg',
  menuButtonColor = '#0f172a',
  openMenuButtonColor = '#ffffff',
  accentColor = '#2563eb',
  changeMenuColorOnOpen = true,
  isFixed = false,
  closeOnClickAway = true,
  onMenuOpen,
  onMenuClose
}) => {
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);
  const preLayersRef = useRef(null);
  const toggleBtnRef = useRef(null);
  const lineTopRef = useRef(null);
  const lineMidRef = useRef(null);
  const lineBottomRef = useRef(null);

  const layerColors = useMemo(() => {
    const raw = colors && colors.length ? colors.slice(0, 3) : ['#93c5fd', '#2563eb'];
    return raw;
  }, [colors]);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    const layers = preLayersRef.current ? Array.from(preLayersRef.current.querySelectorAll('.sm-prelayer')) : [];
    const xPercent = position === 'left' ? -100 : 100;
    gsap.set([panel, ...layers], { xPercent });
    gsap.set(lineTopRef.current, { y: -4, rotate: 0 });
    gsap.set(lineMidRef.current, { opacity: 1, scaleX: 1 });
    gsap.set(lineBottomRef.current, { y: 4, rotate: 0 });
    gsap.set(toggleBtnRef.current, { color: menuButtonColor });
  }, [menuButtonColor, position]);

  const animateOpen = useCallback(() => {
    const panel = panelRef.current;
    const layers = preLayersRef.current ? Array.from(preLayersRef.current.querySelectorAll('.sm-prelayer')) : [];
    const itemEls = panel ? Array.from(panel.querySelectorAll('.sm-panel-itemLabel')) : [];
    const socials = panel ? Array.from(panel.querySelectorAll('.sm-socials-link')) : [];

    gsap.set(itemEls, { yPercent: 130, opacity: 0 });
    gsap.set(socials, { y: 16, opacity: 0 });

    const tl = gsap.timeline();
    layers.forEach((el, i) => {
      tl.to(el, { xPercent: 0, duration: 0.45, ease: 'power4.out' }, i * 0.06);
    });
    tl.to(panel, { xPercent: 0, duration: 0.55, ease: 'power4.out' }, 0.12);
    tl.to(itemEls, { yPercent: 0, opacity: 1, stagger: 0.08, duration: 0.55, ease: 'power3.out' }, 0.26);
    tl.to(socials, { y: 0, opacity: 1, stagger: 0.06, duration: 0.4, ease: 'power2.out' }, 0.44);

    gsap.to(lineTopRef.current, { y: 0, rotate: 45, duration: 0.28, ease: 'power2.out' });
    gsap.to(lineMidRef.current, { opacity: 0, scaleX: 0.4, duration: 0.2, ease: 'power2.out' });
    gsap.to(lineBottomRef.current, { y: 0, rotate: -45, duration: 0.28, ease: 'power2.out' });
    if (changeMenuColorOnOpen) {
      gsap.to(toggleBtnRef.current, { color: openMenuButtonColor, duration: 0.25 });
    }
  }, [changeMenuColorOnOpen, openMenuButtonColor]);

  const animateClose = useCallback(() => {
    const panel = panelRef.current;
    const layers = preLayersRef.current ? Array.from(preLayersRef.current.querySelectorAll('.sm-prelayer')) : [];
    const xPercent = position === 'left' ? -100 : 100;

    gsap.to(panel, { xPercent, duration: 0.35, ease: 'power3.in' });
    gsap.to(layers, { xPercent, duration: 0.35, ease: 'power3.in', stagger: 0.03 });
    gsap.to(lineTopRef.current, { y: -4, rotate: 0, duration: 0.25, ease: 'power2.out' });
    gsap.to(lineMidRef.current, { opacity: 1, scaleX: 1, duration: 0.2, ease: 'power2.out' });
    gsap.to(lineBottomRef.current, { y: 4, rotate: 0, duration: 0.25, ease: 'power2.out' });
    if (changeMenuColorOnOpen) {
      gsap.to(toggleBtnRef.current, { color: menuButtonColor, duration: 0.2 });
    }
  }, [changeMenuColorOnOpen, menuButtonColor, position]);

  const toggleMenu = () => {
    const next = !open;
    setOpen(next);
    if (next) {
      onMenuOpen?.();
      animateOpen();
    } else {
      onMenuClose?.();
      animateClose();
    }
  };

  const handleItemAction = (event, item) => {
    if (item.onClick) {
      event.preventDefault();
      item.onClick();
    }

    setOpen(false);
    onMenuClose?.();
    animateClose();
  };

  useEffect(() => {
    if (!closeOnClickAway || !open) return undefined;
    const onDoc = (e) => {
      const panel = panelRef.current;
      const btn = toggleBtnRef.current;
      if (panel && !panel.contains(e.target) && btn && !btn.contains(e.target)) {
        setOpen(false);
        onMenuClose?.();
        animateClose();
      }
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [animateClose, closeOnClickAway, onMenuClose, open]);

  return (
    <div
      className={(className ? `${className} ` : '') + 'staggered-menu-wrapper' + (isFixed ? ' fixed-wrapper' : '')}
      style={{ '--sm-accent': accentColor }}
      data-position={position}
      data-open={open || undefined}
    >
      <div ref={preLayersRef} className="sm-prelayers" aria-hidden="true">
        {layerColors.map((c, i) => (
          <div key={`${c}-${i}`} className="sm-prelayer" style={{ background: c }} />
        ))}
      </div>

      <header className="staggered-menu-header" aria-label="Main navigation header">
        <div className="sm-logo" aria-label="Logo">
          <img src={logoUrl} alt="Logo" className="sm-logo-img" draggable={false} width={100} height={24} />
        </div>

        <button
          ref={toggleBtnRef}
          className="sm-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="staggered-menu-panel"
          onClick={toggleMenu}
          type="button"
        >
          <span className="sm-icon" aria-hidden="true">
            <span ref={lineTopRef} className="sm-icon-line sm-icon-line-top" />
            <span ref={lineMidRef} className="sm-icon-line sm-icon-line-mid" />
            <span ref={lineBottomRef} className="sm-icon-line sm-icon-line-bottom" />
          </span>
        </button>
      </header>

      <aside id="staggered-menu-panel" ref={panelRef} className="staggered-menu-panel" aria-hidden={!open}>
        <div className="sm-panel-inner">
          <ul className="sm-panel-list" role="list" data-numbering={displayItemNumbering || undefined}>
            {items.length ? (
              items.map((it, idx) => (
                <li className="sm-panel-itemWrap" key={`${it.label}-${idx}`}>
                  <a className="sm-panel-item" href={it.link || '#'} aria-label={it.ariaLabel || it.label} onClick={(e) => handleItemAction(e, it)}>
                    <span className="sm-panel-itemLabel">{it.label}</span>
                  </a>
                </li>
              ))
            ) : (
              <li className="sm-panel-itemWrap" aria-hidden="true">
                <span className="sm-panel-item"><span className="sm-panel-itemLabel">No items</span></span>
              </li>
            )}
          </ul>

          {displaySocials && socialItems.length > 0 && (
            <div className="sm-socials" aria-label="Social links">
              <h3 className="sm-socials-title">Socials</h3>
              <ul className="sm-socials-list" role="list">
                {socialItems.map((s, i) => (
                  <li key={`${s.label}-${i}`} className="sm-socials-item">
                    <a href={s.link} target="_blank" rel="noopener noreferrer" className="sm-socials-link">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};

export default StaggeredMenu;
