class Navbar extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <style>
        .navbar {
          position: sticky;
          top: 0;
          z-index: 100;
          background-color: rgba(13, 13, 13, 0.8);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border-color);
          padding: var(--spacing-sm) 0;
        }
        .nav-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .nav-logo {
          font-weight: 700;
          font-size: 1.25rem;
          color: var(--text-primary);
          letter-spacing: -0.02em;
        }
        .nav-logo span {
          color: var(--accent-color);
        }
        .nav-links {
          display: flex;
          gap: var(--spacing-md);
          align-items: center;
        }
        .nav-link {
          font-size: 0.875rem;
          color: var(--text-secondary);
          font-weight: 500;
        }
        .nav-link:hover, .nav-link.active {
          color: var(--text-primary);
        }
        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
        }
        @media (max-width: 768px) {
          .nav-links {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background-color: var(--surface-color);
            flex-direction: column;
            padding: var(--spacing-md) 0;
            border-bottom: 1px solid var(--border-color);
          }
          .nav-links.show {
            display: flex;
          }
          .mobile-menu-btn {
            display: block;
          }
        }
      </style>
      <nav class="navbar">
        <div class="container nav-container">
          <a href="/" class="nav-logo">Intent<span>Scope</span></a>
          <div class="nav-links" id="navLinks">
            <a href="/analysis" class="nav-link">Analysis</a>
            <a href="/features" class="nav-link">Features</a>
            <a href="/methodology" class="nav-link">Methodology</a>
            <a href="/about" class="nav-link">About</a>
            <a href="/contact" class="nav-link">Contact</a>
            <a href="/analysis" class="btn btn-primary" style="padding: 0.5rem 1rem; font-size: 0.875rem;">Get Started</a>
          </div>
          <button class="mobile-menu-btn" id="mobileMenuBtn">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>
      </nav>
    `;

    // Active state highlighting
    const currentPath = window.location.pathname;
    const links = this.querySelectorAll('.nav-link');
    links.forEach(link => {
      if (link.getAttribute('href') === currentPath) {
        link.classList.add('active');
      }
    });

    // Mobile menu toggle
    const mobileBtn = this.querySelector('#mobileMenuBtn');
    const navLinks = this.querySelector('#navLinks');
    mobileBtn.addEventListener('click', () => {
      navLinks.classList.toggle('show');
    });
  }
}

customElements.define('custom-navbar', Navbar);
