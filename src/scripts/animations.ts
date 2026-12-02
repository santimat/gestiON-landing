/**
 * Animaciones de la landing con GSAP + ScrollTrigger.
 *
 * Marcadores en el HTML:
 *   data-reveal                → el elemento aparece subiendo al entrar en pantalla.
 *   data-reveal-stagger        → sus hijos aparecen uno detrás de otro.
 *   data-reveal-stagger="pop"  → idem, con un pequeño rebote de escala.
 *   data-hero / data-hero-bg / data-hero-item, data-problem-line, data-bar,
 *   data-mockup, data-mockup-stats, data-step*, data-parallax, data-pricing-card,
 *   data-count-to, data-accordion → animaciones puntuales de cada sección.
 *
 * Con "reducir movimiento" activado no se anima nada de scroll y el acordeón
 * abre/cierra sin transición. Layout.astro oculta los elementos antes del primer
 * pintado (clase .js-anim) para que no "parpadeen" antes de animarse.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const $ = <T extends Element = HTMLElement>(selector: string, scope: ParentNode = document) =>
  Array.from(scope.querySelectorAll<T & Element>(selector)) as T[];

/* ------------------------------------------------------------------ */
/* Animaciones de scroll                                              */
/* ------------------------------------------------------------------ */

function initScrollAnimations() {
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.defaults({ ease: 'power3.out', duration: 0.9 });

    // Hero: la foto se acomoda y el texto entra en cascada al cargar.
    const heroBg = document.querySelector('[data-hero-bg]');
    const heroItems = $('[data-hero-item]');
    const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
    if (heroBg) intro.fromTo(heroBg, { scale: 1.2 }, { scale: 1.08, duration: 1.8, ease: 'power2.out' }, 0);
    intro.fromTo(heroItems, { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 1, stagger: 0.12 }, 0.15);

    // Hero: parallax suave de la foto mientras se scrollea hacia abajo.
    if (heroBg) {
      gsap.to(heroBg, {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: true },
      });
    }

    // Entradas genéricas: cortas y sutiles (≤ 0,5 s, 16 px), para que no compitan con los
    // momentos propios de cada sección (hero, mockup, barras, pasos, precio).
    const REVEAL = { y: 16, duration: 0.5, stagger: 0.08, ease: 'power3.out' };

    // Elementos sueltos.
    $('[data-reveal]').forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: REVEAL.y },
        {
          opacity: 1,
          y: 0,
          duration: REVEAL.duration,
          ease: REVEAL.ease,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        },
      );
    });

    // Grupos en cascada.
    $('[data-reveal-stagger]').forEach((group) => {
      const pop = group.dataset.revealStagger === 'pop';
      gsap.fromTo(
        Array.from(group.children),
        pop ? { opacity: 0, scale: 0.9, y: 8 } : { opacity: 0, y: REVEAL.y },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: pop ? 0.45 : REVEAL.duration,
          ease: pop ? 'back.out(1.7)' : REVEAL.ease,
          stagger: pop ? 0.05 : REVEAL.stagger,
          scrollTrigger: { trigger: group, start: 'top 85%', once: true },
        },
      );
    });

    // "¿Te suena familiar?": la línea entre "antes" y "después" se dibuja de arriba hacia abajo.
    $('[data-problem-line]').forEach((line) => {
      gsap.fromTo(
        line,
        { scaleY: 0, transformOrigin: 'top center' },
        {
          scaleY: 1,
          duration: 0.8,
          ease: 'power2.inOut',
          delay: 0.5,
          scrollTrigger: { trigger: line, start: 'top 85%', once: true },
        },
      );
    });

    // Funcionalidades: las barras del gráfico crecen desde abajo.
    $('[data-bar]').forEach((bar, i) => {
      gsap.fromTo(
        bar,
        { scaleY: 0, transformOrigin: 'bottom center' },
        {
          scaleY: 1,
          duration: 0.7,
          ease: 'back.out(1.6)',
          delay: 0.3 + (i % 7) * 0.06,
          scrollTrigger: { trigger: bar.parentElement?.parentElement ?? bar, start: 'top 90%', once: true },
        },
      );
    });

    // Vista del sistema: el mockup se "levanta" y se endereza a medida que entra en pantalla.
    // Hay dos (escritorio y vertical para mobile); solo uno se muestra según el ancho.
    $('[data-mockup]').forEach((mockup) => {
      gsap.fromTo(
        mockup,
        { rotationX: 22, y: 90, scale: 0.9, transformPerspective: 1400, transformOrigin: '50% 0%' },
        {
          rotationX: 0,
          y: 0,
          scale: 1,
          ease: 'none',
          scrollTrigger: { trigger: mockup, start: 'top 100%', end: 'top 40%', scrub: 0.6 },
        },
      );
      const stats = mockup.querySelector('[data-mockup-stats]');
      if (stats) {
        gsap.fromTo(
          Array.from(stats.children),
          { opacity: 0, y: REVEAL.y },
          {
            opacity: 1,
            y: 0,
            duration: REVEAL.duration,
            stagger: REVEAL.stagger,
            scrollTrigger: { trigger: mockup, start: 'top 60%', once: true },
          },
        );
      }
    });

    // Para cualquier comercio: parallax de la foto de fondo.
    $('[data-parallax]').forEach((img) => {
      gsap.fromTo(
        img,
        { yPercent: -8, scale: 1.15 },
        {
          yPercent: 8,
          scale: 1.15,
          ease: 'none',
          scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    });

    // Cómo funciona (desktop): la imagen entra desde su lado y el texto en cascada.
    $('[data-step]').forEach((step) => {
      const fromRight = step.dataset.stepSide === 'right';
      const media = step.querySelector('[data-step-media]');
      const text = step.querySelector('[data-step-text]');
      const tl = gsap.timeline({ scrollTrigger: { trigger: step, start: 'top 75%', once: true } });
      if (media) {
        tl.fromTo(
          media,
          { opacity: 0, x: fromRight ? 80 : -80, rotation: fromRight ? 2 : -2 },
          { opacity: 1, x: 0, rotation: 0, duration: 1 },
        );
      }
      if (text) {
        tl.fromTo(
          Array.from(text.children),
          { opacity: 0, y: REVEAL.y },
          { opacity: 1, y: 0, duration: REVEAL.duration, stagger: REVEAL.stagger },
          0.2,
        );
      }
    });

    // Precio: la tarjeta sube con un leve zoom y el precio cuenta hasta su valor.
    const card = document.querySelector('[data-pricing-card]');
    if (card) {
      gsap.fromTo(
        card,
        { opacity: 0, y: 60, scale: 0.94 },
        { opacity: 1, y: 0, scale: 1, duration: 1, scrollTrigger: { trigger: card, start: 'top 85%', once: true } },
      );
    }
    $('[data-count-to]').forEach((el) => {
      const target = Number(el.dataset.countTo);
      const format = (n: number) => `$${Math.round(n).toLocaleString('es-AR')}`;
      const counter = { value: 0 };
      gsap.to(counter, {
        value: target,
        duration: 1.4,
        ease: 'power2.out',
        delay: 0.3,
        onUpdate: () => {
          el.textContent = format(counter.value);
        },
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true,
          onEnter: () => {
            el.textContent = format(0);
          },
        },
      });
    });

    return () => gsap.defaults({ ease: 'power1.out', duration: 0.5 });
  });
}

/* ------------------------------------------------------------------ */
/* Acordeones animados (FAQ y pasos mobile)                                             */
/* ------------------------------------------------------------------ */

function initAccordions() {
  $('[data-accordion]').forEach((accordion) => {
    const items = $<HTMLDetailsElement>('details', accordion);

    // El atributo `name` cierra los otros ítems al instante; lo manejamos a mano para animarlo.
    items.forEach((item) => item.removeAttribute('name'));

    const contentOf = (item: HTMLDetailsElement) =>
      item.querySelector<HTMLElement>('[data-accordion-content]');
    const animate = () => !prefersReducedMotion.matches;

    const open = (item: HTMLDetailsElement) => {
      const content = contentOf(item);
      item.removeAttribute('data-closing');
      item.open = true;
      if (!content) return;
      gsap.killTweensOf(content);
      gsap.fromTo(
        content,
        { height: 0, autoAlpha: 0 },
        {
          height: 'auto',
          autoAlpha: 1,
          duration: animate() ? 0.45 : 0,
          ease: 'power3.out',
          clearProps: 'height,opacity,visibility',
        },
      );
    };

    const close = (item: HTMLDetailsElement) => {
      const content = contentOf(item);
      if (!content || !animate()) {
        item.open = false;
        return;
      }
      item.setAttribute('data-closing', '');
      gsap.killTweensOf(content);
      gsap.to(content, {
        height: 0,
        autoAlpha: 0,
        duration: 0.35,
        ease: 'power2.inOut',
        onComplete: () => {
          item.open = false;
          item.removeAttribute('data-closing');
          gsap.set(content, { clearProps: 'height,opacity,visibility' });
        },
      });
    };

    items.forEach((item) => {
      const summary = item.querySelector('summary');
      summary?.addEventListener('click', (event) => {
        event.preventDefault();
        const isOpen = item.open && !item.hasAttribute('data-closing');
        if (isOpen) {
          close(item);
        } else {
          items.forEach((other) => {
            if (other !== item && other.open && !other.hasAttribute('data-closing')) close(other);
          });
          open(item);
        }
      });
    });
  });
}

/* ------------------------------------------------------------------ */
/* Teclado: lo que recibe foco no puede quedar oculto                 */
/* ------------------------------------------------------------------ */

/**
 * Las apariciones usan `opacity` (no `visibility`/autoAlpha) para que los links y botones
 * que todavía no se animaron sigan siendo alcanzables con Tab. Si algo recibe foco antes
 * de que su animación haya corrido, la completamos al instante para que se vea.
 */
function revealOnFocus() {
  document.addEventListener('focusin', (event) => {
    for (let el = event.target as Element | null; el && el !== document.body; el = el.parentElement) {
      gsap.getTweensOf(el).forEach((tween) => {
        const parent = tween.parent;
        const owner = parent && parent !== gsap.globalTimeline ? parent : tween;
        // Las animaciones atadas al scroll (parallax, mockup) siguen su propio recorrido.
        if (owner.scrollTrigger?.vars.scrub) return;
        owner.progress(1);
      });
    }
  });
}

/* ------------------------------------------------------------------ */

initAccordions();
initScrollAnimations();
revealOnFocus();

// A partir de acá GSAP controla la opacidad; quitamos el ocultamiento inicial del CSS.
root.classList.remove('js-anim');

// Las imágenes y fuentes cambian alturas al cargar: recalculamos los puntos de disparo.
window.addEventListener('load', () => ScrollTrigger.refresh());
