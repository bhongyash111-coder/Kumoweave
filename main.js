/* ============================================================
   KUMOWEAVE ORGANICS — LOGIC & INTERACTION
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initReveal();
  initCart();
  initModals();
  initAnchorScroll();
});

/* --- Navigation --- */
function initNav() {
  const nav = document.querySelector('.nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });
}

/* --- Scroll Reveal --- */
function initReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  reveals.forEach(el => revealObserver.observe(el));
}

/* --- Cart Logic --- */
function initCart() {
  let cart = JSON.parse(localStorage.getItem('kumoweave_cart')) || [];
  updateCartUI(cart);

  window.addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      existing.qty++;
    } else {
      cart.push({ ...product, qty: 1 });
    }
    saveCart(cart);
    showToast(`Added ${product.name} to cart!`);
  };
}

function saveCart(cart) {
  localStorage.setItem('kumoweave_cart', JSON.stringify(cart));
  updateCartUI(cart);
}

function updateCartUI(cart) {
  const count = document.getElementById('cart-count');
  if (count) {
    const total = cart.reduce((acc, item) => acc + item.qty, 0);
    count.textContent = total;
    count.style.display = total > 0 ? 'flex' : 'none';
  }
}

function showToast(msg) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  toast.style.cssText = `
    position: fixed; bottom: 30px; left: 50%; transform: translateX(-50%);
    background: var(--brand-primary); color: white; padding: 12px 30px;
    border-radius: 40px; font-size: 0.9rem; z-index: 3000; box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    opacity: 0; animation: fadeSlideIn 0.4s forwards;
  `;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'fadeSlideOut 0.4s forwards';
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

// Injected styles for toast
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeSlideIn { from { opacity: 0; transform: translate(-50%, 20px); } to { opacity: 1; transform: translate(-50%, 0); } }
  @keyframes fadeSlideOut { from { opacity: 1; transform: translate(-50%, 0); } to { opacity: 0; transform: translate(-50%, -20px); } }
`;
document.head.append(style);

/* --- Modals (Coming Soon) --- */
function initModals() {
  const modalOverlay = document.createElement('div');
  modalOverlay.className = 'modal-overlay';
  modalOverlay.innerHTML = `
    <div class="coming-soon-modal">
      <button class="modal-close">✕</button>
      <div class="label-small">Status</div>
      <h2 style="font-size: 3rem; margin: 10px 0 24px;">Launching <br>Soon</h2>
      <p style="opacity: 0.8; font-size: 1.1rem;">Stay tuned — our website and products are on their way!</p>
      <div style="margin-top: 40px; font-size: 0.75rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--brand-secondary);">KUMOWEAVE ORGANICS</div>
    </div>
  `;
  document.body.appendChild(modalOverlay);

  const closeBtn = modalOverlay.querySelector('.modal-close');
  closeBtn.onclick = () => modalOverlay.classList.remove('active');
  modalOverlay.onclick = (e) => { if (e.target === modalOverlay) modalOverlay.classList.remove('active'); };

  // Trigger for placeholder links
  document.body.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (link && link.getAttribute('href') === '#coming-soon') {
      e.preventDefault();
      modalOverlay.classList.add('active');
    }
  });

  // Export globally
  window.openComingSoon = () => modalOverlay.classList.add('active');
}

/* --- Anchor Smoothing --- */
function initAnchorScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    if (anchor.getAttribute('href') === '#coming-soon') return;
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    });
  });
}
