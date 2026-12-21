
import { useState } from "react";
import "./App.css";
import Login from "./Login";
import Register from "./Register";
import ForgotPassword from "./ForgotPassword";

const categories = [
  "All", "Electronics", "Fashion", "Vehicles",
  "Properties", "Furniture", "Services",
];

const listings = [
  { id: 1, title: "Modern Smartphone", category: "Electronics", price: "₦250,000", location: "Lagos, Nigeria", icon: "📱", condition: "Used" },
  { id: 2, title: "Luxury Apartment", category: "Properties", price: "₦1,500,000", location: "Abuja, Nigeria", icon: "🏠", condition: "For rent" },
  { id: 3, title: "Classic Wristwatch", category: "Fashion", price: "₦45,000", location: "Benin City, Nigeria", icon: "⌚", condition: "New" },
  { id: 4, title: "Toyota Corolla", category: "Vehicles", price: "₦8,500,000", location: "Lagos, Nigeria", icon: "🚗", condition: "Used" },
  { id: 5, title: "Comfortable Sofa", category: "Furniture", price: "₦320,000", location: "Enugu, Nigeria", icon: "🛋️", condition: "New" },
  { id: 6, title: "Laptop Computer", category: "Electronics", price: "₦650,000", location: "Port Harcourt, Nigeria", icon: "💻", condition: "Used" },
];

function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState("home");

  function goHome() {
    setCurrentPage("home");
  }

  if (currentPage === "login") {
    return (
      <Login
        onBack={goHome}
        onCreateAccount={() => setCurrentPage("register")}
        onForgotPassword={() => setCurrentPage("forgot-password")}
      />
    );
  }

  if (currentPage === "register") {
    return (
      <Register
        onBack={goHome}
        onLogin={() => setCurrentPage("login")}
      />
    );
  }

  if (currentPage === "forgot-password") {
    return (
      <ForgotPassword
        onBack={goHome}
        onLogin={() => setCurrentPage("login")}
      />
    );
  }

  const filteredListings = listings.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;

    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.location.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="app">
      <header className="navbar">
        <div className="nav-container">
          <a href="#home" className="brand">
            <img src="/omarket-logo.jpg" alt="OMarket logo" />
            <span>OMarket</span>
          </a>

          <nav className="nav-links">
            <a href="#home">Home</a>
            <a href="#marketplace">Marketplace</a>
            <a href="#categories">Categories</a>
            <a href="#accommodation">Accommodation</a>
          </nav>

          <div className="nav-actions">
            <button
              className="login-btn"
              onClick={() => setCurrentPage("login")}
            >
              Log in
            </button>

            <button
              className="register-btn"
              onClick={() => setCurrentPage("register")}
            >
              Create account
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="hero-label">WELCOME TO OMARKET</span>
            <h1>
              Discover. Buy. Sell.
              <br />
              <span>Connect.</span>
            </h1>

            <p>
              Your marketplace for products, properties and services.
              Find what you need and connect with people around you.
            </p>

            <div className="hero-search">
              <span>🔍</span>
              <input
                type="text"
                placeholder="What are you looking for?"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <button
                onClick={() =>
                  document.getElementById("marketplace")?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
              >
                Search
              </button>
            </div>

            <div className="hero-note">
              <span>✓</span> Explore listings from different locations
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-circle">
              <div className="hero-shopping">🛍️</div>
              <div className="floating-card card-one">📱 Electronics</div>
              <div className="floating-card card-two">🏠 Properties</div>
              <div className="floating-card card-three">🚗 Vehicles</div>
            </div>
          </div>
        </section>

        <section className="categories section-container" id="categories">
          <div className="section-heading">
            <div>
              <span className="eyebrow">EXPLORE OMARKET</span>
              <h2>Browse Categories</h2>
            </div>
          </div>

          <div className="category-list">
            {categories.map((category) => (
              <button
                key={category}
                className={`category-button ${
                  activeCategory === category ? "active" : ""
                }`}
                onClick={() => {
                  setActiveCategory(category);
                  document.getElementById("marketplace")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        <section className="marketplace section-container" id="marketplace">
          <div className="section-heading">
            <div>
              <span className="eyebrow">FIND SOMETHING GREAT</span>
              <h2>Explore Listings</h2>
              <p>Discover products and services available on OMarket.</p>
            </div>

            <button
              className="view-all"
              onClick={() => {
                setActiveCategory("All");
                setSearch("");
              }}
            >
              View all listings →
            </button>
          </div>

          <div className="listing-grid">
            {filteredListings.length > 0 ? (
              filteredListings.map((item) => (
                <article className="listing-card" key={item.id}>
                  <div className="listing-image">
                    <span>{item.icon}</span>
                    <small>{item.condition}</small>
                  </div>

                  <div className="listing-info">
                    <span className="listing-category">{item.category}</span>
                    <h3>{item.title}</h3>
                    <strong>{item.price}</strong>
                    <p>📍 {item.location}</p>
                    <button className="contact-btn">View details</button>
                  </div>
                </article>
              ))
            ) : (
              <p className="empty-message">
                No listings found. Try another search.
              </p>
            )}
          </div>
        </section>

        <section className="accommodation" id="accommodation">
          <div>
            <span className="eyebrow">FIND YOUR NEXT PLACE</span>
            <h2>Looking for accommodation?</h2>
            <p>Explore available apartments and properties on OMarket.</p>
          </div>

          <button
            onClick={() => {
              setActiveCategory("Properties");
              document.getElementById("marketplace")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
          >
            Explore properties →
          </button>
        </section>

        <section className="sell-section">
          <div>
            <span className="eyebrow">GROW WITH OMARKET</span>
            <h2>Have something to sell?</h2>
            <p>Create an account and reach people looking for what you offer.</p>
          </div>

          <button onClick={() => setCurrentPage("register")}>
            Create a listing
          </button>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-brand">
          <img src="/omarket-logo.jpg" alt="OMarket logo" />
          <strong>OMarket</strong>
        </div>

        <p>Your marketplace. Your connections. Your opportunities.</p>
        <span>© {new Date().getFullYear()} OMarket. All rights reserved.</span>
      </footer>
    </div>
  );
}

export default App;
