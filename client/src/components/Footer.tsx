import React from 'react';
import { Link } from 'react-router-dom';
import { FaHeart, FaBox, FaShoppingCart, FaTags } from 'react-icons/fa';
import styles from './Footer.module.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className={styles.modernFooter}>
            <div className={styles.footerContent}>

                {/* Left Side: Brand */}
                <div className={styles.brandSection}>
                    <span className={styles.logoText}>Bakery<span className={styles.logoAccent}>ERP</span></span>
                </div>

                {/* Right Side: Main Links (Products, Inventory, Orders) */}
                <div className={styles.navSection}>
                    <Link to="/products" className={styles.navLink}>
                        <FaTags className={styles.navIcon} /> Products
                    </Link>
                    <Link to="/inventory" className={styles.navLink}>
                        <FaBox className={styles.navIcon} /> Inventory
                    </Link>
                    <Link to="/orders" className={styles.navLink}>
                        <FaShoppingCart className={styles.navIcon} /> Orders
                    </Link>
                </div>

            </div>

            {/* Bottom Thin Line: Copyright & Credits */}
            <div className={styles.bottomBar}>
                <div className={styles.copyright}>
                    &copy; {currentYear} BakeryERP. All rights reserved.
                </div>

                <div className={styles.credit}>
                    Designed & Developed with <FaHeart className={styles.heartIcon} /> by{' '}
                    <a
                        href="https://egotechworld.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.egotechLink}
                    >
                        egotechworld.com
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;