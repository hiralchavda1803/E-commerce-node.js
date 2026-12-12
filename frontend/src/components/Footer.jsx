
import React from "react";
import "./ui/Footer.css";

function Footer() {
    const subscribe = (e) => {
        e.preventDefault();
    };

    return (
        <footer className="footer-section">

            <div className="container">

                {/* Subscribe Section */}

                <div className="footer-subscribe">

                    <h3>
                        Subscribe to our emails for coupons, deals and more
                    </h3>

                    <form className="subscribe-form" onSubmit={subscribe}>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            required
                        />

                        <button type="submit">
                            SUBSCRIBE
                        </button>
                    </form>

                </div>

                {/* Footer Links */}

                <div className="footer-content">

                    <div className="footer-column">
                        <h4>ABOUT OUR COMPANY</h4>

                        <p>
                            What can be more convenient than having
                            all the assortment of any-type-of-products
                            in one place? When you don't have to dash
                            to different shops looking for a specific
                            brand, whether it is a bathroom cleaner or
                            an activity tracker. All-in-one-shop, this is a
                            way to save your time and money.
                        </p>
                    </div>

                    <div className="footer-column">
                        <h4>CATEGORIES</h4>

                        <ul>
                            <li><a href="#">Clothing and Accessories</a></li>
                            <li><a href="#">Computers and Printers</a></li>
                            <li><a href="#">Food and Gift Baskets</a></li>
                            <li><a href="#">Furniture</a></li>
                            <li><a href="#">Gift Cards and Tickets</a></li>
                            <li><a href="#">Goods for Children</a></li>
                            <li><a href="#">Health and Beauty</a></li>
                            <li><a href="#">Home and Decor</a></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>INFORMATION</h4>

                        <ul>
                            <li><a href="#">About Us</a></li>
                            <li><a href="#">Catalog</a></li>
                            <li><a href="#">Contact Us</a></li>
                            <li><a href="#">Collections</a></li>
                            <li><a href="#">Password</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Blog</a></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>MY ACCOUNT</h4>

                        <ul>
                            <li><a href="#">My Account</a></li>
                            <li><a href="#">Log in</a></li>
                            <li><a href="#">My Addresses</a></li>
                            <li><a href="#">My Orders</a></li>
                            <li><a href="#">Password</a></li>
                            <li><a href="#">Contact Us</a></li>
                            <li><a href="#">Latest News</a></li>
                        </ul>
                    </div>

                </div>

                {/* Copyright */}

                <div className="footer-bottom">
                    <p>©Shoprom. Powered by Shopify</p>
                </div>

            </div>

        </footer>
    );
}

export default Footer;
