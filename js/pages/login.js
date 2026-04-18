import { state } from '../state.js';
import { showToast } from '../utils.js';

export function renderLogin() {
  const container = document.createElement('div');
  container.className = 'login-page';

  container.innerHTML = `
    <div class="login-card">
      <div class="login-header">
        <div style="margin-bottom: 2rem; display: flex; flex-direction: column; align-items: center; width: 100%;">
          <svg width="400" height="250" viewBox="0 0 500 250" xmlns="http://www.w3.org/2000/svg">
            <text x="100" y="110" text-anchor="middle" style="font: bold 120px sans-serif; fill: white;">C</text>
            <path transform="translate(170, 10) scale(1.6)" d="M35 15c-18 0-33 15-33 33 0 28 33 55 33 55s33-27 33-55c0-18-15-33-33-33zm0 48c-8 0-15-7-15-15s7-15 15-15 15 7 15 15-7 15-15 15z" fill="white"/>
            <text x="350" y="110" text-anchor="middle" style="font: bold 120px sans-serif; fill: white;">M</text>
            <text x="225" y="220" text-anchor="middle" style="font: 700 13px serif; fill: white; letter-spacing: 2px; text-transform: uppercase;">COMMERCIAL REAL ESTATE INTERNATIONAL</text>
          </svg>
        </div>
        <p style="opacity: 0.7; font-size: 1.1rem; margin-top: -10px;">Premium Real Estate Management</p>
      </div>
      
      <form id="login-form">
        <div class="form-group">
          <label class="form-label">Email Address</label>
          <input type="email" id="email" class="form-input" required placeholder="inter ur account">
        </div>
        
        <div class="form-group">
          <label class="form-label">Password</label>
          <input type="password" id="password" class="form-input" required placeholder="Enter your password">
        </div>
        
        <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">
          Sign In <i class="fa-solid fa-arrow-right"></i>
        </button>
      </form>

      <button id="btn-quick-owner" class="btn btn-outline" style="width: 100%; margin-top: 1rem; font-size: 0.85rem; border-color: rgba(255,255,255,0.1); color: rgba(255,255,255,0.6);">
        <i class="fa-solid fa-user-tie"></i> Director Login (Auto-fill)
      </button>
      
      <div style="margin-top: 2rem; text-align: center; font-size: 0.8rem; color: var(--color-text-muted); border-top: 1px solid var(--color-border); padding-top: 1rem;">
        <p><strong>Owner:</strong> ahmadabbas.commercial@gmail.com / password</p>
        <p><strong>Admin:</strong> admin@mapcom.com / password</p>
      </div>
    </div>
  `;

  const form = container.querySelector('#login-form');
  const emailInput = container.querySelector('#email');
  const passInput = container.querySelector('#password');

  container.querySelector('#btn-quick-owner').onclick = () => {
    emailInput.value = 'ahmadabbas.commercial@gmail.com';
    passInput.value = 'password';
    showToast('Director credentials filled!', 'success');
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = form.querySelector('#email').value;
    const password = form.querySelector('#password').value;
    
    if (state.login(email, password)) {
      showToast('Welcome back to MapCom!', 'success');
      window.location.hash = '/';
    } else {
      showToast('Invalid credentials. Check email/password.', 'error');
      const card = container.querySelector('.login-card');
      card.style.transform = 'translateX(10px)';
      setTimeout(() => card.style.transform = 'translateX(-10px)', 100);
      setTimeout(() => card.style.transform = 'translateX(10px)', 200);
      setTimeout(() => card.style.transform = 'translateX(0)', 300);
    }
  });

  return container;
}
