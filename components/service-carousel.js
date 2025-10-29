class ServiceCarousel extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    max-width: 1000px;
                    margin: 0 auto;
                }
                
                .carousel-container {
                    position: relative;
                    overflow: hidden;
                    border-radius: 20px;
                    background: rgba(255, 255, 255, 0.05);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(59, 175, 218, 0.2);
                }
                
                .carousel-track {
                    display: flex;
                    transition: transform 0.5s ease-in-out;
                }
                
                .carousel-panel {
                    min-width: 100%;
                    padding: 3rem 2rem;
                    box-sizing: border-box;
                }
                
                .panel-header {
                    text-align: center;
                    margin-bottom: 2rem;
                }
                
                .panel-icon {
                    font-size: 3rem;
                    margin-bottom: 1rem;
                    color: #3BAFDA;
                }
                
                .panel-title {
                    font-size: 1.5rem;
                    font-weight: 600;
                    margin-bottom: 0.5rem;
                }
                
                .services-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 1rem;
                    max-width: 800px;
                    margin: 0 auto;
                }
                
                .service-item {
                    background: rgba(59, 175, 218, 0.1);
                    padding: 1rem;
                    border-radius: 10px;
                    text-align: center;
                    border: 1px solid rgba(59, 175, 218, 0.3);
                    transition: all 0.3s ease;
                }
                
                .service-item:hover {
                    background: rgba(59, 175, 218, 0.2);
                    transform: translateY(-2px);
                }
                
                .carousel-dots {
                    display: flex;
                    justify-content: center;
                    gap: 0.5rem;
                    margin-top: 2rem;
                }
                
                .dot {
                    width: 12px;
                    height: 12px;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.3);
                    cursor: pointer;
                    transition: all 0.3s ease;
                }
                
                .dot.active {
                    background: #3BAFDA;
                    transform: scale(1.2);
                }
                
                .carousel-nav {
                    position: absolute;
                    top: 50%;
                    transform: translateY(-50%);
                    background: rgba(59, 175, 218, 0.8);
                    border: none;
                    color: white;
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    z-index: 10;
                }
                
                .carousel-nav:hover {
                    background: #3BAFDA;
                    transform: translateY(-50%) scale(1.1);
                }
                
                .carousel-nav.prev {
                    left: 1rem;
                }
                
                .carousel-nav.next {
                    right: 1rem;
                }
                
                @media (max-width: 768px) {
                    .services-grid {
                        grid-template-columns: 1fr;
                    }
                    
                    .carousel-panel {
                        padding: 2rem 1rem;
                    }
                    
                    .carousel-nav {
                        width: 35px;
                        height: 35px;
                    }
                    
                    .carousel-nav.prev {
                        left: 0.5rem;
                    }
                    
                    .carousel-nav.next {
                        right: 0.5rem;
                    }
                }
            </style>
            
            <div class="carousel-container" role="region" aria-label="Services Carousel">
                <button class="carousel-nav prev" aria-label="Previous panel">
                    <i data-feather="chevron-left"></i>
                </button>
                
                <div class="carousel-track" role="list" aria-label="Service categories">
                    <!-- Panel 1: Office Services -->
                    <section class="carousel-panel" role="group" aria-labelledby="office-title">
                        <div class="panel-header">
                            <div class="panel-icon">
                                <i data-feather="printer" aria-hidden="true"></i>
                            </div>
                            <h3 id="office-title" class="panel-title">Office Services in Kiambu</h3>
                        </div>
                        <div class="services-grid" role="list">
                            <div class="service-item" role="listitem">Typing Services</div>
                            <div class="service-item" role="listitem">Printing Services</div>
                            <div class="service-item" role="listitem">Photocopying</div>
                            <div class="service-item" role="listitem">Scanning Documents</div>
                            <div class="service-item" role="listitem">Passport Photos</div>
                            <div class="service-item" role="listitem">Binding & Laminating</div>
                            <div class="service-item" role="listitem">CBC Assignments Help</div>
                            <div class="service-item" role="listitem">Printing Papers</div>
                            <div class="service-item" role="listitem">CBC Assignments</div>
                            <div class="service-item" role="listitem">Green Card Applications</div>
                            <div class="service-item" role="listitem">SHA Registration</div>
                            <div class="service-item" role="listitem">KUCCPS Portal Access</div>
                        </div>
                    </section>
                    
                    <!-- Panel 2: Graphic Design -->
                    <section class="carousel-panel" role="group" aria-labelledby="graphic-title">
                        <div class="panel-header">
                            <div class="panel-icon">
                                <i data-feather="layers" aria-hidden="true"></i>
                            </div>
                            <h3 id="graphic-title" class="panel-title">Graphic Design Services in Kiambu</h3>
                        </div>
                        <div class="services-grid" role="list">
                            <div class="service-item" role="listitem">Business Cards Design</div>
                            <div class="service-item" role="listitem">Logo Designs</div>
                            <div class="service-item" role="listitem">Social Media Posters</div>
                            <div class="service-item" role="listitem">Facebook & LinkedIn Covers</div>
                            <div class="service-item" role="listitem">Email Signatures</div>
                            <div class="service-item" role="listitem">Letterhead Designs</div>
                            <div class="service-item" role="listitem">Invoice Designs</div>
                            <div class="service-item" role="listitem">Web Design and Creation</div>
                            <div class="service-item" role="listitem">Flyers & Brochures</div>
                            <div class="service-item" role="listitem">Wedding & Invitation Cards</div>
                        </div>
                    </section>
                    
                    <!-- Panel 3: Internet Services -->
                    <section class="carousel-panel" role="group" aria-labelledby="internet-title">
                        <div class="panel-header">
                            <div class="panel-icon">
                                <i data-feather="globe" aria-hidden="true"></i>
                            </div>
                            <h3 id="internet-title" class="panel-title">Internet & Online Services in Kiambu</h3>
                        </div>
                        <div class="services-grid" role="list">
                            <div class="service-item" role="listitem">Internet Browsing</div>
                            <div class="service-item" role="listitem">NTSA Services</div>
                            <div class="service-item" role="listitem">Traveling Passports</div>
                            <div class="service-item" role="listitem">HELB/HEF Applications</div>
                            <div class="service-item" role="listitem">Good Conduct Certificate</div>
                            <div class="service-item" role="listitem">KRA Filing Returns</div>
                            <div class="service-item" role="listitem">KRA PIN Application</div>
                            <div class="service-item" role="listitem">eCitizen Portal</div>
                        </div>
                    </section>
                </div>
                
                <button class="carousel-nav next" aria-label="Next panel">
                    <i data-feather="chevron-right"></i>
                </button>
                
                <div class="carousel-dots" role="tablist" aria-label="Carousel navigation">
                    <div class="dot active" data-index="0" role="tab" aria-selected="true" tabindex="0"></div>
                    <div class="dot" data-index="1" role="tab" aria-selected="false" tabindex="-1"></div>
                    <div class="dot" data-index="2" role="tab" aria-selected="false" tabindex="-1"></div>
                </div>
            </div>
        `;
        
        this.currentIndex = 0;
        this.track = this.shadowRoot.querySelector('.carousel-track');
        this.dots = this.shadowRoot.querySelectorAll('.dot');
        this.panels = this.shadowRoot.querySelectorAll('.carousel-panel');
        this.prevBtn = this.shadowRoot.querySelector('.carousel-nav.prev');
        this.nextBtn = this.shadowRoot.querySelector('.carousel-nav.next');
        
        this.initializeCarousel();
    }
    
    initializeCarousel() {
        // Add click events to dots with keyboard support
        this.dots.forEach((dot, index) => {
            const handleDotClick = () => {
                this.goToSlide(index);
            };
            dot.addEventListener('click', handleDotClick);
            dot.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleDotClick();
                }
            });
        });
        
        // Navigation buttons with keyboard support
        this.prevBtn.addEventListener('click', () => this.prevService());
        this.nextBtn.addEventListener('click', () => this.nextService());
        
        // Keyboard navigation for the entire carousel
        this.shadowRoot.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.prevService();
            if (e.key === 'ArrowRight') this.nextService();
        });
        
        // Initialize feather icons
        if (typeof feather !== 'undefined') {
            feather.replace();
        }
        
        // Respect reduced motion
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            this.shadowRoot.querySelector('.carousel-track').style.transition = 'none';
        }
    }
    
    nextService() {
        this.currentIndex = (this.currentIndex + 1) % this.panels.length;
        this.goToSlide(this.currentIndex);
    }
    
    prevService() {
        this.currentIndex = (this.currentIndex - 1 + this.panels.length) % this.panels.length;
        this.goToSlide(this.currentIndex);
    }
    
    goToSlide(index) {
        this.currentIndex = index;
        this.track.style.transform = `translateX(-${this.currentIndex * 100}%)`;
        
        // Update dots with ARIA
        this.dots.forEach((dot, i) => {
            const isActive = i === this.currentIndex;
            dot.classList.toggle('active', isActive);
            dot.setAttribute('aria-selected', isActive);
            dot.setAttribute('tabindex', isActive ? '0' : '-1');
        });
        
        // Announce to screen readers
        const activePanel = this.panels[index];
        activePanel.setAttribute('aria-live', 'polite');
        // Reset after brief delay
        setTimeout(() => activePanel.removeAttribute('aria-live'), 1000);
    }
}

customElements.define('service-carousel', ServiceCarousel);