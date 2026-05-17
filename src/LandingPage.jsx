import React, { useState, useEffect } from 'react';

const LandingPage = ({ onBookNow }) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    
    // Inventory Data
    const inventoryData = [
        { name: "Welding Rods (Box)", category: "Consumables", stock: 45, price: 850 },
        { name: "Angle Grinder Blade", category: "Tools", stock: 28, price: 250 },
        { name: "Farm Tractor Oil (L)", category: "Maintenance", stock: 20, price: 400 }
    ];

    const totalAsset = inventoryData.reduce((sum, item) => sum + (item.stock * item.price), 0);
    const lowStockCount = inventoryData.filter(item => item.stock <= 10).length;

    // Services Data
    const services = [
        { icon: "✂️", name: "Hair Cut", description: "Professional styling for all hair types", price: "₱300" },
        { icon: "🎨", name: "Hair Color", description: "Vibrant colors and expert application", price: "₱1,500" },
        { icon: "🧴", name: "Hair Treatment", description: "Restore and rejuvenate your hair", price: "₱500" }
    ];

    const features = [
        { icon: "👨‍🎨", title: "Expert Stylists", description: "Certified professionals with years of experience" },
        { icon: "✨", title: "Premium Products", description: "Only the best products for your hair" },
        { icon: "🏆", title: "5-Star Service", description: "Rated #1 salon in Bulan area" },
        { icon: "💳", title: "Easy Booking", description: "Book online in just a few clicks" }
    ];

    const testimonials = [
        { name: "Maria Santos", rating: 5, text: "Best salon in town! The staff is very professional and friendly. Love my new haircut!" },
        { name: "Juan Dela Cruz", rating: 5, text: "Amazing hair color service. They really know what they're doing. Highly recommended!" },
        { name: "Ana Reyes", rating: 4, text: "Very clean and relaxing ambiance. Will definitely come back for more treatments." }
    ];

    // Scroll animation observer
    useEffect(() => {
        const fadeElements = document.querySelectorAll('.fade-up');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1 });
        
        fadeElements.forEach(el => observer.observe(el));
        
        return () => observer.disconnect();
    }, []);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        setMobileMenuOpen(false);
    };

    const styles = {
        container: {
            fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
            background: 'linear-gradient(135deg, #f8f0ff 0%, #f3e8ff 100%)',
            color: '#4a2c6d',
            overflowX: 'hidden'
        },
        navbar: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1rem 8%',
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 2px 20px rgba(123, 31, 162, 0.1)',
            position: 'fixed',
            width: '100%',
            top: 0,
            zIndex: 1000,
            flexWrap: 'wrap'
        },
        logo: {
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            fontSize: '1.5rem',
            fontWeight: 'bold',
            cursor: 'pointer'
        },
        logoText: {
            background: 'linear-gradient(135deg, #9b59b6, #7e57c2)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent'
        },
        navLinks: {
            display: 'flex',
            gap: '2rem',
            alignItems: 'center'
        },
        navLink: {
            textDecoration: 'none',
            color: '#6b3fa0',
            fontWeight: 500,
            cursor: 'pointer',
            transition: '0.3s'
        },
        btnLogin: {
            background: 'linear-gradient(135deg, #9b59b6, #7e57c2)',
            color: 'white',
            padding: '0.6rem 1.5rem',
            borderRadius: '30px',
            border: 'none',
            cursor: 'pointer',
            fontWeight: 'bold',
            transition: '0.3s'
        },
        menuToggle: {
            display: 'none',
            fontSize: '1.8rem',
            cursor: 'pointer',
            color: '#7e57c2',
            background: 'none',
            border: 'none'
        },
        hero: {
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '6rem 8% 4rem',
            gap: '3rem',
            flexWrap: 'wrap'
        },
        heroContent: {
            flex: 1,
            minWidth: '300px'
        },
        heroTitle: {
            fontSize: '3.5rem',
            background: 'linear-gradient(135deg, #7e57c2, #b87cff)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
            marginBottom: '1rem'
        },
        heroSubtitle: {
            fontSize: '1.2rem',
            color: '#6b3fa0',
            marginBottom: '2rem',
            lineHeight: 1.6
        },
        heroButtons: {
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap'
        },
        btnPrimary: {
            background: 'linear-gradient(135deg, #9b59b6, #7e57c2)',
            color: 'white',
            padding: '1rem 2rem',
            border: 'none',
            borderRadius: '40px',
            fontSize: '1rem',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: '0.3s'
        },
        btnSecondary: {
            background: 'transparent',
            color: '#7e57c2',
            padding: '1rem 2rem',
            border: '2px solid #7e57c2',
            borderRadius: '40px',
            fontSize: '1rem',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: '0.3s'
        },
        heroImage: {
            flex: 1,
            minWidth: '300px',
            textAlign: 'center'
        },
        heroImg: {
            maxWidth: '100%',
            borderRadius: '50px',
            animation: 'float 3s ease-in-out infinite'
        },
        section: {
            padding: '5rem 8%'
        },
        sectionWhite: {
            padding: '5rem 8%',
            background: 'white'
        },
        sectionLight: {
            padding: '5rem 8%',
            background: 'linear-gradient(135deg, #f8f0ff, #f3e8ff)'
        },
        sectionTitle: {
            textAlign: 'center',
            fontSize: '2.5rem',
            color: '#7e57c2',
            marginBottom: '3rem'
        },
        titleUnderline: {
            content: "''",
            display: 'block',
            width: '80px',
            height: '4px',
            background: 'linear-gradient(135deg, #9b59b6, #b87cff)',
            margin: '0.5rem auto',
            borderRadius: '2px'
        },
        servicesGrid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem'
        },
        serviceCard: {
            background: 'linear-gradient(135deg, #ffffff, #faf5ff)',
            padding: '2rem',
            borderRadius: '25px',
            textAlign: 'center',
            transition: 'transform 0.3s, box-shadow 0.3s',
            boxShadow: '0 5px 20px rgba(126, 87, 194, 0.1)',
            cursor: 'pointer'
        },
        serviceIcon: {
            fontSize: '3.5rem',
            marginBottom: '1rem'
        },
        serviceName: {
            color: '#7e57c2',
            marginBottom: '0.5rem'
        },
        serviceDesc: {
            color: '#8b6bb3',
            marginBottom: '1rem'
        },
        servicePrice: {
            fontSize: '1.3rem',
            fontWeight: 'bold',
            color: '#9b59b6'
        },
        featuresGrid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem'
        },
        featureCard: {
            textAlign: 'center',
            padding: '2rem'
        },
        featureIcon: {
            fontSize: '3rem',
            marginBottom: '1rem'
        },
        featureTitle: {
            color: '#7e57c2',
            marginBottom: '0.5rem'
        },
        featureDesc: {
            color: '#8b6bb3'
        },
        inventoryGrid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
            marginTop: '2rem'
        },
        inventoryItem: {
            background: '#faf5ff',
            borderRadius: '20px',
            padding: '1.5rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            transition: '0.3s'
        },
        inventoryInfo: {
            flex: 1
        },
        inventoryName: {
            color: '#7e57c2',
            marginBottom: '0.3rem'
        },
        inventoryCategory: {
            color: '#8b6bb3',
            fontSize: '0.9rem'
        },
        inventoryStock: {
            textAlign: 'right'
        },
        stockValue: {
            fontWeight: 'bold',
            color: '#9b59b6'
        },
        stockLabel: {
            fontSize: '0.8rem',
            color: '#b87cff'
        },
        analyticsBox: {
            background: 'rgba(126, 87, 194, 0.1)',
            borderRadius: '20px',
            padding: '1rem',
            marginTop: '1.5rem',
            display: 'flex',
            gap: '1.5rem',
            flexWrap: 'wrap'
        },
        testimonialsGrid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
        },
        testimonialCard: {
            background: 'white',
            padding: '2rem',
            borderRadius: '25px',
            textAlign: 'center',
            boxShadow: '0 5px 20px rgba(126, 87, 194, 0.1)'
        },
        stars: {
            color: '#ffc107',
            fontSize: '1.2rem',
            marginBottom: '1rem'
        },
        testimonialText: {
            color: '#6b3fa0',
            fontStyle: 'italic',
            marginBottom: '1rem'
        },
        customerName: {
            color: '#7e57c2',
            fontWeight: 'bold'
        },
        cta: {
            padding: '5rem 8%',
            background: 'linear-gradient(135deg, #7e57c2, #9b59b6)',
            textAlign: 'center',
            color: 'white'
        },
        ctaTitle: {
            fontSize: '2.5rem',
            marginBottom: '1rem'
        },
        ctaText: {
            marginBottom: '2rem',
            opacity: 0.9
        },
        btnCta: {
            background: 'white',
            color: '#7e57c2',
            padding: '1rem 2.5rem',
            border: 'none',
            borderRadius: '40px',
            fontSize: '1rem',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: '0.3s'
        },
        footer: {
            background: '#2d1b4e',
            color: '#d4c4f0',
            padding: '3rem 8% 1.5rem'
        },
        footerContent: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem',
            marginBottom: '2rem'
        },
        footerSection: {
            flex: 1
        },
        footerHeading: {
            color: 'white',
            marginBottom: '1rem'
        },
        footerText: {
            lineHeight: 1.6,
            fontSize: '0.9rem'
        },
        socialLinks: {
            display: 'flex',
            gap: '1rem',
            marginTop: '1rem'
        },
        socialIcon: {
            fontSize: '1.5rem',
            cursor: 'pointer',
            transition: '0.3s'
        },
        footerBottom: {
            textAlign: 'center',
            paddingTop: '1.5rem',
            borderTop: '1px solid rgba(212, 196, 240, 0.2)',
            fontSize: '0.85rem'
        },
        mobileNavActive: {
            display: 'flex',
            flexDirection: 'column',
            position: 'absolute',
            top: '70px',
            left: 0,
            width: '100%',
            background: 'white',
            padding: '2rem',
            gap: '1rem',
            boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
        }
    };

    // Add animation keyframes to document
    const styleSheet = document.createElement("style");
    styleSheet.textContent = `
        @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-20px); }
        }
        .fade-up {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .fade-up.visible {
            opacity: 1;
            transform: translateY(0);
        }
        @media (max-width: 768px) {
            .desktop-nav {
                display: none !important;
            }
            .mobile-toggle {
                display: block !important;
            }
            .hero-title {
                font-size: 2.5rem !important;
            }
            .section-title {
                font-size: 2rem !important;
            }
        }
        @media (min-width: 769px) {
            .mobile-nav {
                display: none !important;
            }
            .mobile-toggle {
                display: none !important;
            }
        }
    `;
    document.head.appendChild(styleSheet);

    return (
        <div style={styles.container}>
            {/* Navigation */}
            <nav style={styles.navbar}>
                <div style={styles.logo} onClick={() => scrollToSection('home')}>
                    💈 <span style={styles.logoText}>Poise Hair Center</span>
                </div>
                <button 
                    className="mobile-toggle"
                    style={styles.menuToggle}
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    ☰
                </button>
                <div className="desktop-nav" style={styles.navLinks}>
                    <a style={styles.navLink} onClick={() => scrollToSection('home')}>Home</a>
                    <a style={styles.navLink} onClick={() => scrollToSection('services')}>Services</a>
                    <a style={styles.navLink} onClick={() => scrollToSection('inventory')}>Inventory</a>
                    <a style={styles.navLink} onClick={() => scrollToSection('testimonials')}>Reviews</a>
                    <a style={styles.navLink} onClick={() => scrollToSection('contact')}>Contact</a>
                    <button style={styles.btnLogin} onClick={onBookNow}>Book Now</button>
                </div>
            </nav>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="mobile-nav" style={{ ...styles.navLinks, ...styles.mobileNavActive, position: 'fixed', top: '70px', background: 'white', zIndex: 999 }}>
                    <a style={styles.navLink} onClick={() => scrollToSection('home')}>Home</a>
                    <a style={styles.navLink} onClick={() => scrollToSection('services')}>Services</a>
                    <a style={styles.navLink} onClick={() => scrollToSection('inventory')}>Inventory</a>
                    <a style={styles.navLink} onClick={() => scrollToSection('testimonials')}>Reviews</a>
                    <a style={styles.navLink} onClick={() => scrollToSection('contact')}>Contact</a>
                    <button style={styles.btnLogin} onClick={onBookNow}>Book Now</button>
                </div>
            )}

            {/* Hero Section */}
            <section id="home" style={styles.hero}>
                <div className="fade-up" style={styles.heroContent}>
                    <h1 style={styles.heroTitle}>Where Beauty Meets Elegance</h1>
                    <p style={styles.heroSubtitle}>Experience premium hair care services in a relaxing and professional environment. Our expert stylists are dedicated to bringing out your natural beauty.</p>
                    <div style={styles.heroButtons}>
                        <button style={styles.btnPrimary} onClick={onBookNow}>📅 Book Appointment</button>
                        <button style={styles.btnSecondary} onClick={() => scrollToSection('services')}>Explore Services →</button>
                    </div>
                    {/* System Analytics */}
                    <div style={styles.analyticsBox}>
                        <div><strong>📦 Total Products:</strong> {inventoryData.length}</div>
                        <div><strong>⚠️ Low Stock Alerts:</strong> {lowStockCount}</div>
                        <div><strong>💰 Total Asset Value:</strong> ₱{totalAsset.toLocaleString()}</div>
                    </div>
                </div>
                <div className="fade-up" style={styles.heroImage}>
                    <img style={styles.heroImg} src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%23f0e6ff' rx='50'/%3E%3Ccircle cx='200' cy='180' r='60' fill='%23b87cff'/%3E%3Cpath d='M120 280 L280 280 L260 320 L140 320 Z' fill='%237e57c2'/%3E%3Cpath d='M150 220 L250 220 L240 260 L160 260 Z' fill='%239b59b6'/%3E%3Ccircle cx='160' cy='170' r='8' fill='white'/%3E%3Ccircle cx='240' cy='170' r='8' fill='white'/%3E%3C/svg%3E" alt="Hair Salon" />
                </div>
            </section>

            {/* Services Section */}
            <section id="services" style={styles.sectionWhite}>
                <h2 className="fade-up" style={styles.sectionTitle}>
                    Our Premium Services
                    <div style={styles.titleUnderline}></div>
                </h2>
                <div style={styles.servicesGrid}>
                    {services.map((service, index) => (
                        <div key={index} className="fade-up" style={styles.serviceCard}>
                            <div style={styles.serviceIcon}>{service.icon}</div>
                            <h3 style={styles.serviceName}>{service.name}</h3>
                            <p style={styles.serviceDesc}>{service.description}</p>
                            <div style={styles.servicePrice}>Starting at {service.price}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Features Section */}
            <section style={styles.sectionLight}>
                <h2 className="fade-up" style={styles.sectionTitle}>
                    Why Choose Us
                    <div style={styles.titleUnderline}></div>
                </h2>
                <div style={styles.featuresGrid}>
                    {features.map((feature, index) => (
                        <div key={index} className="fade-up" style={styles.featureCard}>
                            <div style={styles.featureIcon}>{feature.icon}</div>
                            <h4 style={styles.featureTitle}>{feature.title}</h4>
                            <p style={styles.featureDesc}>{feature.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Inventory Section */}
            <section id="inventory" style={styles.sectionWhite}>
                <h2 className="fade-up" style={styles.sectionTitle}>
                    📦 Current Inventory
                    <div style={styles.titleUnderline}></div>
                </h2>
                <div style={styles.inventoryGrid}>
                    {inventoryData.map((item, index) => (
                        <div key={index} className="fade-up" style={styles.inventoryItem}>
                            <div style={styles.inventoryInfo}>
                                <h4 style={styles.inventoryName}>{item.name}</h4>
                                <p style={styles.inventoryCategory}>{item.category}</p>
                            </div>
                            <div style={styles.inventoryStock}>
                                <div style={styles.stockValue}>₱{item.price}</div>
                                <div style={styles.stockLabel}>{item.stock} units</div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Testimonials Section */}
            <section id="testimonials" style={styles.sectionLight}>
                <h2 className="fade-up" style={styles.sectionTitle}>
                    What Our Customers Say
                    <div style={styles.titleUnderline}></div>
                </h2>
                <div style={styles.testimonialsGrid}>
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="fade-up" style={styles.testimonialCard}>
                            <div style={styles.stars}>{'★'.repeat(testimonial.rating)}{'☆'.repeat(5 - testimonial.rating)}</div>
                            <p style={styles.testimonialText}>"{testimonial.text}"</p>
                            <p style={styles.customerName}>- {testimonial.name}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section style={styles.cta}>
                <h2 className="fade-up" style={styles.ctaTitle}>Ready to Transform Your Look?</h2>
                <p className="fade-up" style={styles.ctaText}>Book your appointment today and experience the Poise difference</p>
                <button className="fade-up" style={styles.btnCta} onClick={onBookNow}>Book Now →</button>
            </section>

            {/* Footer */}
            <footer id="contact" style={styles.footer}>
                <div style={styles.footerContent}>
                    <div style={styles.footerSection}>
                        <h4 style={styles.footerHeading}>💈 Poise Hair Center</h4>
                        <p style={styles.footerText}>Premium hair care services in Bulan, Sorsogon. Your beauty, our passion.</p>
                        <div style={styles.socialLinks}>
                            <span style={styles.socialIcon}>📘</span>
                            <span style={styles.socialIcon}>📷</span>
                            <span style={styles.socialIcon}>🐦</span>
                        </div>
                    </div>
                    <div style={styles.footerSection}>
                        <h4 style={styles.footerHeading}>Quick Links</h4>
                        <p style={styles.footerText}>📍 About Us<br />📍 Services<br />📍 Booking Policy<br />📍 FAQs</p>
                    </div>
                    <div style={styles.footerSection}>
                        <h4 style={styles.footerHeading}>Contact Us</h4>
                        <p style={styles.footerText}>📞 +63 912 345 6789<br />📧 poise@haircenter.com<br />📍 Bulan, Sorsogon</p>
                    </div>
                    <div style={styles.footerSection}>
                        <h4 style={styles.footerHeading}>Business Hours</h4>
                        <p style={styles.footerText}>Mon - Sat: 9:00 AM - 7:00 PM<br />Sun: 10:00 AM - 5:00 PM</p>
                    </div>
                </div>
                <div style={styles.footerBottom}>
                    <p>&copy; 2026 Poise Hair Center. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;