import React, { useEffect, useRef, useState } from 'react'
import './landing-page.css'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faAward, faBars, faBolt, faChartLine, faCircleCheck, faComments, faGlobe, faHeart, faPlay, faShield, faStar, faWandMagicSparkles } from '@fortawesome/free-solid-svg-icons';
import {faSquareXTwitter, faFacebook, faSquareFacebook, faTwitter, faFacebookSquare, faTwitterSquare, faLinkedin} from '@fortawesome/free-brands-svg-icons'

function LandingPage() {
    const navMenuRef = useRef(null);
    const mobileMenuToggleRef = useRef(null);
    const headerRef = useRef(null);
    const headerContentRef = useRef(null);
    const heroSectionRef = useRef(null);
    const heroBgPatternRef = useRef(null);
    const [navMenuVisible, setNavMenuVisible] = useState(false);
  
    useEffect(() => {
      // Smooth scrolling for anchor links inside the component
      const navLinks = document.querySelectorAll('a[href^="#"]');
      const handleNavClick = (e) => {
        e.preventDefault();
        const targetId = e.currentTarget.getAttribute('href');
        const targetSection = document.querySelector(targetId);
  
        if (targetSection) {
          const headerHeight = 100; // Account for floating header
          const targetPosition = targetSection.offsetTop - headerHeight;
  
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth',
          });
        }
      };
      navLinks.forEach((link) => link.addEventListener('click', handleNavClick));
  
      // Header background opacity on scroll
      const handleScroll = () => {
        const scrolled = window.pageYOffset;
        const opacity = Math.min(scrolled / 100, 1);
  
        if (headerContentRef.current) {
          if (scrolled > 50) {
            headerContentRef.current.style.background = `rgba(255, 255, 255, ${0.9 + opacity * 0.1})`;
            headerContentRef.current.style.boxShadow = `0 10px 25px rgba(0, 0, 0, ${0.1 + opacity * 0.1})`;
          } else {
            headerContentRef.current.style.background = 'rgba(255, 255, 255, 0.8)';
            headerContentRef.current.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.1)';
          }
        }
  
        // Parallax effect for hero background
        if (heroBgPatternRef.current) {
          const rate = scrolled * -0.5;
          heroBgPatternRef.current.style.transform = `translateY(${rate}px)`;
        }
      };
  
      window.addEventListener('scroll', handleScroll);
  
      // Intersection Observer for animations (feature cards, process steps, testimonial cards)
      const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      };
  
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }
        });
      }, observerOptions);
  
      const animateElements = document.querySelectorAll('.feature-card, .process-step, .testimonial-card');
      animateElements.forEach((el) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
      });
  
      // Stats counter animation
      const statNumbers = document.querySelectorAll('.stat-number');
  
      const animateCounter = (element, target) => {
        const increment = target / 100;
        let current = 0;
  
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
  
          if (target.toString().includes('K')) {
            element.textContent = Math.floor(current) + 'K+';
          } else if (target.toString().includes('★')) {
            element.textContent = current.toFixed(1) + '★';
          } else {
            element.textContent = Math.floor(current) + '+';
          }
        }, 20);
      };
  
      const statsObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const text = entry.target.textContent;
              let target;
  
              if (text.includes('15K')) target = 15;
              else if (text.includes('100K')) target = 100;
              else if (text.includes('4.9')) target = 4.9;
  
              if (target) {
                animateCounter(entry.target, target);
                statsObserver.unobserve(entry.target);
              }
            }
          });
        },
        { threshold: 0.5 }
      );
  
      statNumbers.forEach((stat) => {
        statsObserver.observe(stat);
      });
  
      // Button ripple effect handler
      const buttons = document.querySelectorAll('button');
      const handleButtonClick = (e) => {
        const button = e.currentTarget;
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
  
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.3)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s linear';
        ripple.style.pointerEvents = 'none';
  
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
  
        setTimeout(() => {
          ripple.remove();
        }, 600);
      };
      buttons.forEach((btn) => btn.addEventListener('click', handleButtonClick));
  
      // Add CSS for ripple animation once
      const style = document.createElement('style');
      style.textContent = `
        @keyframes ripple {
          to {
            transform: scale(4);
            opacity: 0;
          }
        }
      `;
      document.head.appendChild(style);
  
      // Lazy loading images
      const images = document.querySelectorAll('img[data-src]');
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            imageObserver.unobserve(img);
          }
        });
      });
  
      images.forEach((img) => imageObserver.observe(img));
  
      // Cleanup function
      return () => {
        navLinks.forEach((link) => link.removeEventListener('click', handleNavClick));
        window.removeEventListener('scroll', handleScroll);
        buttons.forEach((btn) => btn.removeEventListener('click', handleButtonClick));
        observer.disconnect();
        statsObserver.disconnect();
        imageObserver.disconnect();
        if (style.parentNode) style.parentNode.removeChild(style);
      };
    }, []);
  
    // Mobile menu toggle handler
    const toggleMobileMenu = () => {
      setNavMenuVisible((visible) => !visible);
    };
  
    // Effect to apply mobile menu styles dynamically based on navMenuVisible state
    useEffect(() => {
      const navMenu = navMenuRef.current;
      if (!navMenu) return;
  
      if (navMenuVisible) {
        navMenu.style.display = 'flex';
        navMenu.style.position = 'absolute';
        navMenu.style.top = '100%';
        navMenu.style.left = '0';
        navMenu.style.right = '0';
        navMenu.style.background = 'white';
        navMenu.style.flexDirection = 'column';
        navMenu.style.padding = '1rem';
        navMenu.style.borderRadius = '0 0 1rem 1rem';
        navMenu.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.1)';
        navMenu.style.gap = '1rem';
      } else {
        navMenu.style.display = 'none';
        // Reset other styles if needed
        navMenu.style.position = '';
        navMenu.style.top = '';
        navMenu.style.left = '';
        navMenu.style.right = '';
        navMenu.style.background = '';
        navMenu.style.flexDirection = '';
        navMenu.style.padding = '';
        navMenu.style.borderRadius = '';
        navMenu.style.boxShadow = '';
        navMenu.style.gap = '';
      }
    }, [navMenuVisible]);
  return (
    <div>
       <header className="floating-header" ref={headerRef}>
        <div className="header-content" ref={headerContentRef}>
            <div className="logo">
                <img src="/images/logo/Kraftsland_logo_text.png" alt="Kraftsland" className="logo-img" />
            </div>
            
     

<nav className="nav-menu">
  <Link to="/#discover" className="nav-link">Discover</Link>
  <Link to="/#artisans" className="nav-link">Artisans</Link>
  <Link to="/#showcase" className="nav-link">Showcase</Link>
  <Link to="/#community" className="nav-link">Community</Link>
</nav>

<nav className="nav-menu" ref={navMenuRef} style={{ display: 'none' }}>
  <Link to="/#discover" className="nav-link">Discover</Link>
  <Link to="/#artisans" className="nav-link">Artisans</Link>
  <Link to="/#showcase" className="nav-link">Showcase</Link>
  <Link to="/#community" className="nav-link">Community</Link>
</nav>


            <div className="header-actions">
                <Link className="btn-ghost" to="/login">Login</Link>
                <Link className="btn-primary" to="/register">Join Now</Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button className="mobile-menu-toggle" ref={mobileMenuToggleRef}
            onClick={toggleMobileMenu}
            aria-label="Toggle navigation menu">
                <FontAwesomeIcon icon={faBars} />
            </button>
        </div>
    </header>

    {/* Hero Section */}
    <section className="hero-section" ref={heroSectionRef}>
        <div className="hero-bg-pattern" ref={heroBgPatternRef}></div>
        
        <div className="container">
            <div className="hero-content">
                <div className="hero-badge">
                <FontAwesomeIcon icon={faWandMagicSparkles} />
                    Where Creativity Meets Craftsmanship
                </div>

                <h1 className="hero-title">
                    Discover Amazing
                    <span className="hero-title-accent">Artisan Talent</span>
                </h1>

                <p className="hero-description">
                    Connect with skilled craftspeople from around the world. Transform your ideas into beautiful, 
                    handcrafted masterpieces with our curated network of talented artisans.
                </p>

                <div className="hero-actions">
                    <button className="btn-primary-large">
                        Explore Artisans
                        <FontAwesomeIcon icon={faArrowRight} />
                    </button>
                    
                    <button className="btn-outline-large">
                    <FontAwesomeIcon icon={faPlay} />
                        Watch Demo
                    </button>
                </div>

                {/* Stats */}
                <div className="hero-stats">
                    <div className="stat-item">
                        <div className="stat-number">15K+</div>
                        <div className="stat-label">Master Artisans</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-number">100K+</div>
                        <div className="stat-label">Happy Clients</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-number">4.9★</div>
                        <div className="stat-label">Satisfaction</div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    {/* Dashboard Preview*/}
    <section className="dashboard-section">
        <div className="container">
            <div className="dashboard-preview">
                <div className="dashboard-glow"></div>
                <div className="dashboard-frame">
                    <img src="/images/landing-page/la_image.png" alt="Kraftsland Platform" className="dashboard-img" />
                </div>
                
                {/* Floating Elements */}
                <div className="floating-card floating-card-left">
                    <div className="floating-card-icon orange">
                    <FontAwesomeIcon icon={faAward} />
                    </div>
                    <div className="floating-card-content">
                        <div className="floating-card-title">Premium Access</div>
                        <div className="floating-card-subtitle">Exclusive features</div>
                    </div>
                </div>

                <div className="floating-card floating-card-right">
                    <div className="floating-card-icon green">
                    <FontAwesomeIcon icon={faChartLine} />
                    </div>
                    <div className="floating-card-content">
                        <div className="floating-card-title">Growing Fast</div>
                        <div className="floating-card-subtitle">+200% this year</div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    {/* Features Grid */}
    <section id="discover" className="features-section">
        <div className="container">
            <div className="section-header">
                <h2 className="section-title">
                    Why Creators Choose 
                    <span className="text-accent">Kraftsland</span>
                </h2>
                <p className="section-description">
                    Everything you need to bring your creative projects to life
                </p>
            </div>

            <div className="features-grid">
                <div className="feature-card orange-gradient">
                    <div className="feature-icon orange">
                    <FontAwesomeIcon icon={faGlobe} />
                    </div>
                    <div className="feature-content">
                        <h3 className="feature-title">Global Network</h3>
                        <p className="feature-description">
                            Access thousands of verified artisans from every corner of the world, each bringing unique skills and cultural perspectives.
                        </p>
                    </div>
                    <div className="feature-link orange">
                        Explore Network <FontAwesomeIcon icon={faArrowRight} />
                    </div>
                </div>

                <div className="feature-card blue-gradient">
                    <div className="feature-icon blue">
                    <FontAwesomeIcon icon={faShield} />
                    </div>
                    <div className="feature-content">
                        <h3 className="feature-title">Secure Platform</h3>
                        <p className="feature-description">
                            Protected payments, verified profiles, and quality guarantees ensure your projects are safe and successful.
                        </p>
                    </div>
                    <div className="feature-link blue">
                        Learn More <FontAwesomeIcon icon={faArrowRight} />
                    </div>
                </div>

                <div className="feature-card purple-gradient">
                    <div className="feature-icon purple">
                    <FontAwesomeIcon icon={faBolt} />
                    </div>
                    <div className="feature-content">
                        <h3 className="feature-title">Fast Matching</h3>
                        <p className="feature-description">
                            Our AI-powered system connects you with the perfect artisan for your project in minutes, not days.
                        </p>
                    </div>
                    <div className="feature-link purple">
                        Try Now <FontAwesomeIcon icon={faArrowRight} />
                    </div>
                </div>
            </div>
        </div>
    </section>

    {/* Process Section */}
    <section className="process-section">
        <div className="container">
            <div className="section-header">
                <h2 className="section-title">Simple Process,</h2>
                <h2 className="section-title-accent">Amazing Results</h2>
            </div>

            <div className="process-container">
                <div className="process-line"></div>
                
                <div className="process-steps">
                    <div className="process-step">
                        <div className="process-icon orange">
                        <FontAwesomeIcon icon={faComments} />
                            <div className="process-number">01</div>
                        </div>
                        <div className="process-content">
                            <h3 className="process-title">Share Your Vision</h3>
                            <p className="process-description">
                                Tell us about your project, style preferences, and budget. Our platform will understand your needs.
                            </p>
                        </div>
                    </div>

                    <div className="process-step">
                        <div className="process-icon pink">
                        <FontAwesomeIcon icon={faHeart} />
                            <div className="process-number">02</div>
                        </div>
                        <div className="process-content">
                            <h3 className="process-title">Get Matched</h3>
                            <p className="process-description">
                                Receive curated proposals from artisans who specialize in your type of project and aesthetic.
                            </p>
                        </div>
                    </div>

                    <div className="process-step">
                        <div className="process-icon purple">
                        <FontAwesomeIcon icon={faStar} />
                            <div className="process-number">03</div>
                        </div>
                        <div className="process-content">
                            <h3 className="process-title">Create Together</h3>
                            <p className="process-description">
                                Collaborate with your chosen artisan through our platform to bring your vision to life perfectly.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    {/* Social Proof */}
    <section className="testimonials-section">
        <div className="container">
            <div className="section-header">
                <h2 className="section-title">Trusted by Creators Worldwide</h2>
                <p className="section-description">Join thousands who've brought their ideas to life</p>
            </div>

            <div className="testimonials-grid">
                <div className="testimonial-card">
                    <div className="testimonial-rating">
                    <FontAwesomeIcon icon={faStar} />
                    <FontAwesomeIcon icon={faStar} />
                    <FontAwesomeIcon icon={faStar} />
                    <FontAwesomeIcon icon={faStar} />
                    <FontAwesomeIcon icon={faStar} />
                    </div>
                    <p className="testimonial-quote">
                        "Found the perfect woodworker for my custom furniture. The quality exceeded all expectations!"
                    </p>
                    <div className="testimonial-author">
                        <div className="author-name">Sarah Martins</div>
                        <div className="author-role">Interior Designer</div>
                    </div>
                </div>

                <div className="testimonial-card">
                    <div className="testimonial-rating">
                    <FontAwesomeIcon icon={faStar} />
                    <FontAwesomeIcon icon={faStar} />
                    <FontAwesomeIcon icon={faStar} />
                    <FontAwesomeIcon icon={faStar} />
                    <FontAwesomeIcon icon={faStar} />

                    </div>
                    <p className="testimonial-quote">
                        "Kraftsland connected me with an amazing textile artist. My vision became reality beautifully."
                    </p>
                    <div className="testimonial-author">
                        <div className="author-name">Marcus Davis</div>
                        <div className="author-role">Fashion Entrepreneur</div>
                    </div>
                </div>

                <div className="testimonial-card">
                    <div className="testimonial-rating">
                       <FontAwesomeIcon icon={faStar} />
                       <FontAwesomeIcon icon={faStar} />
                       <FontAwesomeIcon icon={faStar} />
                       <FontAwesomeIcon icon={faStar} />
                       <FontAwesomeIcon icon={faStar} />
                    </div>
                    <p className="testimonial-quote">
                        "The platform made it so easy to find skilled metalworkers. Highly recommend for any project!"
                    </p>
                    <div className="testimonial-author">
                        <div className="author-name">Emma Thompson</div>
                        <div className="author-role">Architect</div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    {/* CTA Section */}
    <section className="cta-section">
        <div className="cta-pattern"></div>
        
        <div className="container">
            <div className="cta-content">
                <h2 className="cta-title">
                    Ready to Create Something 
                    <span className="cta-title-accent">Extraordinary?</span>
                </h2>
                
                <p className="cta-description">
                    Join our community of creators and artisans. Start your next project today and experience 
                    the magic of handcrafted excellence.
                </p>

                <div className="cta-actions">
                    <button className="btn-primary-large">
                        Start Your Project
                        <FontAwesomeIcon icon={faArrowRight} />
                    </button>
                    
                    <button className="btn-outline-large-dark">
                        Become an Artisan
                    </button>
                </div>

                <div className="cta-features">
                    <div className="cta-feature">
                    <FontAwesomeIcon icon={faCircleCheck} />
                        <span>Free to join</span>
                    </div>
                    <div className="cta-feature">
                    <FontAwesomeIcon icon={faCircleCheck} />
                        <span>Secure payments</span>
                    </div>
                    <div className="cta-feature">
                    <FontAwesomeIcon icon={faCircleCheck} />
                        <span>Quality guaranteed</span>
                    </div>
                </div>
            </div>
        </div>
    </section>

    {/* Footer */}
    <footer className="landing-footer">
        <div className="container">
            <div className="landing-footer-content">
                <div className="landing-footer-brand">
                    <img src="/images/logo/Kraftsland_logo_text.png" alt="Kraftsland" className="landing-footer-logo" />
                    <p className="landing-footer-description">
                        Connecting creative minds with skilled artisans to bring extraordinary projects to life.
                    </p>
                    <div className="social-links">
  <Link to="/facebook" className="social-link"><FontAwesomeIcon icon={faFacebookSquare} /></Link>
  <Link to="/twitter" className="social-link"><FontAwesomeIcon icon={faTwitterSquare } /></Link>
  <Link to="/linkedin" className="social-link"><FontAwesomeIcon icon={faLinkedin} /></Link>
</div>
                </div>

                <div className="landing-footer-column">
                    <h4 className="landing-footer-title">Discover</h4>
                    <ul className="landing-footer-links">
  <li><Link to="/find-artisans">Find Artisans</Link></li>
  <li><Link to="/browse-projects">Browse Projects</Link></li>
  <li><Link to="/categories">Categories</Link></li>
  <li><Link to="/featured-work">Featured Work</Link></li>
</ul>
                </div>

                <div className="landing-footer-column">
                    <h4 className="landing-footer-title">Resources</h4>
                    <ul className="landing-footer-links">
  <li><Link to="/help-center">Help Center</Link></li>
  <li><Link to="/community">Community</Link></li>
  <li><Link to="/blog">Blog</Link></li>
  <li><Link to="/success-stories">Success Stories</Link></li>
</ul>
                </div>

                <div className="landing-footer-column">
                    <h4 className="landing-footer-title">Company</h4>
                    <ul className="landing-footer-links">
  <li><Link to="/about">About Us</Link></li>
  <li><Link to="/careers">Careers</Link></li>
  <li><Link to="/press">Press</Link></li>
  <li><Link to="/contact">Contact</Link></li>
</ul>
                </div>
            </div>

            <div className="landing-footer-bottom">
                <p className="landing-footer-copyright">&copy; 2025 Kraftsland. All rights reserved.</p>
                <div className="landing-footer-legal">
  <Link to="/privacy-policy">Privacy Policy</Link>
  <Link to="/terms-of-service">Terms of Service</Link>
  <Link to="/cookie-policy">Cookie Policy</Link>
</div>
            </div>
        </div>
    </footer>

    </div>
  )
}

export default LandingPage
