import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { dotField } from './dots';

declare global {
  interface Window {
    __motion?: boolean;
  }
}

const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

gsap.registerPlugin(ScrollTrigger, SplitText);
window.__motion = true;

/* ---------- Things that run regardless of motion preference ---------- */

const header = document.querySelector<HTMLElement>('.header');

// Cursor spotlight on cards (purely hover feedback).
document.querySelectorAll<HTMLElement>('.spot').forEach((el) => {
  el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
});

if (reduced) {
  root.classList.remove('motion');
} else {
  init();
}

function init() {
  /* ---------- Smooth scroll ---------- */
  const lenis = new Lenis({ duration: 1.1, anchors: { offset: -72 } });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  // Hide the header while scrolling down, bring it back on the way up.
  lenis.on('scroll', ({ scroll, direction }: Lenis) => {
    header?.classList.toggle('is-hidden', direction === 1 && scroll > 240);
  });

  /* ---------- Hero dot field ---------- */
  const canvas = document.querySelector<HTMLCanvasElement>('.dots');
  if (canvas) dotField(canvas);

  /* ---------- Text: masked line reveals ---------- */
  document.fonts.ready.then(() => {
    document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
      const immediate = el.hasAttribute('data-split-immediate');
      SplitText.create(el, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'split-line',
        autoSplit: true,
        onSplit(self) {
          gsap.set(el, { visibility: 'visible' });
          return gsap.from(self.lines, {
            yPercent: 110,
            duration: immediate ? 1.2 : 1,
            ease: 'expo.out',
            stagger: 0.09,
            delay: immediate ? 0.15 : 0,
            scrollTrigger: immediate ? undefined : { trigger: el, start: 'top 88%', once: true },
          });
        },
      });
    });
    ScrollTrigger.refresh();
  });

  /* ---------- Generic reveals, batched so siblings stagger ---------- */
  const reveals = gsap.utils.toArray<HTMLElement>('[data-reveal]');
  gsap.set(reveals, { autoAlpha: 0, y: 28 });
  ScrollTrigger.batch(reveals, {
    start: 'top 90%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.08,
        overwrite: true,
      }),
  });

  /* ---------- Hero dashboard: tilted, flattens as it scrolls in ---------- */
  const frame = document.querySelector<HTMLElement>('[data-tilt]');
  if (frame) {
    gsap.fromTo(
      frame,
      { rotateX: 24, scale: 0.9, y: 40, autoAlpha: 0 },
      { rotateX: 24, scale: 0.9, y: 0, autoAlpha: 1, duration: 1.4, ease: 'expo.out', delay: 0.45 },
    );
    gsap.to(frame, {
      rotateX: 0,
      scale: 1,
      ease: 'none',
      scrollTrigger: { trigger: frame, start: 'top 85%', end: 'top 20%', scrub: 0.6 },
    });
    gsap.fromTo(
      frame.querySelector('.sheen'),
      { backgroundPosition: '120% 0' },
      {
        backgroundPosition: '-20% 0',
        ease: 'none',
        scrollTrigger: { trigger: frame, start: 'top 80%', end: 'bottom 30%', scrub: true },
      },
    );
  }

  /* ---------- Parallax inside media cards ---------- */
  gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
    gsap.fromTo(
      el,
      { yPercent: 8 },
      {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  });

  /* ---------- Stack marquee: speeds up with scroll velocity ---------- */
  const track = document.querySelector<HTMLElement>('[data-marquee]');
  if (track) {
    const loop = gsap.to(track, { xPercent: -50, duration: 40, ease: 'none', repeat: -1 });
    ScrollTrigger.create({
      trigger: track,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        const dir = self.direction === -1 ? -1 : 1;
        const speed = 1 + Math.min(Math.abs(self.getVelocity()) / 250, 6);
        gsap.to(loop, {
          timeScale: dir * speed,
          duration: 0.2,
          overwrite: true,
          onComplete: () => void gsap.to(loop, { timeScale: dir, duration: 1.2, ease: 'power2.out' }),
        });
      },
    });
  }

  /* ---------- Process: pinned horizontal scroll on wide screens ---------- */
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1000px)', () => {
    const pin = document.querySelector<HTMLElement>('[data-hscroll]');
    const row = document.querySelector<HTMLElement>('[data-hscroll-track]');
    const bar = document.querySelector<HTMLElement>('[data-hscroll-bar]');
    if (!pin || !row) return;
    const distance = () => Math.max(0, row.scrollWidth - window.innerWidth);
    const tween = gsap.to(row, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: pin,
        start: 'center center',
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 0.8,
        invalidateOnRefresh: true,
        onUpdate: (self) => bar && gsap.set(bar, { scaleX: self.progress }),
      },
    });
    return () => tween.scrollTrigger?.kill();
  });

  /* ---------- Footer wordmark: letters rise in sequence ---------- */
  const mark = document.querySelector<HTMLElement>('[data-wordmark]');
  if (mark) {
    gsap.from(mark.children, {
      yPercent: 70,
      opacity: 0,
      stagger: 0.06,
      ease: 'none',
      scrollTrigger: { trigger: mark, start: 'top bottom', end: 'bottom bottom', scrub: 0.6 },
    });
  }

  /* ---------- Magnetic buttons ---------- */
  if (finePointer) {
    document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
      const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
      const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        x((e.clientX - r.left - r.width / 2) * 0.28);
        y((e.clientY - r.top - r.height / 2) * 0.38);
      });
      el.addEventListener('pointerleave', () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)' });
      });
    });
  }

  // Images and fonts change layout; recompute trigger positions once settled.
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
