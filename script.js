/**
 * script.js — Colibri Landing Page Behavioral Modules
 *
 * Modules:
 *  8.1  — Nav Toggle (focus management, aria-expanded, tabindex)
 *  8.4  — Header Scroll-Shadow
 *  8.6  — FAQ Accordion (grid-template-rows transition)
 *  8.8  — Contact Form WhatsApp URL Builder
 *  8.11 — Scroll-Reveal IntersectionObserver
 *  8.13 — Dashboard Visual Chart Animation
 *  8.14 — Hero Stat Counter Animation
 *  8.15 — Null Guards & Error Safety (applied throughout)
 */

'use strict';

/* =========================================================================
   MODULE 8.1 — Nav Toggle
   Requirements: 5.4, 3.7, 9.4, 9.7, 9.13, 9.14
   ========================================================================= */
try {
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu   = document.querySelector('#nav-menu');

  if (navToggle && navMenu) {
    const navAnchors = Array.from(navMenu.querySelectorAll('a'));

    /**
     * Set tabindex on every nav link.
     * -1 when menu is closed so keyboard users skip invisible links (9.14).
     */
    function setNavTabindex(open) {
      navAnchors.forEach(a => {
        a.setAttribute('tabindex', open ? '0' : '-1');
      });
    }

    /** Open the mobile menu and move focus to first link (9.13). */
    function openMenu() {
      navMenu.classList.add('open');
      navToggle.setAttribute('aria-expanded', 'true');
      setNavTabindex(true);
      if (navAnchors.length > 0) {
        navAnchors[0].focus();
      }
    }

    /** Close the mobile menu and return focus to toggle button (9.13). */
    function closeMenu() {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      setNavTabindex(false);
    }

    // Initial state: menu closed, links removed from tab order (9.14)
    navToggle.setAttribute('aria-expanded', 'false');
    setNavTabindex(false);

    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.contains('open');
      if (isOpen) {
        closeMenu();
        navToggle.focus(); // return focus to toggle on close (9.13)
      } else {
        openMenu();
      }
    });

    // Close menu when any nav link is clicked (3.7)
    navAnchors.forEach(link => {
      link.addEventListener('click', () => {
        closeMenu();
        navToggle.focus();
      });
    });
  }
} catch (err) {
  console.error('[NavToggle]', err);
}

/* =========================================================================
   MODULE 8.4 — Header Scroll-Shadow
   Requirements: 5.7
   ========================================================================= */
try {
  const header = document.querySelector('.header');

  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 24px rgba(244,180,0,0.12)';
      } else {
        header.style.boxShadow = '';
      }
    }, { passive: true });
  }
} catch (err) {
  console.error('[HeaderScrollShadow]', err);
}

/* =========================================================================
   MODULE 8.6 — FAQ Accordion
   Requirements: 3.8, 10.3
   Uses CSS grid-template-rows: 0fr → 1fr for smooth height transition.
   The .faq-answer elements are never hidden with the `hidden` attribute —
   visibility is controlled entirely by toggling the .open class which
   drives the CSS grid-template-rows transition.
   ========================================================================= */
try {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const btn    = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    if (!btn || !answer) return;

    // Ensure answers are never hidden via the attribute — CSS controls visibility
    answer.removeAttribute('hidden');

    btn.addEventListener('click', () => {
      const isOpen = btn.getAttribute('aria-expanded') === 'true';

      if (isOpen) {
        btn.setAttribute('aria-expanded', 'false');
        answer.classList.remove('open');
      } else {
        btn.setAttribute('aria-expanded', 'true');
        answer.classList.add('open');
      }
    });
  });
} catch (err) {
  console.error('[FAQAccordion]', err);
}

/* =========================================================================
   MODULE 8.8 — Contact Form WhatsApp URL Builder
   Requirements: 4.4, 4.5, 4.8, 5.5, 5.8
   WhatsApp number extracted from index.html: 5532984327514
   ========================================================================= */
try {
  const form        = document.getElementById('contact-form');
  const waFallback  = document.getElementById('wa-fallback');
  const PHONE       = '5532984327514';

  /** Map select values to human-readable text for the WhatsApp message. */
  function getInteresseText(selectEl) {
    if (!selectEl) return '';
    const idx = selectEl.selectedIndex;
    return idx >= 0 ? selectEl.options[idx].text : '';
  }

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();

      try {
        const nomeEl      = document.getElementById('nome');
        const emailEl     = document.getElementById('email');
        const whatsappEl  = document.getElementById('whatsapp');
        const interesseEl = document.getElementById('interesse');

        const nome         = nomeEl      ? nomeEl.value.trim()       : '';
        const email        = emailEl     ? emailEl.value.trim()      : '';
        const whatsapp     = whatsappEl  ? whatsappEl.value.trim()   : '';
        const interesseText = getInteresseText(interesseEl);

        const message = encodeURIComponent(
          `Olá Gustavo! Vim pela landing page.\n\n` +
          `Nome: ${nome}\n` +
          `E-mail: ${email}\n` +
          `WhatsApp: ${whatsapp}\n` +
          `Interesse: ${interesseText}`
        );

        const url    = `https://wa.me/${PHONE}?text=${message}`;
        const newTab = window.open(url, '_blank');

        if (newTab === null) {
          // Popup was blocked — show fallback URL to the user (4.8, 5.8)
          if (waFallback) {
            waFallback.textContent =
              `Não foi possível abrir o WhatsApp automaticamente. Acesse o link abaixo:\n${url}`;
            waFallback.hidden = false;
          }
          // Attempt clipboard copy as bonus UX
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(url).catch(() => {
              // Clipboard write failed silently — the fallback URL is already visible
            });
          }
        } else {
          // Successful open — clear all four fields (5.8)
          if (nomeEl)      nomeEl.value      = '';
          if (emailEl)     emailEl.value     = '';
          if (whatsappEl)  whatsappEl.value  = '';
          if (interesseEl) interesseEl.selectedIndex = 0;

          // Hide any previously shown fallback
          if (waFallback) waFallback.hidden = true;
        }
      } catch (innerErr) {
        console.error('[ContactForm inner]', innerErr);
      }
    });
  }
} catch (err) {
  console.error('[ContactForm]', err);
}

/* =========================================================================
   MODULE 8.11 — Scroll-Reveal IntersectionObserver
   Requirements: 10.1
   Targets: .card, .step, .result-card, .testimonial
   Initial CSS state (opacity:0; transform:translateY(24px)) expected in
   style.css / added by Wave 10.
   ========================================================================= */
try {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.triggered) {
        entry.target.dataset.triggered = 'true';
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  const revealTargets = document.querySelectorAll('.card, .step, .result-card, .testimonial');
  revealTargets.forEach(el => {
    if (el) revealObserver.observe(el);
  });
} catch (err) {
  console.error('[ScrollReveal]', err);
}

/* =========================================================================
   MODULE 8.13 — Dashboard Visual Chart Animation
   Requirements: 5.3
   ========================================================================= */
try {
  const chart = document.querySelector('.chart');

  if (chart) {
    let chartTriggered = false;

    const chartObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !chartTriggered) {
          chartTriggered = true;
          const bars = entry.target.querySelectorAll('.bar');
          bars.forEach((bar, i) => {
            bar.style.transitionDelay = `${i * 0.08}s`;
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    chartObserver.observe(chart);
  }
} catch (err) {
  console.error('[ChartAnimation]', err);
}

/* =========================================================================
   MODULE 8.14 — Hero Stat Counter Animation
   Requirements: 10.6

   HTML stat structure:
     <div class="stat">
       <strong class="stat-value" data-target="2500000">R$ 2,5M</strong>
       <span>em vendas geradas</span>
     </div>

   Formatting rules derived from initial text content of each stat:
     • data-target="2500000" → displayed as "R$ 2,5M"  (prefix "R$", divisor 1e6, suffix "M")
     • data-target="150"     → displayed as "150+"       (suffix "+")
     • data-target="87"      → displayed as "8,7%"       (divide by 10, decimal comma, suffix "%")
   ========================================================================= */
try {
  const heroStats = document.querySelector('.hero-stats');

  if (heroStats) {
    /**
     * Detect formatting for a stat element from its initial text content.
     * Returns { prefix, suffix, divisor, decimals, decimalSep }
     */
    function detectFormat(el) {
      const text = (el.textContent || '').trim();
      const prefix     = text.startsWith('R$') ? 'R$ ' : '';
      const hasMillion = text.includes('M');
      const hasPercent = text.includes('%');
      const hasPlus    = text.includes('+');
      const hasComma   = text.replace(prefix, '').includes(',');

      let divisor   = 1;
      let decimals  = 0;
      let suffix    = '';

      if (hasMillion) {
        divisor  = 1_000_000;
        decimals = 1;
        suffix   = 'M';
      } else if (hasPercent) {
        divisor  = 10;
        decimals = 1;
        suffix   = '%';
      } else if (hasPlus) {
        suffix = '+';
      }

      return { prefix, suffix, divisor, decimals, hasComma };
    }

    /**
     * Format a numeric counter value according to the stat's detected rules.
     */
    function formatValue(val, { prefix, suffix, divisor, decimals, hasComma }) {
      const divided = val / divisor;
      let numStr;
      if (decimals > 0) {
        numStr = divided.toFixed(decimals);
        if (hasComma || prefix === 'R$ ') {
          numStr = numStr.replace('.', ',');
        }
      } else {
        numStr = String(Math.floor(divided));
      }
      return `${prefix}${numStr}${suffix}`;
    }

    /**
     * Animate a counter element from 0 to target over `duration` ms.
     * Uses requestAnimationFrame for smooth interpolation.
     */
    function animateCounter(el, target, duration) {
      const fmt = detectFormat(el);
      let startTime = null;

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        const elapsed  = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const current  = Math.floor(progress * target);
        el.textContent = formatValue(current, fmt);
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          // Ensure final value is exactly the target
          el.textContent = formatValue(target, fmt);
        }
      }

      requestAnimationFrame(step);
    }

    let statsTriggered = false;

    const statsObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !statsTriggered) {
          statsTriggered = true;

          const statEls = entry.target.querySelectorAll('.stat-value[data-target]');
          statEls.forEach(el => {
            const target = parseInt(el.getAttribute('data-target'), 10);
            if (!isNaN(target)) {
              if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                animateCounter(el, target, 1500);
              } else {
                // Immediately set the final value — no animation
                const fmt = detectFormat(el);
                el.textContent = formatValue(target, fmt);
              }
            }
          });

          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statsObserver.observe(heroStats);
  }
} catch (err) {
  console.error('[StatCounter]', err);
}
