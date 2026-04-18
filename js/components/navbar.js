import { state } from '../state.js';
import { t, setLanguage } from '../i18n.js';

export function renderNavbar() {
  const header = document.createElement('header');
  header.className = 'navbar';
  
  const user = state.getCurrentUser();
  const currentLang = state.get('language') || 'en';
  
  // Extract initials
  const initials = user ? user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : 'U';
  const avatarHtml = (user && user.profilePic) 
    ? `<img src="${user.profilePic}" alt="Profile" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;">`
    : initials;

  header.innerHTML = `
    <div class="container">
      <a href="#/" class="navbar-brand" id="nav-brand" style="display:flex; align-items:center; gap:5px; min-width: 180px;">
        <svg width="150" height="60" viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
          <text x="80" y="100" text-anchor="middle" style="font: bold 100px sans-serif; fill: var(--color-accent);">C</text>
          <path transform="translate(135, 20) scale(1.3)" d="M35 15c-18 0-33 15-33 33 0 28 33 55 33 55s33-27 33-55c0-18-15-33-33-33zm0 48c-8 0-15-7-15-15s7-15 15-15 15 7 15 15-7 15-15 15z" fill="var(--color-accent)"/>
          <text x="280" y="100" text-anchor="middle" style="font: bold 100px sans-serif; fill: var(--color-accent);">M</text>
          <text x="200" y="175" text-anchor="middle" style="font: 700 11px serif; fill: white; letter-spacing: 1px; text-transform: uppercase;">COMMERCIAL REAL ESTATE INTERNATIONAL</text>
        </svg>
      </a>
      
      <button id="mobile-menu-btn" class="btn-icon mobile-only" style="margin-left: auto; margin-right: 1rem;">
        <i class="fa-solid fa-bars"></i>
      </button>
      
      <nav class="navbar-nav">
        <a href="#/" class="nav-link">${t('home')}</a>
        <a href="#/dashboard" class="nav-link">${t('dashboard')}</a>
        <a href="#/properties" class="nav-link">${t('properties')}</a>
        <a href="#/map" class="nav-link">${t('map')}</a>
        <a href="#/files" class="nav-link">Files</a>
        <a href="#/profile" class="nav-link">${t('profile')}</a>
      </nav>
      
      <div class="navbar-user">
        <button id="lang-toggle" class="btn-icon" style="font-size: 0.9rem; font-weight: bold; width: 2.5rem;">
          ${currentLang === 'en' ? 'عربي' : 'EN'}
        </button>
        <button id="theme-toggle" class="btn-icon">
          <i class="fa-solid fa-moon"></i>
        </button>
        <div class="user-profile" style="cursor: pointer; position: relative;" id="profile-btn" title="Go to Profile">
          <div class="avatar">${avatarHtml}</div>
          <span style="font-weight: 500; font-size: 0.9rem;">${user ? user.name : ''}</span>
        </div>
        <button id="logout-btn" class="btn-icon" title="${t('logout')}">
          <i class="fa-solid fa-arrow-right-from-bracket"></i>
        </button>
      </div>
    </div>
  `;

  // Attach events
  header.querySelectorAll('.nav-link, .navbar-brand').forEach(link => {
    link.addEventListener('click', (e) => {
      // Close mobile menu on click
      const nav = header.querySelector('.navbar-nav');
      if (nav.classList.contains('active')) {
        nav.classList.remove('active');
      }
    });
  });

  // Mobile Menu Toggle
  const mobileBtn = header.querySelector('#mobile-menu-btn');
  const navMenu = header.querySelector('.navbar-nav');
  if (mobileBtn) {
    mobileBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });
  }

  // Active state highlighting
  const currentPath = window.location.hash || '#/';
  header.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('href') === currentPath) {
      link.classList.add('active');
    }
  });

  const themeToggle = header.querySelector('#theme-toggle');
  themeToggle.addEventListener('click', () => {
    const html = document.documentElement;
    const isDark = html.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('mapcom_theme', next);
    updateThemeIcon();
  });
  
  function updateThemeIcon() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    themeToggle.innerHTML = isDark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
  }
  updateThemeIcon();

  header.querySelector('#logout-btn').addEventListener('click', () => {
    state.logout();
    window.location.hash = '/login';
  });

  const langToggle = header.querySelector('#lang-toggle');
  langToggle.addEventListener('click', () => {
    const nextLang = state.get('language') === 'en' ? 'ar' : 'en';
    setLanguage(nextLang);
  });

  const profileBtn = header.querySelector('#profile-btn');
  if (profileBtn) {
    profileBtn.addEventListener('click', () => {
      window.location.hash = '/profile';
    });
  }

  return header;
}
