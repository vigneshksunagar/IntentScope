class Footer extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <style>
        .footer {
          border-top: 1px solid var(--border-color);
          padding: var(--spacing-lg) 0 var(--spacing-md);
          margin-top: auto;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: var(--spacing-md);
          margin-bottom: var(--spacing-lg);
        }
        .footer-brand h3 {
          font-size: 1.25rem;
          margin-bottom: var(--spacing-xs);
        }
        .footer-brand p {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }
        .footer-heading {
          font-size: 0.875rem;
          color: var(--text-primary);
          margin-bottom: var(--spacing-sm);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .footer-links {
          list-style: none;
        }
        .footer-links li {
          margin-bottom: var(--spacing-xs);
        }
        .footer-links a {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }
        .footer-links a:hover {
          color: var(--text-primary);
        }
        .footer-bottom {
          border-top: 1px solid var(--border-color);
          padding-top: var(--spacing-md);
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.875rem;
          color: var(--text-secondary);
        }
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr;
          }
          .footer-bottom {
            flex-direction: column;
            gap: var(--spacing-sm);
            text-align: center;
          }
        }
      </style>
      <footer class="footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <h3>IntentScope</h3>
              <p>AI-powered behavioral intelligence for high-stakes interviews.</p>
            </div>
            <div>
              <div class="footer-heading">Platform</div>
              <ul class="footer-links">
                <li><a href="/analysis">Analysis</a></li>
                <li><a href="/features">Features</a></li>
                <li><a href="/methodology">Methodology</a></li>
              </ul>
            </div>
            <div>
              <div class="footer-heading">Company</div>
              <ul class="footer-links">
                <li><a href="/about">About Us</a></li>
                <li><a href="/contact">Contact</a></li>
                <li><a href="#">Careers</a></li>
              </ul>
            </div>
            <div>
              <div class="footer-heading">Legal</div>
              <ul class="footer-links">
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <div>&copy; ${new Date().getFullYear()} IntentScope. All rights reserved.</div>
            <div>Designed for professionals.</div>
          </div>
        </div>
      </footer>
    `;
  }
}

customElements.define('custom-footer', Footer);
