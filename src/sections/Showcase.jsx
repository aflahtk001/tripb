import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import Icon from '../components/Icon';
import SmartLink from '../components/SmartLink';
import { Picture } from '../components/Picture';
import { Eyebrow, SplitLines } from '../components/Primitives';

export default function Showcase({ id, kicker = 'Experiences', title, subtitle, cards, onEnquire }) {
  const secRef = useRef(null);
  const stageRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const sec = secRef.current;
    const stage = stageRef.current;
    if (!sec || !stage) return;

    const cardEls = [...stage.querySelectorAll('.showcase__card')];
    const prevBtn = sec.querySelector('[data-prev]');
    const nextBtn = sec.querySelector('[data-next]');
    const n = cardEls.length;
    if (!n) return;

    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dims = cardEls.map((c) => c.querySelector('.showcase__dim'));
    const state = { pos: 0 };
    let cardW = cardEls[0].offsetWidth || 320;
    let lastActive = -1;
    let tween = null;
    let autoTimer = null;
    let paused = false;
    let inView = false;

    const mod = (v) => ((v % n) + n) % n;
    const measure = () => {
      cardW = cardEls[0]?.offsetWidth || 320;
    };

    const render = () => {
      const active = mod(Math.round(state.pos));
      if (active !== lastActive) {
        lastActive = active;
        cardEls.forEach((c, idx) => {
          const isCenter = idx === active;
          c.classList.toggle('is-center', isCenter);
          const actionEl = c.querySelector('.showcase__go, .showcase__enquire');
          if (actionEl) {
            actionEl.tabIndex = isCenter ? 0 : -1;
            actionEl.setAttribute('aria-hidden', isCenter ? 'false' : 'true');
          }
        });
      }
      const w = cardW;
      for (let i = 0; i < n; i++) {
        const c = cardEls[i];
        let d = mod(i - state.pos);
        if (d > n / 2) d -= n;
        const ad = Math.abs(d);
        const sign = d < 0 ? -1 : 1;
        const x =
          ad <= 1
            ? d * w * 0.64
            : ad <= 2
              ? sign * w * (0.64 + (ad - 1) * 0.5)
              : sign * w * (1.14 + (ad - 2) * 0.36);
        const scale =
          ad <= 1
            ? 1 - 0.17 * ad
            : ad <= 2
              ? 0.83 - 0.15 * (ad - 1)
              : Math.max(0.48, 0.68 - 0.14 * (ad - 2));
        const fadeStart = Math.min(2.25, n / 2 - 0.45);
        const fadeEnd = Math.min(2.9, n / 2 - 0.02);
        const opacity = ad <= fadeStart ? 1 : Math.max(0, 1 - (ad - fadeStart) / Math.max(0.1, fadeEnd - fadeStart));
        const z = Math.round(1000 - ad * 100);
        const op = opacity.toFixed(3);
        const pe = opacity < 0.08 ? 'none' : 'auto';
        if (c._z !== z) {
          c._z = z;
          c.style.zIndex = z;
        }
        if (c._op !== op) {
          c._op = op;
          c.style.opacity = op;
        }
        if (c._pe !== pe) {
          c._pe = pe;
          c.style.pointerEvents = pe;
        }
        c.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), -50%, 0) scale(${scale.toFixed(4)})`;
        if (dims[i]) {
          const dim = Math.min(ad * 0.13, 0.32).toFixed(3);
          if (c._dimVal !== dim) {
            c._dimVal = dim;
            dims[i].style.opacity = dim;
          }
        }
      }
    };

    const stopAuto = () => {
      clearTimeout(autoTimer);
      autoTimer = null;
    };

    const scheduleAuto = (delay = 2400) => {
      stopAuto();
      if (reduced || paused || !inView || document.hidden) return;
      autoTimer = setTimeout(() => {
        animateTo(Math.round(state.pos) + 1, 0.95, 'power2.inOut', true);
      }, delay);
    };

    const animateTo = (targetPos, duration = 0.85, ease = 'power3.out', fromAuto = false) => {
      stopAuto();
      if (tween) tween.kill();
      if (!reduced) {
        tween = gsap.to(state, {
          pos: targetPos,
          duration,
          ease,
          onUpdate: render,
          onComplete: () => {
            tween = null;
            scheduleAuto(2400);
          },
        });
      } else {
        state.pos = targetPos;
        render();
      }
      if (!fromAuto && reduced) stopAuto();
    };

    const goToIndex = (index) => {
      const cur = mod(Math.round(state.pos));
      let diff = index - cur;
      if (diff > n / 2) diff -= n;
      if (diff < -n / 2) diff += n;
      animateTo(Math.round(state.pos) + diff, 0.85, 'power3.inOut');
    };

    const step = (dir) => animateTo(Math.round(state.pos) + dir, 0.8, 'power3.out');
    const onPrev = () => step(-1);
    const onNext = () => step(1);
    prevBtn?.addEventListener('click', onPrev);
    nextBtn?.addEventListener('click', onNext);

    let dragging = false;
    let moved = false;
    let captured = false;
    let startX = 0;
    let startY = 0;
    let startPos = 0;
    let pointerId = null;
    let downCard = null;
    let downIndex = -1;
    let wasCenter = false;
    let suppressClickUntil = 0;

    const onPointerDown = (e) => {
      if (e.button > 0 || e.target.closest('a, button')) return;
      downCard = e.target.closest('.showcase__card');
      downIndex = downCard ? Number(downCard.dataset.index) : -1;
      wasCenter = Boolean(downCard && (downCard.classList.contains('is-center') || downIndex === mod(Math.round(state.pos))));
      dragging = true;
      moved = false;
      captured = false;
      startX = e.clientX;
      startY = e.clientY;
      startPos = state.pos;
      pointerId = e.pointerId;
      stopAuto();
      if (tween) {
        tween.kill();
        tween = null;
      }
    };

    const onPointerMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      const threshold = e.pointerType === 'touch' ? 14 : 6;
      if (!moved) {
        if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > threshold) {
          dragging = false;
          scheduleAuto(2400);
          return;
        }
        if (Math.abs(dx) > threshold) {
          moved = true;
          stage.classList.add('is-dragging');
          try {
            stage.setPointerCapture?.(pointerId);
            captured = true;
          } catch {
            captured = false;
          }
        }
      }
      if (moved) {
        state.pos = startPos - dx / Math.max(cardW * 0.65, 120);
        render();
      }
    };

    const endDrag = (e) => {
      if (!dragging) return;
      const didMove = moved;
      const tappedCard = downCard;
      dragging = false;
      moved = false;
      downCard = null;
      stage.classList.remove('is-dragging');
      if (captured) {
        captured = false;
        try {
          if (stage.hasPointerCapture?.(pointerId)) stage.releasePointerCapture(pointerId);
        } catch {
          // ignore release errors
        }
      }
      if (!didMove && e?.type === 'pointerup' && e.pointerType !== 'mouse' && tappedCard && !e.target.closest('a, button')) {
        const href = tappedCard.dataset.href;
        if (href) {
          suppressClickUntil = performance.now() + 450;
          navigate(href);
          return;
        }
      }
      if (didMove && e?.type !== 'pointercancel') {
        suppressClickUntil = performance.now() + 350;
        animateTo(Math.round(state.pos), 0.55, 'power3.out');
      } else if (Math.abs(state.pos - Math.round(state.pos)) > 0.01) {
        animateTo(Math.round(state.pos), 0.35, 'power3.out');
      } else {
        scheduleAuto(2400);
      }
    };

    stage.addEventListener('pointerdown', onPointerDown);
    stage.addEventListener('pointermove', onPointerMove);
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);

    const cardHandlers = cardEls.map((c, i) => {
      const handler = (e) => {
        if (performance.now() < suppressClickUntil) {
          e.preventDefault();
          return;
        }
        const isCurrent =
          matchMedia('(max-width: 1080px)').matches ||
          i === mod(Math.round(state.pos)) ||
          (wasCenter && i === downIndex);
        if (!isCurrent) {
          e.preventDefault();
          goToIndex(i);
        } else if (!e.target.closest('a, button')) {
          const href = c.dataset.href;
          if (href) navigate(href);
        }
      };
      c.addEventListener('click', handler);
      return [c, handler];
    });

    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        step(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        step(1);
      }
    };
    sec.addEventListener('keydown', onKeyDown);

    const setPause = (v) => {
      paused = v;
      if (paused) stopAuto();
      else scheduleAuto(1600);
    };
    const onEnter = (e) => {
      if (e.pointerType === 'mouse') setPause(true);
    };
    const onLeave = (e) => {
      if (e.pointerType === 'mouse') setPause(false);
    };
    const navEl = sec.querySelector('.showcase__nav');
    stage.addEventListener('pointerenter', onEnter);
    stage.addEventListener('pointerleave', onLeave);
    navEl?.addEventListener('pointerenter', onEnter);
    navEl?.addEventListener('pointerleave', onLeave);

    const onFocusIn = () => setPause(true);
    const onFocusOut = (e) => {
      if (!sec.contains(e.relatedTarget)) setPause(false);
    };
    sec.addEventListener('focusin', onFocusIn);
    sec.addEventListener('focusout', onFocusOut);

    const onVisChange = () => {
      if (document.hidden) stopAuto();
      else scheduleAuto(1600);
    };
    document.addEventListener('visibilitychange', onVisChange);

    let io = null;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          inView = entries[0].isIntersecting;
          if (inView) scheduleAuto(1400);
          else stopAuto();
        },
        { rootMargin: '-68px 0px 0px 0px', threshold: 0.5 }
      );
      io.observe(stage);
    } else {
      inView = true;
      scheduleAuto(1400);
    }

    const onResizeOrLoad = () => {
      measure();
      render();
    };
    window.addEventListener('resize', onResizeOrLoad, { passive: true });
    window.addEventListener('load', onResizeOrLoad);

    measure();
    render();

    return () => {
      stopAuto();
      if (tween) tween.kill();
      io?.disconnect();
      prevBtn?.removeEventListener('click', onPrev);
      nextBtn?.removeEventListener('click', onNext);
      stage.removeEventListener('pointerdown', onPointerDown);
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerup', endDrag);
      stage.removeEventListener('pointercancel', endDrag);
      cardHandlers.forEach(([c, fn]) => c.removeEventListener('click', fn));
      sec.removeEventListener('keydown', onKeyDown);
      stage.removeEventListener('pointerenter', onEnter);
      stage.removeEventListener('pointerleave', onLeave);
      navEl?.removeEventListener('pointerenter', onEnter);
      navEl?.removeEventListener('pointerleave', onLeave);
      sec.removeEventListener('focusin', onFocusIn);
      sec.removeEventListener('focusout', onFocusOut);
      document.removeEventListener('visibilitychange', onVisChange);
      window.removeEventListener('resize', onResizeOrLoad);
      window.removeEventListener('load', onResizeOrLoad);
    };
  }, [cards.length, navigate]);

  return (
    <section ref={secRef} className="showcase" id={id} aria-roledescription="carousel" aria-label={title}>
      <div className="wrap showcase__head">
        {kicker ? <Eyebrow>{kicker}</Eyebrow> : null}
        <SplitLines text={title} />
        {subtitle ? (
          <p className="muted showcase__sub" data-fade>
            {subtitle}
          </p>
        ) : null}
      </div>
      <div ref={stageRef} className="showcase__stage" data-showcase tabIndex={0} aria-label="Experience cards">
        <div className="showcase__track">
          {cards.map((c, i) => (
            <article
              key={c.name}
              className={`showcase__card${i === 0 ? ' is-center' : ''}${c.enquireHref || c.enquireModal ? ' showcase__card--enquire' : ''}`}
              data-index={i}
              data-href={c.href}
            >
              <Picture photo={c.photo} eager={i < 3} alt={c.alt || c.name} />
              <div className="showcase__dim" aria-hidden="true" />
              <div className="showcase__info">
                {c.tag ? <span className="showcase__tag">{c.tag}</span> : null}
                <h3>{c.name}</h3>
                {c.line ? <p>{c.line}</p> : null}
              </div>
              {c.enquireModal ? (
                <button
                  type="button"
                  className="showcase__enquire"
                  data-enquire={c.name}
                  onClick={(e) => {
                    const card = e.currentTarget.closest('.showcase__card');
                    if (card && !card.classList.contains('is-center')) return;
                    e.stopPropagation();
                    onEnquire?.(c.name);
                  }}
                >
                  <Icon name="wa" />
                  <span>{c.enquireText || 'Enquire'}</span>
                </button>
              ) : c.enquireHref ? (
                <SmartLink className="showcase__enquire" to={c.enquireHref}>
                  <Icon name="wa" />
                  <span>{c.enquireText || 'Enquire'}</span>
                </SmartLink>
              ) : (
                <SmartLink className="showcase__go" to={c.href} aria-label={`Explore ${c.name}`}>
                  <Icon name="arrow" />
                </SmartLink>
              )}
            </article>
          ))}
        </div>
      </div>
      <div className="wrap showcase__nav">
        <button type="button" className="showcase__btn" data-prev aria-label="Previous experience">
          <Icon name="arrowLeft" />
        </button>
        <button type="button" className="showcase__btn" data-next aria-label="Next experience">
          <Icon name="arrowRight" />
        </button>
      </div>
    </section>
  );
}
