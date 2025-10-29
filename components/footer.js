class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    background: rgba(0, 27, 51, 0.95);
                    backdrop-filter: blur(10px);
                    border-top: 1px solid rgba(59, 175, 218, 0.3);
                }
                
                .footer-container {
                    max-width: 1400px;
                    margin: 0 auto;
                    padding: 4rem 2rem 2.5rem;
                }
                
                .footer-content {
                    display: grid;
                    grid-template-columns: 3fr 1fr 1fr;
                    gap: 4rem;
                    margin-bottom: 3rem;
                    align-items: start;
                }
                
                .footer-brand {
                    display: flex;
                    flex-direction: column;
                }
                
                .footer-brand .logo {
                    font-size: 1.8rem;
                    font-weight: 800;
                    color: white;
                    display: inline-flex;
                    align-items: center;
                    gap: 0.75rem;
                    margin-bottom: 1.5rem;
                    text-align: left;
                }
                
                .footer-brand .logo span {
                    color: #3BAFDA;
                }
                
                .footer-description {
                    color: #cbd5e1;
                    line-height: 1.7;
                    margin-bottom: 1.5rem;
                    max-width: 450px;
                    text-align: left;
                    font-size: 1rem;
                }
                
                .footer-quote {
                    color: #3BAFDA;
                    font-style: italic;
                    font-weight: 500;
                    font-size: 0.95rem;
                    margin: 0;
                    text-align: left;
                }
                
                .footer-links,
                .footer-services {
                    display: flex;
                    flex-direction: column;
                }
                
                .footer-links h3,
                .footer-services h3 {
                    color: white;
                    font-weight: 700;
                    margin-bottom: 1.5rem;
                    font-size: 1.2rem;
                    text-align: left;
                }
                
                .footer-links ul,
                .footer-services ul {
                    list-style: none;
                    padding: 0;
                    margin: 0;
                    display: flex;
                    flex-direction: column;
                    gap: 0.75rem;
                }
                
                .footer-links li,
                .footer-services li {
                    margin: 0;
                }
                
                .footer-links a,
                .footer-services a {
                    color: #cbd5e1;
                    text-decoration: none;
                    transition: color 0.3s ease;
                    font-size: 0.95rem;
                    line-height: 1.5;
                }
                
                .footer-links a:hover,
                .footer-services a:hover {
                    color: #3BAFDA;
                }
                
                .footer-bottom {
                    border-top: 1px solid rgba(255, 255, 255, 0.1);
                    padding-top: 2.5rem;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 1.5rem;
                    text-align: center;
                }
                
                .copyright {
                    color: #94a3b8;
                    font-size: 0.95rem;
                    text-align: center;
                    margin: 0;
                }
                
                .social-links {
                    display: flex;
                    gap: 1rem;
                }
                
                .social-link {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 44px;
                    height: 44px;
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 12px;
                    color: #cbd5e1;
                    text-decoration: none;
                    transition: all 0.3s ease;
                    border: 1px solid rgba(59, 175, 218, 0.1);
                }
                
                .social-link:hover {
                    background: #3BAFDA;
                    color: white;
                    transform: translateY(-3px);
                    box-shadow: 0 8px 25px rgba(59, 175, 218, 0.3);
                }
                
                .social-icon {
                    width: 20px;
                    height: 20px;
                }
                
                @media (max-width: 1024px) {
                    .footer-content {
                        grid-template-columns: 2fr 1fr 1fr;
                        gap: 3rem;
                    }
                    
                    .footer-container {
                        padding: 3rem 1.5rem 2rem;
                    }
                }
                
                @media (max-width: 768px) {
                    .footer-content {
                        grid-template-columns: 1fr;
                        gap: 2.5rem;
                        text-align: left;
                    }
                    
                    .footer-brand .logo {
                        justify-content: flex-start;
                    }
                    
                    .footer-links h3,
                    .footer-services h3 {
                        text-align: left;
                    }
                    
                    .footer-container {
                        padding: 2.5rem 1rem 1.5rem;
                    }
                }
                
                @media (max-width: 480px) {
                    .footer-brand .logo {
                        font-size: 1.5rem;
                    }
                    
                    .social-link {
                        width: 40px;
                        height: 40px;
                    }
                    
                    .social-icon {
                        width: 18px;
                        height: 18px;
                    }
                }
            </style>
            
            <div class="footer-container">
                <div class="footer-content">
                    <div class="footer-brand">
                        <div class="logo">
                            <i data-feather="cpu"></i>
                            <span>CyberSphere</span>
                        </div>
                        <p class="footer-description">
                            Your trusted digital partner in Kiambu, providing comprehensive tech solutions from basic office services to advanced digital design.
                        </p>
                        <p class="footer-quote">
                            "From typing to web development, we've got you covered."
                        </p>
                    </div>
                    
                    <div class="footer-links">
                        <h3>Quick Links</h3>
                        <ul>
                            <li><a href="#">Home</a></li>
                            <li><a href="#services">Services</a></li>
                            <li><a href="#about">About</a></li>
                            <li><a href="#contact">Contact</a></li>
                        </ul>
                    </div>
                    
                    <div class="footer-services">
                        <h3>Our Services</h3>
                        <ul>
                            <li><a href="#services">Office Services</a></li>
                            <li><a href="#services">Graphic Design</a></li>
                            <li><a href="#services">Internet Services</a></li>
                            <li><a href="#services">Digital Solutions</a></li>
                        </ul>
                    </div>
                </div>
                
                <div class="footer-bottom">
                    <div class="social-links">
                        <a href="https://wa.me/254713664438" class="social-link" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">
                            <svg class="social-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
                            </svg>
                        </a>
                        <a href="mailto:cyberspherecafe25@gmail.com" class="social-link" aria-label="Email">
                            <svg class="social-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                            </svg>
                        </a>
                        <a href="https://x.com/CyberSphereCafe" class="social-link" aria-label="X" target="_blank" rel="noopener noreferrer">
                            <svg class="social-icon" fill="currentColor" viewBox="0 0 16 16">
                                <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z"/>
                            </svg>
                        </a>
                        <a href="https://www.facebook.com/share/17TmFRi31o/" class="social-link" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                            <svg class="social-icon" fill="currentColor" viewBox="0 0 16 16">
                                <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951"/>
                            </svg>
                        </a>
                        <a href="https://www.tiktok.com/@cyberspherecafe" class="social-link" aria-label="TikTok" target="_blank" rel="noopener noreferrer">
                            <svg class="social-icon" fill="currentColor" viewBox="0 0 16 16">
                                <path d="M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.389 13.797 4 15 4v2c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3z"/>
                            </svg>
                        </a>
                    </div>
                    <div class="copyright">
                        &copy; 2025 CyberSphere Systems Ltd. All rights reserved.
                    </div>
                </div>
            </div>
        `;
        
        this.initializeFeatherIcons();
    }
    
    initializeFeatherIcons() {
        if (typeof feather !== 'undefined') {
            setTimeout(() => feather.replace(), 100);
        }
    }
}

customElements.define('custom-footer', CustomFooter);