/* ============================================
   ALYSSON JANUÁRIO — main.js
   Navegação, reveal on scroll e FAQ accordion
   ============================================ */

(function () {
    'use strict';

    /* =====================
       MENU MOBILE
       ===================== */
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.getElementById('mobile-menu');

    function closeMobileMenu() {
        hamburger.classList.remove('is-active');
        hamburger.setAttribute('aria-expanded', 'false');
        mobileMenu.classList.remove('is-open');
    }

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            const isOpen = mobileMenu.classList.toggle('is-open');
            hamburger.classList.toggle('is-active', isOpen);
            hamburger.setAttribute('aria-expanded', String(isOpen));
        });

        mobileMenu.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', closeMobileMenu);
        });
    }

    /* =====================
       NAVBAR — LINK ATIVO CONFORME SCROLL
       ===================== */
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.navbar-nav a[data-section]');

    if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
        const sectionObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const id = entry.target.getAttribute('id');
                        navLinks.forEach((link) => {
                            link.classList.toggle('active', link.dataset.section === id);
                        });
                    }
                });
            },
            { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
        );

        sections.forEach((section) => sectionObserver.observe(section));
    }

    /* =====================
       REVEAL ON SCROLL
       ===================== */
    const revealElements = document.querySelectorAll('.reveal');

    if (revealElements.length && 'IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15 }
        );

        revealElements.forEach((el) => revealObserver.observe(el));
    } else {
        revealElements.forEach((el) => el.classList.add('is-visible'));
    }

    /* =====================
       FAQ ACCORDION
       ===================== */
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach((item) => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            const isOpen = item.classList.contains('is-open');

            faqItems.forEach((other) => {
                other.classList.remove('is-open');
                other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
            });

            if (!isOpen) {
                item.classList.add('is-open');
                question.setAttribute('aria-expanded', 'true');
            }
        });
    });

    /* =====================
       ALTERAÇÃO DE TEMA (CLARO / ESCURO)
       ===================== */
    const themeBtn = document.querySelector('.theme-toggle');

    function setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        try {
            localStorage.setItem('theme', theme);
        } catch (e) { /* noop */ }
    }

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
            const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
            setTheme(nextTheme);
        });
    }

    /* =====================
       CATÁLOGO INTERATIVO (FILTRAGEM DEMO)
       ===================== */
    const catalogTabs = document.querySelectorAll('.catalog-tab');
    const catalogCards = document.querySelectorAll('.catalog-card');

    if (catalogTabs.length && catalogCards.length) {
        catalogTabs.forEach((tab) => {
            tab.addEventListener('click', () => {
                catalogTabs.forEach((t) => t.classList.remove('active'));
                tab.classList.add('active');

                const filter = tab.dataset.filter;

                catalogCards.forEach((card) => {
                    const category = card.dataset.category;
                    if (filter === 'all' || category === filter) {
                        card.style.display = 'flex';
                        card.classList.add('is-visible');
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    /* =====================
       ANO DINÂMICO NO FOOTER
       ===================== */
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }
})();
