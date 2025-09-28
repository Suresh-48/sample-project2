import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaPills,
  FaHeartbeat,
  FaMicroscope,
  FaGlobe,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowRight,
  FaShieldAlt,
  FaAward,
  FaUsers,
  FaLeaf,
  FaBars,
  FaTimes,
  FaStar,
  FaQuoteLeft,
} from "react-icons/fa";
import "./App.css";

import banner1 from "./assets/images/banner1.jpg";
import banner2 from "./assets/images/banner2.jpg";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [activeFilter, setActiveFilter] = useState("all");
  const [currentBanner, setCurrentBanner] = useState(0);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const parallax = document.querySelectorAll(".parallax");
      const speed = 0.5;

      parallax.forEach((element) => {
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Banner images array
  const bannerImages = [banner1, banner2];

  // Auto-rotate banners
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % bannerImages.length);
    }, 4000); // Change every 4 seconds

    return () => clearInterval(interval);
  }, [bannerImages.length]);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, []);

  // Testimonials data
  const testimonials = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      role: "Chief Medical Officer",
      hospital: "City General Hospital",
      image: "/src/assets/products/1.jpg",
      rating: 5,
      text: "Agar Agar Pharma has revolutionized our pharmaceutical supply chain. Their commitment to quality and affordability has made advanced healthcare accessible to our patients.",
      experience: "15 years in healthcare",
      location: "New York, USA",
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      role: "Pharmacist",
      hospital: "MediCare Pharmacy",
      image: "/src/assets/products/1.jpg",
      rating: 5,
      text: "The international standard quality of their products is exceptional. We trust Agar Agar Pharma for all our pharmaceutical needs.",
      experience: "12 years in pharmacy",
      location: "California, USA",
    },
    {
      id: 3,
      name: "Dr. Emily Rodriguez",
      role: "Hospital Administrator",
      hospital: "Health Plus Medical Center",
      image: "/src/assets/products/1.jpg",
      rating: 5,
      text: "Their innovative approach to pharmaceutical solutions has significantly improved patient outcomes in our facility.",
      experience: "18 years in healthcare",
      location: "Texas, USA",
    },
    {
      id: 4,
      name: "Dr. James Wilson",
      role: "Clinical Director",
      hospital: "Metro Health Center",
      image: "/src/assets/products/1.jpg",
      rating: 5,
      text: "The reliability and consistency of Agar Agar Pharma products have made them our preferred pharmaceutical partner.",
      experience: "20 years in clinical practice",
      location: "Florida, USA",
    },
    {
      id: 5,
      name: "Dr. Lisa Thompson",
      role: "Pediatric Specialist",
      hospital: "Children's Medical Center",
      image: "/src/assets/products/1.jpg",
      rating: 5,
      text: "Their pediatric care products are outstanding. Safe, effective, and child-friendly formulations that parents trust.",
      experience: "14 years in pediatrics",
      location: "Illinois, USA",
    },
  ];

  // Products data
  const products = [
    {
      id: 4,
      name: "Diabetes Care",
      category: "Endocrinology",
      image: "/src/assets/products/1.jpg",
      description:
        "Specialized medications for diabetes management and blood sugar control.",
      features: ["Precise Dosage", "Easy Administration", "Proven Results"],
      filter: "heart",
    },
    // {
    //   id: 1,
    //   name: "Cardiovascular Solutions",
    //   category: "Heart Care",
    //  image: "/src/assets/products/1.jpg",
    //   description:
    //     "Advanced cardiovascular medications for heart health and blood pressure management.",
    //   features: ["FDA Approved", "24/7 Support", "Global Delivery"],
    //   filter: "heart",
    // },
    {
      id: 2,
      name: "Antibiotic Range",
      category: "Infection Control",
      image: "/src/assets/products/2.jpg",
      description:
        "Comprehensive antibiotic solutions for various bacterial infections and treatments.",
      features: ["Fast Acting", "High Efficacy", "Safe Usage"],
      filter: "infection",
    },
    {
      id: 3,
      name: "Pain Management",
      category: "Analgesics",
      image: "/src/assets/products/3.jpg",
      description:
        "Effective pain relief medications for acute and chronic pain management.",
      features: ["Non-Addictive", "Quick Relief", "Long Lasting"],
      filter: "pain",
    },

    {
      id: 5,
      name: "Respiratory Solutions",
      category: "Pulmonology",
      image: "/src/assets/products/4.jpg",
      description:
        "Advanced respiratory medications for asthma, COPD, and breathing disorders.",
      features: [
        "Inhaler Technology",
        "Portable Design",
        "Effective Treatment",
      ],
      filter: "infection",
    },
    {
      id: 6,
      name: "Pediatric Care",
      category: "Children Medicine",
      image: "/src/assets/products/5.jpg",
      description:
        "Safe and effective medications specifically formulated for children and infants.",
      features: ["Child Safe", "Tasty Flavors", "Easy Dosage"],
      filter: "pain",
    },
  ];

  // Filter products based on active filter
  const filteredProducts =
    activeFilter === "all"
      ? products
      : products.filter((product) => product.filter === activeFilter);

  // Testimonial navigation functions
  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const goToTestimonial = (index) => {
    setCurrentTestimonial(index);
  };

  // Banner navigation functions
  const nextBanner = () => {
    setCurrentBanner((prev) => (prev + 1) % bannerImages.length);
  };

  const prevBanner = () => {
    setCurrentBanner((prev) => (prev - 1 + bannerImages.length) % bannerImages.length);
  };

  const goToBanner = (index) => {
    setCurrentBanner(index);
  };

  return (
    <div className="App">
      {/* Header */}
      <motion.header
        className="header"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="container">
          <motion.div
            className="logo"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <img src="/src/assets/logo/logo-rect.png" alt="Agar Agar Pharma" className="logo-icon" />
          </motion.div>

          <nav className={`nav ${isMenuOpen ? "nav-open" : ""}`}>
            <a
              href="#home"
              className="nav-link"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </a>
            <a
              href="#about"
              className="nav-link"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </a>
            <a
              href="#products"
              className="nav-link"
              onClick={() => setIsMenuOpen(false)}
            >
              Products
            </a>
            <a
              href="#services"
              className="nav-link"
              onClick={() => setIsMenuOpen(false)}
            >
              Services
            </a>
            <a
              href="#testimonials"
              className="nav-link"
              onClick={() => setIsMenuOpen(false)}
            >
              Testimonials
            </a>
            <a
              href="#contact"
              className="nav-link"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </a>
          </nav>

          <button
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div
          className="hero-bg parallax"
          style={{
            backgroundImage: `url(${bannerImages[currentBanner]})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            backgroundAttachment: 'fixed'
          }}
        ></div>

        {/* Banner Navigation Controls */}
        <div className="banner-controls">
          <button className="banner-nav-btn prev" onClick={prevBanner}>
            <FaArrowRight style={{ transform: 'rotate(180deg)' }} />
          </button>
          <button className="banner-nav-btn next" onClick={nextBanner}>
            <FaArrowRight />
          </button>
        </div>

        {/* Banner Indicators */}
        <div className="banner-indicators">
          {bannerImages.map((_, index) => (
            <span
              key={index}
              className={`banner-dot ${index === currentBanner ? "active" : ""}`}
              onClick={() => goToBanner(index)}
            />
          ))}
        </div>

        <div className="container">
          {/* <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Aspiring Life of Everyone from Suffer
            </motion.h1>
            <motion.p
              className="hero-subtitle"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              Delivering safe, effective, and affordable pharmaceutical
              solutions since 2022
            </motion.p>
            <motion.div
              className="hero-buttons"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
            >
              <motion.button
                className="btn btn-primary"
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 10px 30px rgba(0,123,255,0.3)",
                }}
                whileTap={{ scale: 0.95 }}
              >
                Our Products <FaArrowRight />
              </motion.button>
              <motion.button
                className="btn btn-secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Learn More
              </motion.button>
            </motion.div>
          </motion.div> */}

          <motion.div
            className="hero-image"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <div className="hero-logo">
              <img src="/src/assets/logo/logo-square.png" alt="Agar Agar Pharma" className="hero-logo-img" />
            </div>
            {/* <div className="floating-pills">
              <motion.div
                className="pill pill-1"
                animate={{
                  y: [0, -20, 0],
                  rotate: [0, 5, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <FaCapsules />
              </motion.div>
              <motion.div
                className="pill pill-2"
                animate={{
                  y: [0, 15, 0],
                  rotate: [0, -5, 0],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
              >
                <FaStethoscope />
              </motion.div>
              <motion.div
                className="pill pill-3"
                animate={{
                  y: [0, 25, 0],
                  rotate: [0, 3, 0],
                }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
              >
                <FaVial />
              </motion.div>
            </div> */}
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2>About Agar Agar Pharma</h2>
            <p>Committed to excellence in pharmaceutical innovation</p>
          </motion.div>

          <div className="about-content">
            <motion.div
              className="about-text"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3>Our Mission</h3>
              <p>
                Established in 2022, Agar Agar Pharma is committed to delivering
                safe, effective, and affordable pharmaceutical solutions. We
                focus on innovation, quality, and accessibility to improve the
                well-being of communities.
              </p>
              <p>
                With a strong dedication to excellence and patient care, we
                strive to make advanced healthcare available to all. Our passion
                is to provide affordable medicine with international standard
                quality.
              </p>
            </motion.div>

            <motion.div
              className="about-features"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="feature-grid">
                <motion.div
                  className="feature-card"
                  whileHover={{ scale: 1.05, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <FaShieldAlt className="feature-icon" />
                  <h4>Safety First</h4>
                  <p>Rigorous quality control and safety standards</p>
                </motion.div>

                <motion.div
                  className="feature-card"
                  whileHover={{ scale: 1.05, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <FaAward className="feature-icon" />
                  <h4>Excellence</h4>
                  <p>International standard quality products</p>
                </motion.div>

                <motion.div
                  className="feature-card"
                  whileHover={{ scale: 1.05, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <FaUsers className="feature-icon" />
                  <h4>Community Focus</h4>
                  <p>Improving well-being of communities</p>
                </motion.div>

                <motion.div
                  className="feature-card"
                  whileHover={{ scale: 1.05, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <FaLeaf className="feature-icon" />
                  <h4>Innovation</h4>
                  <p>Cutting-edge pharmaceutical solutions</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="products">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2>Our Products</h2>
            <p>Comprehensive pharmaceutical solutions for better healthcare</p>
          </motion.div>

          {/* Product Filter Buttons */}
          <motion.div
            className="product-filters"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <button
              className={`filter-btn ${activeFilter === "all" ? "active" : ""}`}
              onClick={() => setActiveFilter("all")}
            >
              All Products
            </button>
            <button
              className={`filter-btn ${activeFilter === "heart" ? "active" : ""
                }`}
              onClick={() => setActiveFilter("heart")}
            >
              Heart Care
            </button>
            <button
              className={`filter-btn ${activeFilter === "infection" ? "active" : ""
                }`}
              onClick={() => setActiveFilter("infection")}
            >
              Infection Control
            </button>
            <button
              className={`filter-btn ${activeFilter === "pain" ? "active" : ""
                }`}
              onClick={() => setActiveFilter("pain")}
            >
              Pain Management
            </button>
          </motion.div>

          <div className="products-grid">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                className="product-card"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, rotateY: 5 }}
              >
                <motion.div
                  className="product-image"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <img src={product.image} alt={product.name} />
                </motion.div>

                <div className="product-content">
                  <motion.div
                    className="product-category"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    {product.category}
                  </motion.div>

                  <motion.h3
                    className="product-name"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    {product.name}
                  </motion.h3>

                  <motion.p
                    className="product-description"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    {product.description}
                  </motion.p>

                  <motion.div
                    className="product-features"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    {product.features.map((feature, featureIndex) => (
                      <motion.span
                        key={featureIndex}
                        className="feature-tag"
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{
                          duration: 0.3,
                          delay: 0.7 + index * 0.1 + featureIndex * 0.1,
                        }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.1 }}
                      >
                        {feature}
                      </motion.span>
                    ))}
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View All Products Button */}
          <motion.div
            className="view-all-products"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', marginTop: '3rem' }}
          >
            <Link to="/products" className="btn btn-primary">
              View All Products <FaArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2>Our Services</h2>
            <p>Comprehensive pharmaceutical solutions for better healthcare</p>
          </motion.div>

          <div className="services-grid">
            <motion.div
              className="service-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
            >
              <div className="service-icon">
                <FaPills />
              </div>
              <h3>Pharmaceutical Manufacturing</h3>
              <p>
                High-quality pharmaceutical products manufactured with
                international standards
              </p>
            </motion.div>

            <motion.div
              className="service-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
            >
              <div className="service-icon">
                <FaMicroscope />
              </div>
              <h3>Research & Development</h3>
              <p>
                Innovative research to develop new and improved pharmaceutical
                solutions
              </p>
            </motion.div>

            <motion.div
              className="service-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
            >
              <div className="service-icon">
                <FaGlobe />
              </div>
              <h3>Global Distribution</h3>
              <p>
                Wide distribution network ensuring accessibility to communities
                worldwide
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="testimonials">
        <div className="container">
          {/* Section Header */}
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2>What Our Clients Say</h2>
            <p>Trusted by healthcare professionals worldwide</p>
          </motion.div>

          <div className="testimonials-container">
            {/* Testimonial Card */}
            <motion.div
              className="testimonial-slider"
              key={currentTestimonial}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
            >
              <div className="testimonial-card">
                <motion.div
                  className="testimonial-quote"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <FaQuoteLeft />
                </motion.div>

                <motion.p
                  className="testimonial-text"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  {testimonials[currentTestimonial].text}
                </motion.p>

                <motion.div
                  className="testimonial-rating"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  {[...Array(testimonials[currentTestimonial].rating)].map(
                    (_, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: 0.5 + i * 0.1 }}
                      >
                        <FaStar />
                      </motion.span>
                    )
                  )}
                </motion.div>

                <motion.div
                  className="testimonial-author"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  <motion.div
                    className="author-avatar"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <img
                      src={testimonials[currentTestimonial].image}
                      alt={testimonials[currentTestimonial].name}
                    />
                  </motion.div>
                  <div className="author-info">
                    <h4>{testimonials[currentTestimonial].name}</h4>
                    <p>{testimonials[currentTestimonial].role}</p>
                    <span>{testimonials[currentTestimonial].hospital}</span>
                    <div className="author-details">
                      <small>
                        {testimonials[currentTestimonial].experience}
                      </small>
                      <small>{testimonials[currentTestimonial].location}</small>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Navigation Controls */}
            <div className="testimonial-controls">
              <div className="testimonial-dots">
                {testimonials.map((_, index) => (
                  <span
                    key={index}
                    className={`dot ${index === currentTestimonial ? "active" : ""
                      }`}
                    onClick={() => goToTestimonial(index)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2>Get In Touch</h2>
            <p>Connect with us for your pharmaceutical needs</p>
          </motion.div>

          <div className="contact-content">
            <motion.div
              className="contact-info"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="contact-item">
                <FaPhone className="contact-icon" />
                <div>
                  <h4>Phone</h4>
                  <p>+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="contact-item">
                <FaEnvelope className="contact-icon" />
                <div>
                  <h4>Email</h4>
                  <p>info@agaragarpharma.com</p>
                </div>
              </div>

              <div className="contact-item">
                <FaMapMarkerAlt className="contact-icon" />
                <div>
                  <h4>Address</h4>
                  <p>123 Pharma Street, Medical City, MC 12345</p>
                </div>
              </div>
            </motion.div>

            <motion.form
              className="contact-form"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="form-group">
                <input type="text" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <input type="email" placeholder="Your Email" required />
              </div>
              <div className="form-group">
                <textarea
                  placeholder="Your Message"
                  rows="5"
                  required
                ></textarea>
              </div>
              <motion.button
                type="submit"
                className="btn btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Send Message <FaArrowRight />
              </motion.button>
            </motion.form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <motion.div
              className="footer-brand"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="logo">
                <img src="/src/assets/logo/logo-rect-caption.png" alt="Agar Agar Pharma" className="logo-icon" />
              </div>
              <p>Aspiring life of everyone from suffer</p>
            </motion.div>

            <motion.div
              className="footer-links"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4>Quick Links</h4>
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#products">Products</a>
              <a href="#services">Services</a>
              <a href="#testimonials">Testimonials</a>
              <a href="#contact">Contact</a>
            </motion.div>

            <motion.div
              className="footer-contact"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <h4>Contact Info</h4>
              <p>+1 (555) 123-4567</p>
              <p>info@agaragarpharma.com</p>
              <p>123 Pharma Street, Medical City</p>
            </motion.div>
          </div>

          <motion.div
            className="footer-bottom"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <p>&copy; 2024 Agar Agar Pharma. All rights reserved.</p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}

export default App;
