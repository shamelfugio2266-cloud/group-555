import React, { useState, useEffect } from 'react';

// ============================================
// LANDING PAGE COMPONENT (Light Purple Theme - Salon Graphics)
// ============================================
const LandingPage = ({ onBookNow }) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeNav, setActiveNav] = useState('home');
    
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
        { name: "Shamel Joy G. Fugio", rating: 5, text: "Best salon in town! The staff is very professional and friendly." },
        { name: "Vanessa Jhane G. Guda", rating: 5, text: "Amazing hair color service. They really know what they're doing!" },
        { name: "Princess Mae G. Morata", rating: 4, text: "Very clean and relaxing ambiance. Will definitely come back." }
    ];

    useEffect(() => {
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
                .desktop-nav { display: none !important; }
                .mobile-toggle { display: block !important; }
            }
            @media (min-width: 769px) {
                .mobile-nav { display: none !important; }
                .mobile-toggle { display: none !important; }
            }
        `;
        document.head.appendChild(styleSheet);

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

    const scrollToSection = (sectionId, navName) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        setActiveNav(navName);
        setMobileMenuOpen(false);
    };

    const getNavLinkStyle = (navName) => ({
        textDecoration: 'none',
        color: activeNav === navName ? '#9b59b6' : '#6b3fa0',
        fontWeight: activeNav === navName ? 'bold' : 500,
        cursor: 'pointer',
        padding: '8px 12px',
        borderRadius: '20px',
        backgroundColor: activeNav === navName ? 'rgba(155, 89, 182, 0.1)' : 'transparent',
        transition: 'all 0.3s ease'
    });

    return (
        <div style={{ fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", background: 'linear-gradient(135deg, #f8f0ff 0%, #f3e8ff 100%)', color: '#4a2c6d', overflowX: 'hidden' }}>
            <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 8%', background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(10px)', boxShadow: '0 2px 20px rgba(123, 31, 162, 0.1)', position: 'fixed', width: '100%', top: 0, zIndex: 1000 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.5rem', fontWeight: 'bold', cursor: 'pointer' }} onClick={() => scrollToSection('home', 'home')}>
                    💈 <span style={{ background: 'linear-gradient(135deg, #9b59b6, #7e57c2)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>Poise Hair Center</span>
                </div>
                <button className="mobile-toggle" style={{ display: 'none', fontSize: '1.8rem', cursor: 'pointer', color: '#7e57c2', background: 'none', border: 'none' }} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>☰</button>
                <div className="desktop-nav" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <a style={getNavLinkStyle('home')} onClick={() => scrollToSection('home', 'home')}>Home</a>
                    <a style={getNavLinkStyle('services')} onClick={() => scrollToSection('services', 'services')}>Services</a>
                    <a style={getNavLinkStyle('testimonials')} onClick={() => scrollToSection('testimonials', 'testimonials')}>Reviews</a>
                    <a style={getNavLinkStyle('contact')} onClick={() => scrollToSection('contact', 'contact')}>Contact</a>
                    <button style={{ background: 'linear-gradient(135deg, #9b59b6, #7e57c2)', color: 'white', padding: '0.6rem 1.5rem', borderRadius: '30px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }} onClick={onBookNow}>Book Now</button>
                </div>
            </nav>

            {mobileMenuOpen && (
                <div style={{ display: 'flex', flexDirection: 'column', position: 'fixed', top: '70px', left: 0, width: '100%', background: 'white', padding: '2rem', gap: '1rem', boxShadow: '0 10px 20px rgba(0,0,0,0.1)', zIndex: 999 }}>
                    <a style={getNavLinkStyle('home')} onClick={() => scrollToSection('home', 'home')}>Home</a>
                    <a style={getNavLinkStyle('services')} onClick={() => scrollToSection('services', 'services')}>Services</a>
                    <a style={getNavLinkStyle('testimonials')} onClick={() => scrollToSection('testimonials', 'testimonials')}>Reviews</a>
                    <a style={getNavLinkStyle('contact')} onClick={() => scrollToSection('contact', 'contact')}>Contact</a>
                    <button style={{ background: 'linear-gradient(135deg, #9b59b6, #7e57c2)', color: 'white', padding: '0.6rem 1.5rem', borderRadius: '30px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }} onClick={onBookNow}>Book Now</button>
                </div>
            )}

            <section id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6rem 8% 4rem', gap: '3rem', flexWrap: 'wrap' }}>
                <div className="fade-up" style={{ flex: 1, minWidth: '300px' }}>
                    <h1 style={{ fontSize: '3.5rem', background: 'linear-gradient(135deg, #7e57c2, #b87cff)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', marginBottom: '1rem' }}>Where Beauty Meets Elegance</h1>
                    <p style={{ fontSize: '1.2rem', color: '#6b3fa0', marginBottom: '2rem', lineHeight: 1.6 }}>Experience premium hair care services in a relaxing and professional environment.</p>
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        <button style={{ background: 'linear-gradient(135deg, #9b59b6, #7e57c2)', color: 'white', padding: '1rem 2rem', border: 'none', borderRadius: '40px', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer' }} onClick={onBookNow}>📅 Book Appointment</button>
                        <button style={{ background: 'transparent', color: '#7e57c2', padding: '1rem 2rem', border: '2px solid #7e57c2', borderRadius: '40px', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer' }} onClick={() => scrollToSection('services', 'services')}>Explore Services →</button>
                    </div>
                </div>
                <div className="fade-up" style={{ flex: 1, minWidth: '300px', textAlign: 'center' }}>
                    <svg style={{ maxWidth: '100%', height: 'auto', animation: 'float 3s ease-in-out infinite' }} viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="200" cy="200" r="180" fill="#f0e6ff" />
                        <circle cx="200" cy="200" r="170" fill="#e8d9ff" />
                        <rect x="150" y="250" width="100" height="80" rx="15" fill="#7e57c2" />
                        <rect x="170" y="230" width="60" height="30" rx="10" fill="#9b59b6" />
                        <rect x="190" y="330" width="20" height="40" fill="#6b3fa0" />
                        <rect x="180" y="360" width="40" height="10" rx="5" fill="#5e2a84" />
                        <ellipse cx="200" cy="140" rx="55" ry="70" fill="#e0e0e0" stroke="#b87cff" strokeWidth="4" />
                        <ellipse cx="200" cy="140" rx="45" ry="60" fill="#f5f5f5" />
                        <ellipse cx="200" cy="130" rx="30" ry="40" fill="#e8e8e8" />
                        <g transform="translate(265, 95) rotate(15)">
                            <ellipse cx="0" cy="0" rx="22" ry="7" fill="#d4d4d4" stroke="#999" strokeWidth="1" />
                            <ellipse cx="0" cy="18" rx="22" ry="7" fill="#d4d4d4" stroke="#999" strokeWidth="1" />
                            <line x1="18" y1="4" x2="55" y2="-12" stroke="#c0c0c0" strokeWidth="3.5" />
                            <line x1="18" y1="14" x2="55" y2="30" stroke="#c0c0c0" strokeWidth="3.5" />
                        </g>
                        <g transform="translate(120, 95) rotate(-20)">
                            <rect x="0" y="0" width="55" height="7" rx="3" fill="#d4a574" />
                            {[5,11,17,23,29,35,41,47].map(x => (
                                <line key={x} x1={x} y1="7" x2={x} y2="20" stroke="#d4a574" strokeWidth="2.5" />
                            ))}
                        </g>
                        <g transform="translate(285, 200) rotate(25)">
                            <rect x="0" y="0" width="45" height="22" rx="11" fill="#e84393" />
                            <rect x="40" y="4" width="28" height="14" rx="5" fill="#fd79a8" />
                            <circle cx="65" cy="11" r="7" fill="#e84393" />
                            <rect x="0" y="8" width="10" height="6" rx="2" fill="#c0392b" />
                        </g>
                        <path d="M155 170 Q170 145 185 170" stroke="#9b59b6" strokeWidth="3" fill="none" strokeLinecap="round" />
                        <path d="M190 162 Q205 137 220 162" stroke="#9b59b6" strokeWidth="3" fill="none" strokeLinecap="round" />
                        <path d="M180 178 Q195 153 210 178" stroke="#b87cff" strokeWidth="3" fill="none" strokeLinecap="round" />
                        <text x="75" y="75" fontSize="28" fill="#f1c40f">✨</text>
                        <text x="310" y="65" fontSize="24" fill="#f1c40f">✨</text>
                        <text x="330" y="300" fontSize="22" fill="#f1c40f">💇</text>
                        <text x="55" y="310" fontSize="26" fill="#f1c40f">💆</text>
                        <text x="340" y="360" fontSize="28" fill="#f1c40f">✂️</text>
                    </svg>
                </div>
            </section>

            <section id="services" style={{ padding: '5rem 8%', background: 'white' }}>
                <h2 className="fade-up" style={{ textAlign: 'center', fontSize: '2.5rem', color: '#7e57c2', marginBottom: '3rem' }}>Our Premium Services<div style={{ width: '80px', height: '4px', background: 'linear-gradient(135deg, #9b59b6, #b87cff)', margin: '0.5rem auto', borderRadius: '2px' }}></div></h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
                    {services.map((service, index) => (
                        <div key={index} className="fade-up" style={{ background: 'linear-gradient(135deg, #ffffff, #faf5ff)', padding: '2rem', borderRadius: '25px', textAlign: 'center', boxShadow: '0 5px 20px rgba(126, 87, 194, 0.1)', cursor: 'pointer', transition: 'transform 0.3s' }}>
                            <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>{service.icon}</div>
                            <h3 style={{ color: '#7e57c2', marginBottom: '0.5rem' }}>{service.name}</h3>
                            <p style={{ color: '#8b6bb3', marginBottom: '1rem' }}>{service.description}</p>
                            <div style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#9b59b6' }}>Starting at {service.price}</div>
                        </div>
                    ))}
                </div>
            </section>

            <section style={{ padding: '5rem 8%', background: 'linear-gradient(135deg, #f8f0ff, #f3e8ff)' }}>
                <h2 className="fade-up" style={{ textAlign: 'center', fontSize: '2.5rem', color: '#7e57c2', marginBottom: '3rem' }}>Why Choose Us<div style={{ width: '80px', height: '4px', background: 'linear-gradient(135deg, #9b59b6, #b87cff)', margin: '0.5rem auto', borderRadius: '2px' }}></div></h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                    {features.map((feature, index) => (
                        <div key={index} className="fade-up" style={{ textAlign: 'center', padding: '2rem' }}>
                            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{feature.icon}</div>
                            <h4 style={{ color: '#7e57c2', marginBottom: '0.5rem' }}>{feature.title}</h4>
                            <p style={{ color: '#8b6bb3' }}>{feature.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section id="testimonials" style={{ padding: '5rem 8%', background: 'white' }}>
                <h2 className="fade-up" style={{ textAlign: 'center', fontSize: '2.5rem', color: '#7e57c2', marginBottom: '3rem' }}>What Our Customers Say<div style={{ width: '80px', height: '4px', background: 'linear-gradient(135deg, #9b59b6, #b87cff)', margin: '0.5rem auto', borderRadius: '2px' }}></div></h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="fade-up" style={{ background: 'linear-gradient(135deg, #ffffff, #faf5ff)', padding: '2rem', borderRadius: '25px', textAlign: 'center', boxShadow: '0 5px 20px rgba(126, 87, 194, 0.1)' }}>
                            <div style={{ color: '#ffc107', fontSize: '1.2rem', marginBottom: '1rem' }}>{'★'.repeat(testimonial.rating)}{'☆'.repeat(5 - testimonial.rating)}</div>
                            <p style={{ color: '#6b3fa0', fontStyle: 'italic', marginBottom: '1rem' }}>"{testimonial.text}"</p>
                            <p style={{ color: '#7e57c2', fontWeight: 'bold' }}>- {testimonial.name}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section style={{ padding: '5rem 8%', background: 'linear-gradient(135deg, #7e57c2, #9b59b6)', textAlign: 'center', color: 'white' }}>
                <h2 className="fade-up" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Ready to Transform Your Look?</h2>
                <p className="fade-up" style={{ marginBottom: '2rem', opacity: 0.9 }}>Book your appointment today and experience the Poise difference</p>
                <button className="fade-up" style={{ background: 'white', color: '#7e57c2', padding: '1rem 2.5rem', border: 'none', borderRadius: '40px', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer' }} onClick={onBookNow}>Book Now →</button>
            </section>

            <footer id="contact" style={{ background: '#2d1b4e', color: '#d4c4f0', padding: '3rem 8% 1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
                    <div><h4 style={{ color: 'white', marginBottom: '1rem' }}>💈 Poise Hair Center</h4><p style={{ lineHeight: 1.6, fontSize: '0.9rem' }}>Premium hair care services in Bulan, Sorsogon.</p></div>
                    <div><h4 style={{ color: 'white', marginBottom: '1rem' }}>Quick Links</h4><p style={{ lineHeight: 1.6, fontSize: '0.9rem' }}>📍 About Us<br />📍 Services<br />📍 Booking Policy</p></div>
                    <div><h4 style={{ color: 'white', marginBottom: '1rem' }}>Contact Us</h4><p style={{ lineHeight: 1.6, fontSize: '0.9rem' }}>📞 +63 912 345 6789<br />📧 poise@haircenter.com<br />📍 Bulan, Sorsogon</p></div>
                    <div><h4 style={{ color: 'white', marginBottom: '1rem' }}>Business Hours</h4><p style={{ lineHeight: 1.6, fontSize: '0.9rem' }}>Mon - Sat: 9:00 AM - 7:00 PM<br />Sun: 10:00 AM - 5:00 PM</p></div>
                </div>
                <div style={{ textAlign: 'center', paddingTop: '1.5rem', borderTop: '1px solid rgba(212, 196, 240, 0.2)', fontSize: '0.85rem' }}>
                    <p>&copy; 2026 Poise Hair Center. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

// ============================================
// MAIN APP COMPONENT
// ============================================
const App = () => {
    const [showLanding, setShowLanding] = useState(true);
    const [view, setView] = useState('categories');
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedService, setSelectedService] = useState(null);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [currentUser, setCurrentUser] = useState(null);
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const [showSignup, setShowSignup] = useState(false);
    const [signupData, setSignupData] = useState({ name: '', age: '', sex: '', contact: '', address: '', password: '' });
    const [bookingAddress, setBookingAddress] = useState('');
    const [ratingsList, setRatingsList] = useState([]);
    const [showRatingModal, setShowRatingModal] = useState(false);
    const [newRatingStars, setNewRatingStars] = useState(0);
    const [newRatingComment, setNewRatingComment] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    
    // SALON-RELATED INVENTORY ITEMS (like the image format)
    const [inventoryItems, setInventoryItems] = useState([
        { id: "INV-001", name: "Professional Shampoo", category: "Hair Care", stock: 45, price: 350, lowStockThreshold: 10 },
        { id: "INV-002", name: "Conditioner (500ml)", category: "Hair Care", stock: 38, price: 400, lowStockThreshold: 10 },
        { id: "INV-003", name: "Hair Wax/Pomade", category: "Styling", stock: 25, price: 250, lowStockThreshold: 10 },
        { id: "INV-004", name: "Hair Spray (Strong Hold)", category: "Styling", stock: 30, price: 300, lowStockThreshold: 10 },
        { id: "INV-005", name: "Argan Hair Serum", category: "Treatment", stock: 20, price: 450, lowStockThreshold: 8 },
        { id: "INV-006", name: "Hair Color Kit", category: "Color", stock: 15, price: 800, lowStockThreshold: 5 },
        { id: "INV-007", name: "Keratin Treatment", category: "Treatment", stock: 12, price: 1200, lowStockThreshold: 5 },
        { id: "INV-008", name: "Professional Hair Dryer", category: "Tools", stock: 8, price: 2500, lowStockThreshold: 3 },
        { id: "INV-009", name: "Hair Scissors (Shears)", category: "Tools", stock: 10, price: 1500, lowStockThreshold: 3 },
        { id: "INV-010", name: "Hair Clipper Set", category: "Tools", stock: 6, price: 2000, lowStockThreshold: 3 }
    ]);
    
    // Transaction Logs
    const [transactionLogs, setTransactionLogs] = useState([
        { id: 1, date: "4/10/2026, 09:30:00 AM", action: "STOCK IN", item: "Professional Shampoo", quantity: "+20", performedBy: "System Manager" },
        { id: 2, date: "4/9/2026, 02:15:00 PM", action: "STOCK OUT", item: "Hair Wax/Pomade", quantity: "-5", performedBy: "Cashier" },
        { id: 3, date: "4/8/2026, 11:00:00 AM", action: "STOCK IN", item: "Argan Hair Serum", quantity: "+15", performedBy: "System Manager" },
        { id: 4, date: "4/7/2026, 10:52:00 AM", action: "STOCK IN", item: "Hair Clipper Set", quantity: "+6", performedBy: "System Manager" },
        { id: 5, date: "4/6/2026, 04:30:00 PM", action: "STOCK OUT", item: "Professional Shampoo", quantity: "-10", performedBy: "Cashier" }
    ]);
    
    const [notifications, setNotifications] = useState([]);
    const [showNotifDropdown, setShowNotifDropdown] = useState(false);
    const [hasUnread, setHasUnread] = useState(false);
    const [bookingsList, setBookingsList] = useState([
        { id: 101, customer: "Shamel Joy G. Fugio", service: "Standard Cut", price: 300, time: "10:00 AM", status: "Pending", address: "Bulan, Sorsogon" },
    ]);
    const [allUserNotifications, setAllUserNotifications] = useState({
        "Shamel Joy G. Fugio": [],
        "Vanessa Jhane G. Guda": [],
        "Princess Mae G. Morata": []
    });
    
    const adminCredentials = { username: "admin@poise.com", password: "admin123" };
    const [usersList, setUsersList] = useState([
        { id: 1, name: "Shamel Joy G. Fugio", role: "Customer", age: 25, sex: "Female", contact: "shamel@example.com", address: "Bulan, Sorsogon", password: "any" },
        { id: 2, name: "Vanessa Jhane G. Guda", role: "Customer", age: 24, sex: "Female", contact: "vanessa@example.com", address: "Bulan Centro", password: "any" },
        { id: 3, name: "Princess Mae G. Morata", role: "Customer", age: 23, sex: "Female", contact: "princess@example.com", address: "Bulan, Sorsogon", password: "any" },
    ]);
    
    const timeSlots = ["09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM"];
    
    const menuData = {
        "Hair Cut": { icon: "✂️", options: [{ name: "Standard Cut", price: 300 }, { name: "Fade/Taper", price: 350 }, { name: "Layered Cut", price: 500 }, { name: "Bob Cut", price: 450 }, { name: "Pixie Cut", price: 550 }, { name: "Undercut", price: 400 }, { name: "Bang Trim", price: 150 }, { name: "Curly Cut", price: 600 }, { name: "Kids Cut", price: 250 }, { name: "Senior Cut", price: 250 }] },
        "Hair Color": { icon: "🎨", options: [{ name: "Full Color", price: 1500 }, { name: "Root Touch-up", price: 800 }, { name: "Highlights", price: 2000 }, { name: "Balayage", price: 3500 }, { name: "Ombre", price: 3000 }, { name: "Bleach & Tone", price: 2500 }, { name: "Fashion Color", price: 4000 }, { name: "Gray Coverage", price: 1200 }, { name: "Cellophane", price: 900 }, { name: "Color Correction", price: 5000 }] },
        "Hair Treatment": { icon: "🧴", options: [{ name: "Rebonding", price: 2500 }, { name: "Keratin Blowout", price: 2000 }, { name: "Hair Spa", price: 800 }, { name: "Hot Oil", price: 500 }, { name: "Scalp Treatment", price: 1200 }, { name: "Deep Conditioning", price: 1000 }, { name: "Anti-Frizz", price: 1800 }, { name: "Milk Rebond", price: 3000 }, { name: "Botox Hair", price: 3500 }, { name: "Argan Therapy", price: 1500 }] }
    };
    
    const isAdmin = isLoggedIn && currentUser === "Admin";
    
    // Filtered inventory based on search
    const filteredInventory = inventoryItems.filter(item => 
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        item.id.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    const totalProducts = inventoryItems.length;
    const lowStockCount = inventoryItems.filter(item => item.stock <= item.lowStockThreshold).length;
    const totalAssetValue = inventoryItems.reduce((sum, item) => sum + (item.stock * item.price), 0);
    
    useEffect(() => {
        if (currentUser && !isAdmin) {
            const userNotifs = allUserNotifications[currentUser] || [];
            setNotifications(userNotifs);
            setHasUnread(userNotifs.some(n => !n.read));
        }
    }, [currentUser, isAdmin, allUserNotifications]);
    
    const addNotificationForUser = (message, customerName) => {
        const newNotif = { id: Date.now(), text: message, timestamp: new Date().toLocaleString(), read: false };
        setAllUserNotifications(prev => ({ ...prev, [customerName]: [newNotif, ...(prev[customerName] || [])] }));
        if (customerName === currentUser) {
            setNotifications(prev => [newNotif, ...prev]);
            setHasUnread(true);
        }
    };
    
    const handleSignup = (e) => {
        e.preventDefault();
        const { name, age, sex, contact, address, password } = signupData;
        if (!name || !age || !sex || !contact || !address || !password) {
            alert("Please fill all fields");
            return;
        }
        if (!address.toLowerCase().includes("bulan")) {
            alert("Address must be within Bulan area");
            return;
        }
        if (usersList.find(u => u.name.toLowerCase() === name.toLowerCase())) {
            alert("Username already exists");
            return;
        }
        setUsersList(prev => [...prev, { id: Date.now(), name, role: "Customer", age, sex, contact, address, password }]);
        setAllUserNotifications(prev => ({ ...prev, [name]: [] }));
        alert("Account created! You can now login.");
        setShowSignup(false);
        setSignupData({ name: '', age: '', sex: '', contact: '', address: '', password: '' });
    };
    
    const handleLoginSubmit = (e) => {
        e.preventDefault();
        
        if (credentials.username === adminCredentials.username && credentials.password === adminCredentials.password) {
            setIsLoggedIn(true);
            setCurrentUser("Admin");
            setView('admin-dashboard');
            setCredentials({ username: '', password: '' });
            return;
        }
        
        const user = usersList.find(u => u.name.toLowerCase() === credentials.username.trim().toLowerCase());
        
        if (user) {
            setIsLoggedIn(true);
            setCurrentUser(user.name);
            setView('categories');
            setCredentials({ username: '', password: '' });
            setBookingAddress(user.address || '');
        } else {
            alert("User not found. Try: Shamel Joy G. Fugio (any password) or admin@poise.com / admin123");
        }
    };
    
    const updateBookingStatus = (id, newStatus) => {
        setBookingsList(prev => prev.map(b => {
            if (b.id === id) {
                let notificationMessage = "";
                if (newStatus === "Accepted" && b.status !== "Accepted") notificationMessage = `✅ Booking Accepted! Your ${b.service} on ${b.time} has been confirmed.`;
                else if (newStatus === "Cancelled" && b.status !== "Cancelled") notificationMessage = `❌ Booking Cancelled: Your ${b.service} on ${b.time} was cancelled.`;
                if (notificationMessage && b.customer !== "Admin") addNotificationForUser(notificationMessage, b.customer);
                return { ...b, status: newStatus };
            }
            return b;
        }));
    };
    
    const handleProceedToTimeSelection = () => {
        if (!bookingAddress.trim()) {
            alert("Please provide your address (Bulan area only) before booking.");
            return;
        }
        if (!bookingAddress.toLowerCase().includes("bulan")) {
            alert("Address must be within Bulan area.");
            return;
        }
        setView('select-time');
    };
    
    const handleFinalBooking = (time) => {
        if (!bookingAddress.toLowerCase().includes("bulan")) {
            alert("Address must be within Bulan area.");
            return;
        }
        setBookingsList([...bookingsList, { id: Date.now(), customer: currentUser, service: selectedService.name, price: selectedService.price, time, status: "Pending", address: bookingAddress }]);
        alert(`✅ Booking Request Sent for ${selectedService.name} at ${time}!`);
        setView('categories');
        setSelectedService(null);
        setSelectedCategory(null);
    };
    
    const submitRating = () => {
        if (newRatingStars === 0) {
            alert("Please select star rating");
            return;
        }
        setRatingsList(prev => [...prev, { id: Date.now(), customerName: currentUser, serviceName: "General Service", stars: newRatingStars, comment: newRatingComment, date: new Date().toLocaleString() }]);
        addNotificationForUser(`⭐ You rated ${newRatingStars} stars. Thank you!`, currentUser);
        setShowRatingModal(false);
        setNewRatingStars(0);
        setNewRatingComment('');
        alert("Thank you for your rating!");
    };
    
    const handleBellClick = () => {
        setShowNotifDropdown(!showNotifDropdown);
        if (!showNotifDropdown) {
            setNotifications(prev => prev.map(n => ({ ...n, read: true })));
            setHasUnread(false);
            if (currentUser && !isAdmin) {
                setAllUserNotifications(prev => ({ ...prev, [currentUser]: prev[currentUser].map(n => ({ ...n, read: true })) }));
            }
        }
    };
    
    // Add new stock function
    const addStock = (itemId, quantity) => {
        const quantityNum = parseInt(quantity);
        if (isNaN(quantityNum) || quantityNum <= 0) {
            alert("Please enter a valid quantity");
            return;
        }
        
        setInventoryItems(prev => prev.map(item => {
            if (item.id === itemId) {
                const newStock = item.stock + quantityNum;
                // Add transaction log
                const newLog = {
                    id: Date.now(),
                    date: new Date().toLocaleString(),
                    action: "STOCK IN",
                    item: item.name,
                    quantity: `+${quantityNum}`,
                    performedBy: currentUser || "System Manager"
                };
                setTransactionLogs(prev => [newLog, ...prev]);
                return { ...item, stock: newStock };
            }
            return item;
        }));
        alert(`Added ${quantityNum} units to inventory!`);
    };
    
    if (showLanding) {
        return <LandingPage onBookNow={() => setShowLanding(false)} />;
    }
    
    return (
        <div style={{ backgroundColor: '#f4f7fe', minHeight: '100vh', fontFamily: 'Arial, sans-serif' }}>
            <nav style={{ backgroundColor: '#7e57c2', color: 'white', padding: '1rem 5%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
                <h2 style={{ cursor: 'pointer', margin: '10px 0' }} onClick={() => setView(isAdmin ? 'admin-dashboard' : 'categories')}>💈 Poise Hair Center</h2>
                <div style={{ display: 'flex', gap: '15px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <button onClick={() => setShowLanding(true)} style={{ background: 'linear-gradient(135deg, #e8d9ff, #d4c4f0)', color: '#7e57c2', border: 'none', padding: '8px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>🏠 Home</button>
                    {!isAdmin && isLoggedIn && (
                        <>
                            <span onClick={() => setView('categories')} style={{ cursor: 'pointer', fontWeight: 'bold', color: '#7e57c2', background: '#f0e6ff', padding: '8px 16px', borderRadius: '8px' }}>📋 Catalog</span>
                            <span onClick={() => setShowRatingModal(true)} style={{ cursor: 'pointer', fontWeight: 'bold', color: '#7e57c2', background: '#f0e6ff', padding: '8px 16px', borderRadius: '8px' }}>⭐ Rate Us</span>
                        </>
                    )}
                    {isLoggedIn && !isAdmin && (
                        <div style={{ position: 'relative', cursor: 'pointer' }} onClick={handleBellClick}>
                            <span style={{ fontSize: '1.5rem' }}>🔔</span>
                            {hasUnread && <span style={{ position: 'absolute', top: '-5px', right: '-5px', background: '#ff3b30', color: 'white', fontSize: '10px', width: '18px', height: '18px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{notifications.filter(n => !n.read).length}</span>}
                        </div>
                    )}
                    {isLoggedIn ? (
                        <button onClick={() => { setIsLoggedIn(false); setCurrentUser(null); setView('categories'); }} style={{ background: '#ff5252', color: 'white', border: 'none', padding: '8px 20px', borderRadius: '8px', cursor: 'pointer' }}>Logout</button>
                    ) : (
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button onClick={() => setView('login')} style={{ background: 'linear-gradient(135deg, #9b59b6, #7e57c2)', color: 'white', border: 'none', padding: '8px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Login</button>
                            <button onClick={() => setShowSignup(true)} style={{ background: 'linear-gradient(135deg, #e8d9ff, #d4c4f0)', color: '#7e57c2', border: '2px solid #7e57c2', padding: '8px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Sign Up</button>
                        </div>
                    )}
                </div>
            </nav>
            
            {showNotifDropdown && !isAdmin && isLoggedIn && (
                <div style={{ position: 'fixed', top: '80px', right: '5%', background: 'white', width: '320px', borderRadius: '12px', boxShadow: '0 8px 24px rgba(0,0,0,0.2)', padding: '15px', zIndex: 1000, maxHeight: '400px', overflowY: 'auto' }}>
                    <h4>🔔 Notifications</h4>
                    {notifications.length === 0 ? <p style={{ textAlign: 'center', padding: '20px' }}>No notifications</p> : notifications.map(n => (
                        <div key={n.id} style={{ padding: '10px 0', borderBottom: '1px solid #eee', background: n.read ? 'transparent' : '#f0e6ff', borderRadius: '8px', marginBottom: '5px', padding: '8px' }}>
                            <div>{n.text}</div>
                            <div style={{ fontSize: '0.7rem', color: '#999' }}>{n.timestamp}</div>
                        </div>
                    ))}
                </div>
            )}
            
            <main style={{ padding: '40px 5%', maxWidth: '1200px', margin: '0 auto' }}>
                {showSignup && (
                    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2000 }}>
                        <div style={{ background: 'white', maxWidth: '500px', width: '90%', borderRadius: '24px', padding: '30px' }}>
                            <h3 style={{ color: '#7e57c2' }}>Create Account</h3>
                            <form onSubmit={handleSignup}>
                                <input type="text" placeholder="Full Name" value={signupData.name} onChange={e => setSignupData({...signupData, name: e.target.value})} style={{ width: '100%', marginBottom: '12px', padding: '10px', borderRadius: '10px', border: '1px solid #ccc' }} required />
                                <input type="number" placeholder="Age" value={signupData.age} onChange={e => setSignupData({...signupData, age: e.target.value})} style={{ width: '100%', marginBottom: '12px', padding: '10px', borderRadius: '10px', border: '1px solid #ccc' }} required />
                                <select value={signupData.sex} onChange={e => setSignupData({...signupData, sex: e.target.value})} style={{ width: '100%', marginBottom: '12px', padding: '10px', borderRadius: '10px' }} required><option value="">Sex</option><option>Male</option><option>Female</option></select>
                                <input type="text" placeholder="Mobile/Email" value={signupData.contact} onChange={e => setSignupData({...signupData, contact: e.target.value})} style={{ width: '100%', marginBottom: '12px', padding: '10px', borderRadius: '10px', border: '1px solid #ccc' }} required />
                                <input type="text" placeholder="Address (Bulan area)" value={signupData.address} onChange={e => setSignupData({...signupData, address: e.target.value})} style={{ width: '100%', marginBottom: '12px', padding: '10px', borderRadius: '10px', border: '1px solid #ccc' }} required />
                                <input type="password" placeholder="Password" value={signupData.password} onChange={e => setSignupData({...signupData, password: e.target.value})} style={{ width: '100%', marginBottom: '20px', padding: '10px', borderRadius: '10px', border: '1px solid #ccc' }} required />
                                <div style={{ display: 'flex', gap: '12px' }}>
                                    <button type="submit" style={{ background: 'linear-gradient(135deg, #9b59b6, #7e57c2)', color: 'white', padding: '10px', borderRadius: '30px', flex: 1, border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>Sign Up</button>
                                    <button type="button" onClick={() => setShowSignup(false)} style={{ background: '#e8d9ff', color: '#7e57c2', padding: '10px', borderRadius: '30px', flex: 1, border: '1px solid #7e57c2', cursor: 'pointer', fontWeight: 'bold' }}>Cancel</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
                
                {showRatingModal && (
                    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2000 }}>
                        <div style={{ background: 'white', maxWidth: '450px', width: '90%', borderRadius: '24px', padding: '30px', textAlign: 'center' }}>
                            <h3>⭐ Rate Our Service</h3>
                            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', fontSize: '2.5rem', margin: '20px 0' }}>
                                {[1,2,3,4,5].map(star => (
                                    <span key={star} onClick={() => setNewRatingStars(star)} style={{ cursor: 'pointer', color: star <= newRatingStars ? '#ffc107' : '#ddd' }}>★</span>
                                ))}
                            </div>
                            <textarea placeholder="Your feedback (optional)" value={newRatingComment} onChange={e => setNewRatingComment(e.target.value)} rows="3" style={{ width: '100%', padding: '10px', borderRadius: '12px', border: '1px solid #ccc', marginBottom: '20px' }}></textarea>
                            <div style={{ display: 'flex', gap: '12px' }}>
                                <button onClick={submitRating} style={{ background: 'linear-gradient(135deg, #9b59b6, #7e57c2)', color: 'white', padding: '12px', borderRadius: '30px', flex: 1, border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>Submit</button>
                                <button onClick={() => setShowRatingModal(false)} style={{ background: '#e8d9ff', color: '#7e57c2', padding: '12px', borderRadius: '30px', flex: 1, border: '1px solid #7e57c2', cursor: 'pointer', fontWeight: 'bold' }}>Cancel</button>
                            </div>
                        </div>
                    </div>
                )}
                
                {isAdmin && view === 'admin-dashboard' && (
                    <div style={{ background: 'white', padding: '40px', borderRadius: '25px', textAlign: 'center' }}>
                        <h2 style={{ color: '#7e57c2' }}>👑 Admin Dashboard</h2>
                        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '20px' }}>
                            <button onClick={() => setView('view-bookings')} style={{ padding: '15px 25px', borderRadius: '40px', background: 'linear-gradient(135deg, #9b59b6, #7e57c2)', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>📋 Manage Appointments</button>
                            <button onClick={() => setView('admin-inventory')} style={{ padding: '15px 25px', borderRadius: '40px', background: 'linear-gradient(135deg, #7e57c2, #6b3fa0)', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>📦 Inventory Manager</button>
                            <button onClick={() => setView('transaction-logs')} style={{ padding: '15px 25px', borderRadius: '40px', background: 'linear-gradient(135deg, #e84393, #fd79a8)', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>📜 Transaction Logs</button>
                            <button onClick={() => setView('view-ratings')} style={{ padding: '15px 25px', borderRadius: '40px', background: 'linear-gradient(135deg, #f1c40f, #e67e22)', color: '#2c3e50', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>⭐ Ratings</button>
                        </div>
                    </div>
                )}
                
                {isAdmin && view === 'view-bookings' && (
                    <div style={{ background: 'white', padding: '30px', borderRadius: '20px', overflowX: 'auto' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                            <h3>Appointments</h3>
                            <button onClick={() => setView('admin-dashboard')} style={{ padding: '8px 20px', background: 'linear-gradient(135deg, #9b59b6, #7e57c2)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>Back</button>
                        </div>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead style={{ background: '#f0e6ff' }}>
                                <tr><th style={{ padding: '12px' }}>Customer</th><th>Service</th><th>Price</th><th>Time</th><th>Address</th><th>Status</th><th>Action</th></tr></thead>
                            <tbody>
                                {bookingsList.map(b => (
                                    <tr key={b.id} style={{ textAlign: 'center', borderBottom: '1px solid #eee' }}>
                                        <td style={{ padding: '12px' }}>{b.customer}</td>
                                        <td>{b.service}</td>
                                        <td>₱{b.price}</td>
                                        <td>{b.time}</td>
                                        <td>{b.address}</td>
                                        <td><span style={{ color: b.status === 'Accepted' ? 'green' : b.status === 'Cancelled' ? 'red' : 'orange' }}>{b.status}</span></td>
                                        <td>
                                            <select value={b.status} onChange={(e) => updateBookingStatus(b.id, e.target.value)} style={{ padding: '6px', borderRadius: '6px', border: '1px solid #7e57c2' }}>
                                                <option>Pending</option><option>Accepted</option><option>Cancelled</option>
                                            </select>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                
                {/* INVENTORY MANAGEMENT - Like the image format */}
                {isAdmin && view === 'admin-inventory' && (
                    <div style={{ background: 'white', padding: '30px', borderRadius: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '15px' }}>
                            <h3>📦 Inventory Management</h3>
                            <button onClick={() => setView('admin-dashboard')} style={{ padding: '8px 20px', background: 'linear-gradient(135deg, #9b59b6, #7e57c2)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>Back</button>
                        </div>
                        
                        {/* System Analytics */}
                        <div style={{ background: '#f0ebff', borderRadius: '16px', padding: '20px', marginBottom: '25px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', textAlign: 'center' }}>
                            <div style={{ flex: 1, minWidth: '150px' }}>
                                <div style={{ fontSize: '2rem' }}>📦</div>
                                <div><strong>Total Products</strong></div>
                                <div style={{ fontSize: '1.5rem', color: '#7e57c2', fontWeight: 'bold' }}>{totalProducts}</div>
                            </div>
                            <div style={{ flex: 1, minWidth: '150px' }}>
                                <div style={{ fontSize: '2rem' }}>⚠️</div>
                                <div><strong>Low Stock Alerts</strong></div>
                                <div style={{ fontSize: '1.5rem', color: lowStockCount > 0 ? '#e67e22' : '#27ae60', fontWeight: 'bold' }}>{lowStockCount}</div>
                            </div>
                            <div style={{ flex: 1, minWidth: '150px' }}>
                                <div style={{ fontSize: '2rem' }}>💰</div>
                                <div><strong>Total Asset Value</strong></div>
                                <div style={{ fontSize: '1.5rem', color: '#7e57c2', fontWeight: 'bold' }}>₱{totalAssetValue.toLocaleString()}</div>
                            </div>
                        </div>
                        
                        {/* Search Bar */}
                        <div style={{ marginBottom: '20px' }}>
                            <input 
                                type="text" 
                                placeholder="🔍 Search by Item Name or ID..." 
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #ddd', fontSize: '1rem' }}
                            />
                        </div>
                        
                        {/* Inventory Table */}
                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead style={{ background: '#f0e6ff' }}>
                                    <tr>
                                        <th style={{ padding: '12px', textAlign: 'left' }}>Item ID / Name</th>
                                        <th style={{ padding: '12px', textAlign: 'left' }}>Category</th>
                                        <th style={{ padding: '12px', textAlign: 'center' }}>Stock Level</th>
                                        <th style={{ padding: '12px', textAlign: 'right' }}>Price</th>
                                        <th style={{ padding: '12px', textAlign: 'center' }}>Quick Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredInventory.map(item => (
                                        <tr key={item.id} style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '12px' }}>
                                                <strong>{item.name}</strong><br />
                                                <span style={{ fontSize: '0.8rem', color: '#8b6bb3' }}>{item.id}</span>
                                            </td>
                                            <td style={{ padding: '12px' }}>{item.category}</td>
                                            <td style={{ padding: '12px', textAlign: 'center' }}>
                                                <span style={{ 
                                                    fontWeight: 'bold', 
                                                    color: item.stock <= item.lowStockThreshold ? '#e67e22' : '#27ae60',
                                                    background: item.stock <= item.lowStockThreshold ? '#fff3e0' : '#e8f5e9',
                                                    padding: '4px 12px',
                                                    borderRadius: '20px'
                                                }}>
                                                    {item.stock} units
                                                </span>
                                            </td>
                                            <td style={{ padding: '12px', textAlign: 'right', fontWeight: 'bold', color: '#9b59b6' }}>₱{item.price}</td>
                                            <td style={{ padding: '12px', textAlign: 'center' }}>
                                                <button 
                                                    onClick={() => {
                                                        const qty = prompt(`Enter quantity to add to ${item.name}:`, "10");
                                                        if (qty) addStock(item.id, qty);
                                                    }}
                                                    style={{ background: '#7e57c2', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '8px', cursor: 'pointer' }}
                                                >
                                                    ➕ Add Stock
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        
                        {filteredInventory.length === 0 && (
                            <p style={{ textAlign: 'center', padding: '40px', color: '#888' }}>No items found</p>
                        )}
                    </div>
                )}
                
                {/* Transaction Logs - Like the image format */}
                {isAdmin && view === 'transaction-logs' && (
                    <div style={{ background: 'white', padding: '30px', borderRadius: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '15px' }}>
                            <h3>📜 System Transaction Logs</h3>
                            <button onClick={() => setView('admin-dashboard')} style={{ padding: '8px 20px', background: 'linear-gradient(135deg, #9b59b6, #7e57c2)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>Back</button>
                        </div>
                        
                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead style={{ background: '#f0e6ff' }}>
                                    <tr>
                                        <th style={{ padding: '12px', textAlign: 'left' }}>Date & Time</th>
                                        <th style={{ padding: '12px', textAlign: 'left' }}>Action Type</th>
                                        <th style={{ padding: '12px', textAlign: 'left' }}>Item Details</th>
                                        <th style={{ padding: '12px', textAlign: 'center' }}>Quantity</th>
                                        <th style={{ padding: '12px', textAlign: 'left' }}>Performed By</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {transactionLogs.map(log => (
                                        <tr key={log.id} style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '12px' }}>{log.date}</td>
                                            <td style={{ padding: '12px' }}>
                                                <span style={{ 
                                                    background: log.action === 'STOCK IN' ? '#e8f5e9' : '#ffebee',
                                                    color: log.action === 'STOCK IN' ? '#27ae60' : '#e74c3c',
                                                    padding: '4px 12px',
                                                    borderRadius: '20px',
                                                    fontWeight: 'bold'
                                                }}>
                                                    {log.action}
                                                </span>
                                            </td>
                                            <td style={{ padding: '12px' }}>{log.item}</td>
                                            <td style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold', color: log.quantity.startsWith('+') ? '#27ae60' : '#e74c3c' }}>{log.quantity}</td>
                                            <td style={{ padding: '12px' }}>{log.performedBy}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        
                        {transactionLogs.length === 0 && (
                            <p style={{ textAlign: 'center', padding: '40px', color: '#888' }}>No transaction logs yet</p>
                        )}
                    </div>
                )}
                
                {isAdmin && view === 'view-ratings' && (
                    <div style={{ background: 'white', padding: '30px', borderRadius: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                            <h3>⭐ Customer Ratings</h3>
                            <button onClick={() => setView('admin-dashboard')} style={{ padding: '8px 20px', background: 'linear-gradient(135deg, #9b59b6, #7e57c2)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>Back</button>
                        </div>
                        {ratingsList.length === 0 ? <p style={{ textAlign: 'center', padding: '40px' }}>No ratings yet.</p> : ratingsList.map(r => (
                            <div key={r.id} style={{ background: '#f9f9ff', borderRadius: '15px', padding: '15px', marginBottom: '10px' }}>
                                <div><strong>{r.customerName}</strong> rated {Array(r.stars).fill('⭐').join('')} ({r.stars}/5)</div>
                                <div>"{r.comment || 'No comment'}"</div>
                                <div style={{ fontSize: '0.7rem', color: '#999' }}>{r.date}</div>
                            </div>
                        ))}
                    </div>
                )}
                
                {!isAdmin && view === 'categories' && isLoggedIn && (
                    <div>
                        <h2 style={{ textAlign: 'center', color: '#7e57c2' }}>Our Services</h2>
                        <div style={{ marginBottom: '30px', background: '#fff3e0', padding: '15px', borderRadius: '25px' }}>
                            <h4>📍 Your Address (Bulan area)</h4>
                            <input type="text" value={bookingAddress} onChange={(e) => setBookingAddress(e.target.value)} placeholder="e.g., Bulan, Sorsogon" style={{ width: '100%', padding: '12px', borderRadius: '40px', border: '1px solid #ccc' }} />
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', flexWrap: 'wrap' }}>
                            {Object.keys(menuData).map(cat => (
                                <div key={cat} style={{ background: 'white', padding: '40px', borderRadius: '30px', width: '250px', textAlign: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                                    <div style={{ fontSize: '4rem' }}>{menuData[cat].icon}</div>
                                    <h3>{cat}</h3>
                                    <button onClick={() => { setSelectedCategory(cat); setView('sub-options'); }} style={{ background: 'linear-gradient(135deg, #9b59b6, #7e57c2)', color: 'white', border: 'none', padding: '12px 25px', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold' }}>View Options →</button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                
                {!isAdmin && view === 'sub-options' && selectedCategory && (
                    <div>
                        <button onClick={() => { setView('categories'); setSelectedCategory(null); }} style={{ marginBottom: '20px', padding: '10px 20px', background: 'linear-gradient(135deg, #9b59b6, #7e57c2)', color: 'white', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>← Back</button>
                        <h2>{selectedCategory}</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px,1fr))', gap: '20px' }}>
                            {menuData[selectedCategory].options.map((opt, i) => (
                                <div key={i} style={{ background: 'white', padding: '20px', borderRadius: '15px' }}>
                                    <h4>{opt.name}</h4>
                                    <p>₱{opt.price}</p>
                                    <button onClick={() => { setSelectedService(opt); handleProceedToTimeSelection(); }} style={{ background: 'linear-gradient(135deg, #9b59b6, #7e57c2)', color: 'white', padding: '10px', width: '100%', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Select Time →</button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                
                {!isAdmin && view === 'select-time' && selectedService && (
                    <div style={{ background: 'white', padding: '30px', borderRadius: '25px', maxWidth: '600px', margin: 'auto' }}>
                        <h2>Select Time Slot</h2>
                        <p><strong>{selectedService.name}</strong> - ₱{selectedService.price}</p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '10px' }}>
                            {timeSlots.map(slot => (
                                <button key={slot} onClick={() => handleFinalBooking(slot)} style={{ padding: '12px', border: '2px solid #7e57c2', borderRadius: '8px', background: 'white', cursor: 'pointer', fontWeight: 'bold', color: '#7e57c2' }}>{slot}</button>
                            ))}
                        </div>
                        <button onClick={() => setView('sub-options')} style={{ marginTop: '20px', width: '100%', padding: '10px', background: '#e8d9ff', color: '#7e57c2', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Cancel</button>
                    </div>
                )}
                
                {view === 'login' && !isLoggedIn && (
                    <div style={{ maxWidth: '400px', margin: '0 auto', background: 'white', padding: '40px', borderRadius: '20px', boxShadow: '0 10px 30px rgba(126,87,194,0.15)' }}>
                        <h2 style={{ textAlign: 'center', color: '#7e57c2' }}>🔐 Login</h2>
                        <form onSubmit={handleLoginSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
                            <input type="text" placeholder="Username" value={credentials.username} onChange={(e) => setCredentials({...credentials, username: e.target.value})} style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }} />
                            <input type="password" placeholder="Password" value={credentials.password} onChange={(e) => setCredentials({...credentials, password: e.target.value})} style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }} />
                            <button type="submit" style={{ background: 'linear-gradient(135deg, #9b59b6, #7e57c2)', color: 'white', padding: '12px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem' }}>Sign In</button>
                        </form>
                        <div style={{ marginTop: '20px', padding: '15px', background: '#f0e6ff', borderRadius: '8px', fontSize: '0.85rem' }}>
                            <p><strong>Demo Accounts:</strong></p>
                            <p>👤 Customer: Shamel Joy G. Fugio (any password)</p>
                            <p>👤 Customer: Vanessa Jhane G. Guda (any password)</p>
                            <p>👤 Customer: Princess Mae G. Morata (any password)</p>
                            <p>👑 Admin: admin@poise.com / admin123</p>
                        </div>
                        <div style={{ textAlign: 'center', marginTop: '15px' }}>
                            <p>Don't have an account? <button onClick={() => setShowSignup(true)} style={{ background: 'none', border: 'none', color: '#9b59b6', fontWeight: 'bold', cursor: 'pointer' }}>Sign Up</button></p>
                        </div>
                    </div>
                )}
                
                {!isLoggedIn && view !== 'login' && !showLanding && (
                    <div style={{ textAlign: 'center', padding: '60px 20px', background: 'white', borderRadius: '20px', boxShadow: '0 5px 20px rgba(126,87,194,0.1)' }}>
                        <div style={{ fontSize: '4rem', marginBottom: '20px' }}>💈</div>
                        <h2 style={{ color: '#7e57c2', marginBottom: '15px' }}>Welcome to Poise Hair Center</h2>
                        <p style={{ fontSize: '1.1rem', marginBottom: '30px', color: '#6b3fa0' }}>Please login or sign up to book an appointment</p>
                        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <button onClick={() => setView('login')} style={{ background: 'linear-gradient(135deg, #9b59b6, #7e57c2)', color: 'white', padding: '12px 30px', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem' }}>Login Now →</button>
                            <button onClick={() => setShowSignup(true)} style={{ background: 'transparent', color: '#7e57c2', padding: '12px 30px', border: '2px solid #7e57c2', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem' }}>Sign Up</button>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default App;