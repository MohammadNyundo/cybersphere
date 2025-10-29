class FeaturesGrid extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                }
                
                .features-grid {
                    display: flex;
                    flex-wrap: nowrap;
                    gap: 1rem;
                    max-width: 1200px;
                    margin: 0 auto;
                    overflow: hidden;
                    padding: 0;
                }
                
                .feature-card {
                    background: rgba(255, 255, 255, 0.05);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(59, 175, 218, 0.3);
                    border-radius: 15px;
                    padding: 1.5rem;
                    text-align: center;
                    transition: all 0.3s ease;
                    flex: 1;
                    min-width: 0;
                    opacity: 0;
                    transform: translateX(50px);
                    animation: slideInUp 0.8s ease forwards;
                }
                
                .feature-card:nth-child(1) { animation-delay: 0.1s; }
                .feature-card:nth-child(2) { animation-delay: 0.2s; }
                .feature-card:nth-child(3) { animation-delay: 0.3s; }
                .feature-card:nth-child(4) { animation-delay: 0.4s; }
                
                .feature-card:hover {
                    transform: translateY(-5px);
                    border-color: #3BAFDA;
                    box-shadow: 0 10px 30px rgba(59, 175, 218, 0.2);
                }
                
                .feature-icon {
                    font-size: 2rem;
                    color: #3BAFDA;
                    margin-bottom: 0.75rem;
                }
                
                .feature-title {
                    font-size: 1.1rem;
                    font-weight: 600;
                    margin-bottom: 0.75rem;
                    color: white;
                }
                
                .feature-description {
                    color: #cbd5e1;
                    line-height: 1.5;
                    font-size: 0.9rem;
                }
                
                @keyframes slideInUp {
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }
                
                /* Respect reduced motion */
                @media (prefers-reduced-motion: reduce) {
                    .feature-card {
                        animation: none;
                        opacity: 1;
                        transform: translateX(0);
                    }
                }
                
                @media (max-width: 768px) {
                    .features-grid {
                        gap: 0.5rem;
                    }
                    
                    .feature-card {
                        padding: 1rem;
                        flex: 1;
                    }
                    
                    .feature-icon {
                        font-size: 1.75rem;
                    }
                    
                    .feature-title {
                        font-size: 1rem;
                    }
                    
                    .feature-description {
                        font-size: 0.85rem;
                    }
                }
            </style>
            
            <div class="features-grid" role="list" aria-label="Why Choose CyberSphere Features">
                <article class="feature-card" role="listitem">
                    <div class="feature-icon">
                        <i data-feather="clock" aria-hidden="true"></i>
                    </div>
                    <h3 class="feature-title">24/7 Availability in Kiambu</h3>
                    <p class="feature-description">Always open and ready to serve your digital needs whenever you require our reliable services in Kiambu.</p>
                </article>
                
                <article class="feature-card" role="listitem">
                    <div class="feature-icon">
                        <i data-feather="zap" aria-hidden="true"></i>
                    </div>
                    <h3 class="feature-title">Fast Turnaround Times</h3>
                    <p class="feature-description">Efficiency meets precision with quick service delivery for typing, printing, and web development without compromising quality.</p>
                </article>
                
                <article class="feature-card" role="listitem">
                    <div class="feature-icon">
                        <i data-feather="users" aria-hidden="true"></i>
                    </div>
                    <h3 class="feature-title">Trusted Local Experts</h3>
                    <p class="feature-description">Your reliable tech partner in Kiambu with years of experience in digital solutions and customer satisfaction.</p>
                </article>
                
                <article class="feature-card" role="listitem">
                    <div class="feature-icon">
                        <i data-feather="layout" aria-hidden="true"></i>
                    </div>
                    <h3 class="feature-title">Modern Digital Designs</h3>
                    <p class="feature-description">Clean visuals and future-ready solutions for web design and graphic services that keep you ahead in the digital space.</p>
                </article>
            </div>
        `;
        
        // Initialize feather icons
        if (typeof feather !== 'undefined') {
            setTimeout(() => feather.replace(), 100);
        }
    }
}

customElements.define('features-grid', FeaturesGrid);