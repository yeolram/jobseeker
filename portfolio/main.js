'use strict';

/* ── Hamburger menu ──────────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('is-open');
  hamburger.classList.toggle('is-open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('is-open');
    hamburger.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

/* ── Hero sequential fade-in ─────────────────────────────── */
const fadeOrder = [
  '.hero__label',
  '.hero__title',
  '.hero__sub',
  '.hero__kpi',
  '.hero__cta',
  '.hero__right',
];

const BASE_DELAY  = 120;   // ms before first item
const STEP_DELAY  = 150;   // ms between items

fadeOrder.forEach((selector, i) => {
  const el = document.querySelector(selector);
  if (!el) return;

  setTimeout(() => {
    el.classList.add('is-visible');
  }, BASE_DELAY + i * STEP_DELAY);
});
