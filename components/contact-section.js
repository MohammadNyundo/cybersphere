class ContactSection extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                }
                
                .contact-container {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 3rem;
                    max-width: 1000px;
                    margin: 0 auto;
                }
                
                .contact-info {
                    display: flex;
                    flex-direction: column;
                    gap: 2rem;
                }
                
                .contact-item {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    padding: 1.5rem;
                    background: rgba(255, 255, 255, 0.05);
                    border-radius: 15px;
                    border: 1px solid rgba(59, 175, 218, 0.2);
                    transition: all 0.3s ease;
                }
                
                .contact-item:hover {
                    border-color: #3BAFDA;
                    transform: translateX(5px);
                }
                
                .contact-icon {
                    width: 50px;
                    height: 50px;
                    background: rgba(59, 175, 218, 0.2);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                }
                
                .contact-icon-svg {
                    width: 24px;
                    height: 24px;
                    stroke-width: 2;
                    color: #3BAFDA;
                }
                
                .contact-details h3 {
                    font-weight: 600;
                    margin-bottom: 0.25rem;
                    color: white;
                }
                
                .contact-details p {
                    color: #cbd5e1;
                    margin: 0;
                }
                
                .contact-form {
                    background: rgba(255, 255, 255, 0.05);
                    padding: 2rem;
                    border-radius: 15px;
                    border: 1px solid rgba(59, 175, 218, 0.2);
                }
                
                .form-group {
                    margin-bottom: 1.5rem;
                }
                
                .form-label {
                    display: block;
                    margin-bottom: 0.5rem;
                    color: white;
                    font-weight: 500;
                }
                
                .form-input,
                .form-textarea,
                .form-select {
                    width: 100%;
                    padding: 0.75rem 1rem;
                    background: rgba(255, 255, 255, 0.1);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    border-radius: 10px;
                    color: white;
                    font-family: inherit;
                    transition: all 0.3s ease;
                    appearance: none;
                    box-sizing: border-box;
                }
                
                .form-input:focus,
                .form-textarea:focus,
                .form-select:focus {
                    outline: none;
                    border-color: #3BAFDA;
                    background: rgba(59, 175, 218, 0.1);
                }
                
                .form-textarea {
                    resize: vertical;
                    min-height: 120px;
                }
                
                .submit-btn {
                    width: 100%;
                    padding: 1rem;
                    background: #3BAFDA;
                    color: white;
                    border: none;
                    border-radius: 10px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    font-family: inherit;
                }
                
                .submit-btn:hover {
                    background: #2a9cc4;
                    transform: translateY(-2px);
                }
                
                .map-container {
                    margin-top: 3rem;
                    border-radius: 15px;
                    overflow: hidden;
                    border: 1px solid rgba(59, 175, 218, 0.3);
                    position: relative;
                }
                
                .map-image {
                    width: 100%;
                    height: 400px;
                    object-fit: cover;
                    display: block;
                }
                
                .map-link {
                    display: block;
                    text-align: center;
                    padding: 1rem;
                    background: rgba(59, 175, 218, 0.1);
                    color: #3BAFDA;
                    text-decoration: none;
                    font-weight: 500;
                    transition: all 0.3s ease;
                    border-top: 1px solid rgba(59, 175, 218, 0.2);
                }
                
                .map-link:hover {
                    background: rgba(59, 175, 218, 0.2);
                    color: white;
                    transform: translateY(-1px);
                }
                
                .availability {
                    text-align: center;
                    margin-top: 2rem;
                    padding: 1rem;
                    background: rgba(59, 175, 218, 0.1);
                    border-radius: 10px;
                    border: 1px solid rgba(59, 175, 218, 0.3);
                }
                
                @media (max-width: 768px) {
                    .contact-container {
                        grid-template-columns: 1fr !important;
                        gap: 1.5rem !important;
                        padding: 0 0.5rem !important;
                    }
                    
                    .contact-form {
                        order: -1 !important; /* Form first */
                        padding: 1.5rem !important;
                        margin-bottom: 1rem !important;
                    }
                    
                    .contact-item {
                        padding: 1.25rem !important;
                        gap: 1rem !important;
                        min-height: 80px !important;
                    }
                    
                    .form-group {
                        margin-bottom: 1.25rem !important;
                    }
                    
                    .form-input,
                    .form-textarea,
                    .form-select {
                        padding: 1rem !important;
                        font-size: 16px !important; /* No zoom */
                        min-height: 48px !important; /* Touch target */
                    }
                    
                    .form-textarea {
                        min-height: 100px !important;
                    }
                    
                    .submit-btn {
                        padding: 1.25rem !important;
                        font-size: 1.1rem !important;
                    }
                    
                    .contact-details h3 {
                        font-size: 1.1rem !important;
                    }
                    
                    .contact-details p {
                        font-size: 0.95rem !important;
                    }
                    
                    .map-container {
                        height: auto !important;
                    }
                    
                    .map-image {
                        height: 300px !important;
                    }
                }
                
                @media (max-width: 480px) {
                    .contact-container {
                        gap: 1rem !important;
                        padding: 0 !important;
                    }
                    
                    .contact-form {
                        padding: 1rem !important;
                        margin: 0 0.5rem !important;
                    }
                    
                    .contact-item {
                        padding: 1rem !important;
                        flex-direction: column;
                        text-align: center !important;
                        gap: 0.5rem !important;
                    }
                    
                    .contact-icon {
                        width: 40px !important;
                        height: 40px !important;
                    }
                    
                    .map-image {
                        height: 250px !important;
                    }
                }
            </style>
            
            <div class="contact-container">
                <div class="contact-form">
                    <form id="contactForm">
                        <div class="form-group">
                            <label class="form-label" for="name">Full Name</label>
                            <input type="text" id="name" class="form-input" placeholder="Enter your full name" required>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label" for="email">Email Address</label>
                            <input type="email" id="email" class="form-input" placeholder="Enter your email" required>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label" for="service">Service Needed</label>
                            <select id="service" class="form-input form-select" required>
                                <option value="">Select a service</option>
                                <option value="office">Office Services</option>
                                <option value="design">Graphic Design</option>
                                <option value="internet">Internet Services</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label" for="message">Message</label>
                            <textarea id="message" class="form-textarea" placeholder="Tell us about your project or inquiry..."></textarea>
                        </div>
                        
                        <button type="submit" class="submit-btn">
                            Send Message
                        </button>
                    </form>
                </div>
                
                <div class="contact-info">
                    <div class="contact-item">
                        <div class="contact-icon">
                            <svg class="contact-icon-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                            </svg>
                        </div>
                        <div class="contact-details">
                            <h3>Phone</h3>
                            <p>0713 664 438</p>
                        </div>
                    </div>
                    
                    <div class="contact-item">
                        <div class="contact-icon">
                            <svg class="contact-icon-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                            </svg>
                        </div>
                        <div class="contact-details">
                            <h3>Email</h3>
                            <p>cyberspheresystemsltd@gmail.com</p>
                        </div>
                    </div>
                    
                    <div class="contact-item">
                        <div class="contact-icon">
                            <svg class="contact-icon-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                            </svg>
                        </div>
                        <div class="contact-details">
                            <h3>Location</h3>
                            <p>Kiambu, Kenya</p>
                        </div>
                    </div>
                    
                    <div class="contact-item">
                        <div class="contact-icon">
                            <svg class="contact-icon-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                            </svg>
                        </div>
                        <div class="contact-details">
                            <h3>Business Hours</h3>
                            <p>24/7 - Always Available</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="map-container">
                <img src="images/location.jpeg" alt="CyberSphere Location in Kiambu" class="map-image">
                <a href="https://maps.app.goo.gl/FrViYraJMqTY7QBGA" target="_blank" rel="noopener noreferrer" class="map-link">
                    <i data-feather="map" style="width: 16px; height: 16px; margin-right: 0.5rem; vertical-align: middle;"></i>
                    View on Google Maps
                </a>
            </div>
            
            <div class="availability">
                <p style="margin: 0; color: #3BAFDA; font-weight: 500;">
                    <i data-feather="check-circle" style="width: 16px; height: 16px; margin-right: 0.5rem;"></i>
                    Open 24/7 — We're always here to serve you
                </p>
            </div>
        `;
        
        this.initializeForm();
        this.initializeFeatherIcons();
    }
    
    initializeForm() {
        const form = this.shadowRoot.getElementById('contactForm');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFormSubmit(form);
        });
    }
    
    handleFormSubmit(form) {
        const formData = new FormData(form);
        const data = {
            name: formData.get('name') || this.shadowRoot.getElementById('name').value,
            email: formData.get('email') || this.shadowRoot.getElementById('email').value,
            service: formData.get('service') || this.shadowRoot.getElementById('service').value,
            message: formData.get('message') || this.shadowRoot.getElementById('message').value
        };
        
        console.log('Form submitted:', data);
        alert('Thank you for your message! We will get back to you soon.');
        form.reset();
    }
    
    initializeFeatherIcons() {
        setTimeout(() => {
            if (typeof feather !== 'undefined') {
                feather.replace({ 'container': this.shadowRoot });
            }
        }, 200);
    }
}

customElements.define('contact-section', ContactSection);