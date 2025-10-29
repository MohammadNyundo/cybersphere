class CustomNavbar extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.isMobileMenuOpen = false;
        this.originalParent = null;
        this.originalNextSibling = null;
        
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    z-index: 1000;
                    background: rgba(0, 43, 91, 0.95);
                    backdrop-filter: blur(10px);
                    box-shadow: 0 2px 20px rgba(0, 0, 0, 0.2);
                }
                
                .nav-container {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 1rem 2rem;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                
                .logo {
                    font-size: 1.5rem;
                    font-weight: 700;
                    color: white;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    text-decoration: none;
                    z-index: 1001;
                }
                
                .logo img {
                    width: 32px;
                    height: 32px;
                    border-radius: 4px;
                }
                
                .logo span {
                    color: #3BAFDA;
                }
                
                .nav-links {
                    display: flex;
                    gap: 2rem;
                    align-items: center;
                }
                
                .nav-link {
                    color: white;
                    text-decoration: none;
                    font-weight: 500;
                    position: relative;
                    transition: all 0.3s ease;
                    padding: 0.5rem 0;
                }
                
                .nav-link:hover {
                    color: #3BAFDA;
                }
                
                .nav-link::after {
                    content: '';
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    width: 0;
                    height: 2px;
                    background: #3BAFDA;
                    transition: width 0.3s ease;
                }
                
                .nav-link:hover::after {
                    width: 100%;
                }
                
                .mobile-menu-btn {
                    display: none;
                    background: none;
                    border: none;
                    color: white;
                    cursor: pointer;
                    z-index: 1001;
                    padding: 0.5rem;
                    position: relative;
                    transition: all 0.3s ease;
                }
                
                .mobile-menu-btn:hover {
                    background: rgba(59, 175, 218, 0.1);
                    border-radius: 4px;
                }
                
                .mobile-menu-btn.open {
                    background: rgba(59, 175, 218, 0.2);
                }
                
                .hamburger-icon {
                    width: 24px;
                    height: 24px;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-around;
                    transition: all 0.3s ease;
                }
                
                .hamburger-line {
                    width: 100%;
                    height: 3px;
                    background: white;
                    border-radius: 2px;
                    transition: all 0.3s ease;
                    transform-origin: center;
                }
                
                .mobile-menu-btn.open .hamburger-line:nth-child(1) {
                    transform: rotate(45deg) translate(5px, 5px);
                }
                
                .mobile-menu-btn.open .hamburger-line:nth-child(2) {
                    opacity: 0;
                    transform: scale(0);
                }
                
                .mobile-menu-btn.open .hamburger-line:nth-child(3) {
                    transform: rotate(-45deg) translate(7px, -6px);
                }
                
                .mobile-menu-overlay {
                    display: none;
                }
                
                @media (max-width: 768px) {
                    .nav-links {
                        display: none !important;
                    }
                    
                    .mobile-menu-btn {
                        display: block !important;
                    }
                    
                    .nav-container {
                        padding: 1rem !important;
                    }
                    
                    .logo {
                        font-size: 1.25rem !important;
                    }
                    
                    .logo img {
                        width: 28px;
                        height: 28px;
                    }
                }
                
                @media (max-width: 480px) {
                    .nav-container {
                        padding: 0.875rem 1rem !important;
                    }
                    
                    .logo {
                        font-size: 1.1rem !important;
                    }
                    
                    .logo img {
                        width: 24px;
                        height: 24px;
                    }
                }
                
                @media (min-width: 769px) {
                    .nav-links {
                        display: flex !important;
                    }
                    
                    .mobile-menu-btn {
                        display: none !important;
                    }
                }
            </style>
            
            <div class="nav-container">
                <a href="#" class="logo">
                    <img src="images/ken.png" alt="CyberSphere Logo">
                    <span>CyberSphere</span>
                </a>
                
                <div class="nav-links">
                    <a href="#" class="nav-link">Home</a>
                    <a href="#services" class="nav-link">Services</a>
                    <a href="#about" class="nav-link">About</a>
                    <a href="#contact" class="nav-link">Contact</a>
                </div>
                
                <button class="mobile-menu-btn" id="mobileMenuBtn">
                    <div class="hamburger-icon">
                        <div class="hamburger-line"></div>
                        <div class="hamburger-line"></div>
                        <div class="hamburger-line"></div>
                    </div>
                </button>
            </div>
            
            <div class="mobile-menu-overlay" id="mobileMenuOverlay">
                <div class="mobile-nav-links">
                    <a href="#" class="mobile-nav-link" data-close-menu>Home</a>
                    <a href="#services" class="mobile-nav-link" data-close-menu>Services</a>
                    <a href="#about" class="mobile-nav-link" data-close-menu>About</a>
                    <a href="#contact" class="mobile-nav-link" data-close-menu>Contact</a>
                </div>
            </div>
        `;
        
        this.initializeMobileMenu();
    }
    
    initializeMobileMenu() {
        const mobileMenuBtn = this.shadowRoot.getElementById('mobileMenuBtn');
        const mobileMenuOverlay = this.shadowRoot.getElementById('mobileMenuOverlay');
        const closeMenuLinks = this.shadowRoot.querySelectorAll('[data-close-menu]');
        
        if (!mobileMenuBtn || !mobileMenuOverlay) {
            console.error('Navbar elements not found');
            return;
        }
        
        console.log('Navbar listeners attached');
        
        this.originalParent = mobileMenuOverlay.parentNode;
        this.originalNextSibling = mobileMenuOverlay.nextSibling;
        
        const toggleMenu = (e) => {
            if (e) e.stopPropagation();
            console.log('Hamburger clicked');
            
            if (this.isMobileMenuOpen) {
                console.log('Closing menu');
                this.isMobileMenuOpen = false;
                document.body.style.overflow = '';
                document.body.classList.remove('menu-open');
                
                mobileMenuOverlay.classList.remove('active');
                mobileMenuBtn.classList.remove('open');
                
                setTimeout(() => {
                    if (this.originalParent && mobileMenuOverlay.parentNode !== this.originalParent) {
                        this.originalParent.insertBefore(mobileMenuOverlay, this.originalNextSibling);
                    }
                    mobileMenuOverlay.style.display = 'none';
                }, 300);
            } else {
                console.log('Opening menu');
                requestAnimationFrame(() => {
                    document.body.appendChild(mobileMenuOverlay);
                    mobileMenuOverlay.style.display = 'flex';
                    mobileMenuOverlay.classList.add('active');
                    mobileMenuBtn.classList.add('open');
                    this.isMobileMenuOpen = true;
                    document.body.style.overflow = 'hidden';
                    document.body.classList.add('menu-open');
                });
            }
        };
        
        mobileMenuBtn.addEventListener('click', toggleMenu);
        
        closeMenuLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                if (this.isMobileMenuOpen) {
                    toggleMenu(null);
                }
                // Allow navigation after close
                setTimeout(() => {
                    window.location.href = link.href;
                }, 300);
            });
        });
        
        document.addEventListener('click', (e) => {
            if (this.isMobileMenuOpen && 
                !mobileMenuBtn.contains(e.target) && 
                !mobileMenuOverlay.contains(e.target)) {
                toggleMenu(null);
            }
        });
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isMobileMenuOpen) {
                toggleMenu(null);
            }
        });
    }
    
    disconnectedCallback() {
        document.body.style.overflow = '';
        document.body.classList.remove('menu-open');
    }
}

customElements.define('custom-navbar', CustomNavbar);