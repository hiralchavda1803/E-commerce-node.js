
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaTruck,
  FaThumbsUp,
  FaArrowRight,
  FaShoppingBag,
  FaShieldAlt,
  FaHeadset,
  FaStar,
  FaCheckCircle
} from "react-icons/fa";

import "bootstrap/dist/css/bootstrap.min.css";
import "../components/ui/About.css";

const FALLBACK = "https://placehold.co/600x600/f4f4f4/999999?text=No+Image";

const EVENTS = [
  {
    icon: <FaShoppingBag />,
    number: "01",
    title: "Easy Shopping",
    description: "Enjoy a smooth and simple shopping experience with our easy-to-use collection.",
  },
  {
    icon: <FaTruck />,
    number: "02",
    title: "Fast Delivery",
    description: "We make sure your favourite products reach your doorstep safely and quickly.",
  },
  {
    icon: <FaThumbsUp />,
    number: "03",
    title: "Best Quality",
    description: "Every product is selected with care to give you the best shopping experience.",
  },
];

const TEAM = [
  {
    name: "John Doe",
    role: "Senior Salesman",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600",
  },
  {
    name: "Jessica Priston",
    role: "Shop Assistant",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600",
  },
  {
    name: "Sam Kromstain",
    role: "Wholesale Manager",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600",
  },
  {
    name: "Edna Barton",
    role: "Quality Manager",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600",
  },
];

const TESTIMONIALS = [
  {
    name: "Mary Taba",
    role: "Happy Customer",
    review: "Amazing shopping experience! The products are beautiful and the quality is really good.",
  },
  {
    name: "Virginia Ubert",
    role: "Regular Customer",
    review: "I love the collection and the service. Everything was delivered perfectly.",
  },
];

function About() {
  const [member, setMember] = useState(null);

  function openMember(item) {
    setMember(item);
  }

  function closeMember() {
    setMember(null);
  }

  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") {
        closeMember();
      }
    }

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <div className="about-page">

      {/* HERO SECTION */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-small-title">WELCOME TO OUR STORE</span>

          <h1>
            We Make Shopping
            <span> More Beautiful.</span>
          </h1>

          <p>
            Discover a world of quality products, beautiful collections
            and a shopping experience made just for you.
          </p>

          <div className="about-hero-buttons">
            <Link to="/collection" className="about-primary-btn">
              Explore Collection <FaArrowRight />
            </Link>

            <Link to="/about" className="about-outline-btn">
              About Us
            </Link>
          </div>
        </div>

        <div className="about-hero-image">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200"
            alt="Our Store"
            onError={(e) => {
              e.target.src = FALLBACK;
            }}
          />

          <div className="about-floating-card">
            <div className="about-floating-icon">
              <FaShoppingBag />
            </div>
            <div>
              <h4>Quality First</h4>
              <p>Made for your lifestyle</p>
            </div>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="about-stats">
        <div className="about-stat-item">
          <h2>5K+</h2>
          <p>Happy Customers</p>
        </div>

        <div className="about-stat-item">
          <h2>100+</h2>
          <p>Quality Products</p>
        </div>

        <div className="about-stat-item">
          <h2>24/7</h2>
          <p>Customer Support</p>
        </div>

        <div className="about-stat-item">
          <h2>100%</h2>
          <p>Customer Satisfaction</p>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="about-story-section">
        <div className="about-story-image">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000"
            alt="Shopping Collection"
            onError={(e) => {
              e.target.src = FALLBACK;
            }}
          />

          <div className="about-image-label">
            <span>OUR STORY</span>
            <h3>Style meets quality.</h3>
          </div>
        </div>

        <div className="about-story-content">
          <span className="about-section-tag">WHO WE ARE</span>

          <h2>
            A Better Way To
            <span> Shop Online.</span>
          </h2>

          <p>
            We believe shopping should be simple, enjoyable and inspiring.
            Our goal is to bring together quality products and a great
            customer experience in one place.
          </p>

          <p>
            From selecting products to delivering them to your doorstep,
            we focus on quality, trust and customer satisfaction.
          </p>

          <div className="about-check-list">
            <p><FaCheckCircle /> Carefully selected products</p>
            <p><FaCheckCircle /> Secure and easy shopping</p>
            <p><FaCheckCircle /> Customer-first service</p>
          </div>

          <Link to="/collection" className="about-primary-btn">
            Shop Now <FaArrowRight />
          </Link>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="about-choose-section">
        <div className="about-heading">
          <span className="about-section-tag">WHY CHOOSE US</span>
          <h2>Shopping Made <span>Better For You</span></h2>
          <p>Everything we do is focused on making your shopping experience better.</p>
        </div>

        <div className="about-feature-grid">
          {EVENTS.map((item, index) => (
            <div className="about-feature-card" key={index}>
              <div className="about-feature-top">
                <span>{item.number}</span>
                <div className="about-feature-icon">{item.icon}</div>
              </div>

              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <FaArrowRight className="about-feature-arrow" />
            </div>
          ))}
        </div>
      </section>

      {/* MISSION SECTION */}
      <section className="about-mission-section">
        <div className="about-mission-content">
          <span className="about-section-tag">OUR MISSION</span>

          <h2>
            Our Mission Is To Make
            <span> Every Experience Special.</span>
          </h2>

          <p>
            We aim to create a shopping destination where quality,
            convenience and customer happiness come together.
            Your trust inspires us to do better every day.
          </p>

          <Link to="/collection" className="about-white-btn">
            Discover More <FaArrowRight />
          </Link>
        </div>

        <div className="about-mission-icon">
          <FaShoppingBag />
        </div>
      </section>

      {/* TEAM SECTION */}
      <section className="about-team-section">
        <div className="about-heading">
          <span className="about-section-tag">OUR TEAM</span>
          <h2>Meet The People <span>Behind Our Store</span></h2>
          <p>A team dedicated to making your shopping experience special.</p>
        </div>

        <div className="about-team-grid">
          {TEAM.map((item, index) => (
            <div
              className="about-team-card"
              key={index}
              onClick={() => openMember(item)}
            >
              <div className="about-team-image">
                <img
                  src={item.image}
                  alt={item.name}
                  onError={(e) => {
                    e.target.src = FALLBACK;
                  }}
                />
                <div className="about-team-overlay">
                  View Profile <FaArrowRight />
                </div>
              </div>

              <div className="about-team-info">
                <h3>{item.name}</h3>
                <p>{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIAL SECTION */}
      <section className="about-testimonial-section">
        <div className="about-heading">
          <span className="about-section-tag">CUSTOMER REVIEWS</span>
          <h2>What Our Customers <span>Say About Us</span></h2>
        </div>

        <div className="about-testimonial-grid">
          {TESTIMONIALS.map((item, index) => (
            <div className="about-review-card" key={index}>
              <div className="about-review-stars">
                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
              </div>

              <p className="about-review-text">"{item.review}"</p>

              <div className="about-review-user">
                <div className="about-review-avatar">
                  {item.name.charAt(0)}
                </div>
                <div>
                  <h4>{item.name}</h4>
                  <span>{item.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BOTTOM BANNER */}
      <section className="about-bottom-banner">
        <div>
          <span>READY TO EXPLORE?</span>
          <h2>Find Something You'll Love.</h2>
          <p>Explore our collection and discover your next favourite product.</p>
        </div>

        <Link to="/collection" className="about-primary-btn">
          Start Shopping <FaArrowRight />
        </Link>
      </section>

      {/* TEAM MODAL */}
      {member && (
        <div className="about-modal-backdrop" onClick={closeMember}>
          <div
            className="about-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="about-modal-close" onClick={closeMember}>
              ×
            </button>

            <img
              src={member.image}
              alt={member.name}
              onError={(e) => {
                e.target.src = FALLBACK;
              }}
            />

            <h2>{member.name}</h2>
            <p>{member.role}</p>
            <span>Our team is always here to provide you with the best service.</span>
          </div>
        </div>
      )}

    </div>
  );
}

export default About;
