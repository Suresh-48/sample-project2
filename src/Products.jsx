import { useState } from "react";
import { motion } from "framer-motion";
import { FaPills, FaArrowLeft, FaSearch, FaFilter } from "react-icons/fa";
import "./Products.css";

function Products() {
    const [activeFilter, setActiveFilter] = useState("all");
    const [searchTerm, setSearchTerm] = useState("");

    // Products data
    const products = [
        {
            id: 1,
            name: "Cardiovascular Solutions",
            category: "Heart Care",
            image: "/src/assets/products/1.jpg",
            description: "Advanced cardiovascular medications for heart health and blood pressure management.",
            features: ["FDA Approved", "24/7 Support", "Global Delivery"],
            filter: "heart",
            price: "$29.99",
            inStock: true,
        },
        {
            id: 2,
            name: "Antibiotic Range",
            category: "Infection Control",
            image: "/src/assets/products/2.jpg",
            description: "Comprehensive antibiotic solutions for various bacterial infections and treatments.",
            features: ["Fast Acting", "High Efficacy", "Safe Usage"],
            filter: "infection",
            price: "$19.99",
            inStock: true,
        },
        {
            id: 3,
            name: "Pain Management",
            category: "Analgesics",
            image: "/src/assets/products/3.jpg",
            description: "Effective pain relief medications for acute and chronic pain management.",
            features: ["Non-Addictive", "Quick Relief", "Long Lasting"],
            filter: "pain",
            price: "$24.99",
            inStock: true,
        },
        {
            id: 4,
            name: "Diabetes Care",
            category: "Endocrinology",
            image: "/src/assets/products/4.jpg",
            description: "Specialized medications for diabetes management and blood sugar control.",
            features: ["Precise Dosage", "Easy Administration", "Proven Results"],
            filter: "heart",
            price: "$34.99",
            inStock: true,
        },
        {
            id: 5,
            name: "Respiratory Solutions",
            category: "Pulmonology",
            image: "/src/assets/products/5.jpg",
            description: "Advanced respiratory medications for asthma, COPD, and breathing disorders.",
            features: ["Inhaler Technology", "Portable Design", "Effective Treatment"],
            filter: "infection",
            price: "$39.99",
            inStock: true,
        },
        {
            id: 6,
            name: "Pediatric Care",
            category: "Children Medicine",
            image: "/src/assets/products/6.jpg",
            description: "Safe and effective medications specifically formulated for children and infants.",
            features: ["Child Safe", "Tasty Flavors", "Easy Dosage"],
            filter: "pain",
            price: "$14.99",
            inStock: true,
        },
        {
            id: 7,
            name: "Gastrointestinal Health",
            category: "Digestive Care",
            image: "/src/assets/products/7.jpg",
            description: "Comprehensive solutions for digestive health and gastrointestinal disorders.",
            features: ["Gentle Formula", "Fast Relief", "Long-term Benefits"],
            filter: "heart",
            price: "$22.99",
            inStock: true,
        },
        {
            id: 8,
            name: "Neurological Support",
            category: "Neurology",
            image: "/src/assets/products/8.jpg",
            description: "Advanced medications for neurological conditions and brain health support.",
            features: ["Clinically Tested", "Safe Formula", "Effective Results"],
            filter: "infection",
            price: "$49.99",
            inStock: true,
        },
        {
            id: 9,
            name: "Dermatological Care",
            category: "Skin Health",
            image: "/src/assets/products/9.jpg",
            description: "Specialized treatments for various skin conditions and dermatological issues.",
            features: ["Hypoallergenic", "Dermatologist Tested", "Gentle on Skin"],
            filter: "pain",
            price: "$27.99",
            inStock: true,
        },
    ];

    // Filter products based on active filter and search term
    const filteredProducts = products.filter((product) => {
        const matchesFilter = activeFilter === "all" || product.filter === activeFilter;
        const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.description.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    const goBack = () => {
        window.history.back();
    };

    return (
        <div className="products-page">
            {/* Header */}
            <motion.header
                className="products-header"
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <div className="container">
                    <div className="header-content">
                        <div className="logo">
                            <img src="/src/assets/logo/logo-rect.png" alt="Agar Agar Pharma" className="logo-icon" style={{width:"25%"}} />
                        </div>
                        <button className="back-btn" onClick={goBack}>
                            <FaArrowLeft />
                            Home
                        </button>
                    </div>
                </div>
            </motion.header>

            {/* Hero Section */}
            <section className="products-hero">
                <div className="container">
                    <motion.div
                        className="hero-content"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.3 }}
                    >
                        <h1>Our Pharmaceutical Products</h1>
                        <p>Comprehensive range of high-quality pharmaceutical solutions for better healthcare</p>
                    </motion.div>
                </div>
            </section>

            {/* Search and Filter Section */}
            <section className="search-filter-section">
                <div className="container">
                    <div className="search-filter-content">
                        {/* Search Bar */}
                        <div className="search-bar">
                            <FaSearch className="search-icon" />
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        {/* Filter Buttons */}
                        <div className="filter-buttons">
                            <FaFilter className="filter-icon" />
                            <button
                                className={`filter-btn ${activeFilter === "all" ? "active" : ""}`}
                                onClick={() => setActiveFilter("all")}
                            >
                                All Products
                            </button>
                            <button
                                className={`filter-btn ${activeFilter === "heart" ? "active" : ""}`}
                                onClick={() => setActiveFilter("heart")}
                            >
                                Heart Care
                            </button>
                            <button
                                className={`filter-btn ${activeFilter === "infection" ? "active" : ""}`}
                                onClick={() => setActiveFilter("infection")}
                            >
                                Infection Control
                            </button>
                            <button
                                className={`filter-btn ${activeFilter === "pain" ? "active" : ""}`}
                                onClick={() => setActiveFilter("pain")}
                            >
                                Pain Management
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Products Grid */}
            <section className="products-grid-section">
                <div className="container">
                    <div className="products-grid">
                        {filteredProducts.map((product, index) => (
                            <motion.div
                                key={product.id}
                                className="product-card"
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: index * 0.1 }}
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
                                    <div className="product-category">{product.category}</div>
                                    <h3 className="product-name">{product.name}</h3>
                                    <p className="product-description">{product.description}</p>

                                    <div className="product-features">
                                        {product.features.map((feature, featureIndex) => (
                                            <span key={featureIndex} className="feature-tag">
                                                {feature}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="product-actions">
                                        <button className="btn btn-primary">View Details</button>
                                        <button className="btn btn-secondary">Add to Cart</button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {filteredProducts.length === 0 && (
                        <div className="no-products">
                            <h3>No products found</h3>
                            <p>Try adjusting your search or filter criteria</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Footer */}
            <footer className="products-footer">
                <div className="container">
                    <p>&copy; 2024 Agar Agar Pharma. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}

export default Products;
