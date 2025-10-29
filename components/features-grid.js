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
                    hyphens: none !important;
                    -webkit-hyphens: none !important;
                    -ms-hyphens: none !important;
                    overflow-wrap: anywhere; /* Allow breaks at any point if needed, but prefer normal */
                    word-break: normal;
                    word-wrap: break-word;
                    white-space: normal;
                    text-justify: inter-word;
                    overflow: visible;
                }
                
                /* Force no-break on specific long words */
                .feature-card::first-letter,
                .feature-description strong {
                    word-break: keep-all;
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
                    hyphens: none !important;
                    word-break: keep-all;
                    letter-spacing: 0.025em; /* Slight spacing to ease flow */
                }
                
                .feature-description {
                    color: #cbd5e1;
                    line-height: 1.6;
                    font-size: 0.9rem;
                    hyphens: none !important;
                    word-break: keep-all;
                    letter-spacing: 0.02em;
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
                        flex-wrap: wrap;
                        gap: 0.75rem; /* Reduced gap for more space */
                        justify-content: center;
                        padding-bottom: 4rem; /* Buffer for WhatsApp overlap */
                    }
                    
                    .feature-card {
                        flex: 1 1 100%; /* Strict full-width */
                        padding: 1.25rem;
                        min-width: auto;
                        margin-bottom: 0.75rem;
                        max-width: 100%;
                        box-sizing: border-box; /* Include padding in width calc */
                    }
                    
                    .feature-icon {
                        font-size: 1.6rem;
                        margin-bottom: 0.5rem;
                    }
                    
                    .feature-title {
                        font-size: 0.95rem;
                        line-height: 1.3;
                        margin-bottom: 0.5rem;
                        letter-spacing: 0.03em;
                    }
                    
                    .feature-description {
                        font-size: 0.8rem;
                        line-height: 1.55;
                        padding: 0 0.25rem;
                        letter-spacing: 0.025em;
                    }
                }
                
                @media (max-width: 480px) {
                    .features-grid {
                        flex-direction: column;
                        align-items: stretch; /* Full stretch for consistent width */
                        gap: 1rem;
                        padding: 0 0.25rem 5rem 0.25rem; /* Extra bottom buffer for WhatsApp */
                    }
                    
                    .feature-card {
                        width: 100%;
                        max-width: none;
                        padding: 1rem;
                        margin: 0;
                    }
                    
                    .feature-icon {
                        font-size: 1.4rem;
                        margin-bottom: 0.5rem;
                    }
                    
                    .feature-title {
                        font-size: 0.9rem;
                        line-height: 1.25;
                        margin-bottom: 0.4rem;
                        letter-spacing: 0.04em;
                    }
                    
                    .feature-description {
                        font-size: 0.775rem;
                        line-height: 1.5;
                        padding: 0;
                        letter-spacing: 0.03em;
                    }
                }
                
                /* Ultra-narrow (≤360px) */
                @media (max-width: 360px) {
                    .features-grid {
                        gap: 0.75rem;
                        padding-bottom: 6rem; /* Max buffer for short viewports */
                    }
                    
                    .feature-card {
                        padding: 0.875rem;
                    }
                    
                    .feature-description {
                        font-size: 0.75rem;
                        line-height: 1.45;
                    }
                }
            </style>
            
            <div class="features-grid" role="list" aria-label="Why Choose CyberSphere Features">
                <article class="feature-card" role="listitem">
                    <div class="feature-icon">
                        <i data-feather="clock" aria-hidden="true"></i>
                    </div>
                    <h3 class="feature-title">24/7 Availability in Kiambu</h3>
                    <p class="feature-description">Always open, ready to serve your digital needs with reliable services in Kiambu.</p>
                </article>
                
                <article class="feature-card" role="listitem">
                    <div class="feature-icon">
                        <i data-feather="zap" aria-hidden="true"></i>
                    </div>
                    <h3 class="feature-title">Fast Turnaround Times</h3>
                    <p class="feature-description">Quick service for typing, printing, and web development with no quality compromise.</p>
                </article>
                
                <article class="feature-card" role="listitem">
                    <div class="feature-icon">
                        <i data-feather="users" aria-hidden="true"></i>
                    </div>
                    <h3 class="feature-title">Trusted Local Experts</h3>
                    <p class="feature-description">Your reliable tech partner in Kiambu, with experience in digital solutions and satisfaction.</p>
                </article>
                
                <article class="feature-card" role="listitem">
                    <div class="feature-icon">
                        <i data-feather="layout" aria-hidden="true"></i>
                    </div>
                    <h3 class="feature-title">Modern Digital Designs</h3>
                    <p class="feature-description">Clean visuals and future-ready solutions for web and graphic services to keep you ahead.</p>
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