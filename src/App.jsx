import { useEffect, useRef, useState } from "react";
import boltSealColors from "./assets/bolt-seal-colors.jpeg";
import boltSealLock from "./assets/bolt-seal-lock.jpeg";
import boltSealYellow from "./assets/bolt-seal-yellow.jpeg";
import cableSealBundle from "./assets/cable-seal-bundle.jpeg";
import cableSealLoop from "./assets/cable-seal-loop.jpeg";
import cableSealSerials from "./assets/cable-seal-serials.jpeg";
import "./App.css";
import meterSealButton from "./assets/meter-seal-button.jpeg";
import meterSealColorVariety from "./assets/meter-seal-color-variety.jpeg";
import meterSealColorRange from "./assets/meter-seal-color-range.jpeg";
import meterSealNumberedColors from "./assets/meter-seal-numbered-colors.jpeg";
import meterSealSample from "./assets/meter-seal-sample.jpeg";
import meterSealTwister from "./assets/meter-seal-twister.jpeg";
import plasticSealColors from "./assets/plastic-seal-colors.jpeg";
import plasticSealWhite from "./assets/plastic-seal-white.jpeg";
import plasticSealYellow from "./assets/plastic-seal-yellow.jpeg";
import twisterWireDetail from "./assets/twister-wire-detail.jpeg";
import twisterWirePacked from "./assets/twister-wire-packed.jpeg";
import twisterWireSpool from "./assets/twister-wire-spool.jpeg";

const products = [
  {
    name: "Cable Seal",
    category: "CABLE SEALS",
    specification: "1.8 mm diameter",
    description:
      "We offer high-quality cable seals with a 1.8 mm diameter. Specifications and models can be customized to your requirements. We focus on competitive pricing, dependable product quality, and responsive service.",
    images: [
      {
        src: cableSealBundle,
        alt: "Blue cable seals with stainless steel cables",
      },
      {
        src: cableSealSerials,
        alt: "Cable seals with numbered tags",
      },
      {
        src: cableSealLoop,
        alt: "Cable seal with a looped steel cable",
      },
    ],
  },
  {
    name: "Meter Seal",
    category: "METER SEALS",
    specification: "Twist, button & LED options",
    description:
      "Choose from meter seal styles for oil tankers, electricity meters, and gas meters, including twist and button/LED designs. Options include tamper-evident, laser-printed, and barcoded seals to support a range of identification and sealing needs. Specifications can be customized to your requirements, with dependable product quality and responsive service.",
    images: [
      {
        src: meterSealTwister,
        alt: "Transparent meter seal with a blue locking insert",
      },
      {
        src: meterSealButton,
        alt: "Meter seal with a red locking insert and numbered tag",
      },
      {
        src: meterSealSample,
        alt: "Red cable meter seal with a wire loop and sample tag",
      },
      {
        src: meterSealColorVariety,
        alt: "Red, yellow, blue, and green meter seals with numbered tags",
      },
      {
        src: meterSealColorRange,
        alt: "Meter seals with red, yellow, blue, and green caps",
      },
      {
        src: meterSealNumberedColors,
        alt: "Colorful meter seals with serial-numbered tags",
      },
    ],
  },
  {
    name: "Bolt Seal",
    category: "BOLT SEALS",
    specification: "Container, high-security & bullet styles",
    description:
      "We offer bolt seals for container and cargo security, including high-security and bullet-style options. Models and specifications can be customized to your requirements. Contact us to discuss available options and dependable service.",
    images: [
      {
        src: boltSealYellow,
        alt: "Yellow bolt seals with numbered bodies",
      },
      {
        src: boltSealLock,
        alt: "Yellow bolt seal with a long locking pin",
      },
      {
        src: boltSealColors,
        alt: "Bolt seals shown in multiple colors",
      },
    ],
  },
  {
    name: "Plastic Seal",
    category: "PLASTIC SEALS",
    specification: "201–400 mm lengths",
    description:
      "Choose plastic seals in lengths from 201 to 400 mm, with customizable specifications to suit your requirements. We prioritize consistent product quality and reliable service. Tell us the length and configuration you need, and we’ll help find a suitable option.",
    images: [
      {
        src: plasticSealYellow,
        alt: "Yellow plastic seals with numbered locking tags",
      },
      {
        src: plasticSealColors,
        alt: "Plastic pull-tight seals in red, blue, and green",
      },
      {
        src: plasticSealWhite,
        alt: "White plastic pull-tight security seal",
      },
    ],
  },
  {
    name: "Twister Seal Wire",
    category: "METER SEAL WIRE",
    specification: "304 stainless steel · 0.7 mm diameter · Custom length",
    description:
      "Our 0.7 mm diameter plastic-coated stainless steel wire is made from 304-grade stainless steel and designed for use with twister meter seals. The PVC coating gives the silver wire a smooth, finished outer surface, while its stainless steel core provides strength for practical meter-sealing applications. Wire length is supplied according to your requirements, making it easier to order a quantity suited to your work. Contact us to discuss your preferred length and product availability.",
    images: [
      {
        src: twisterWireSpool,
        alt: "Silver plastic-coated stainless steel wire on a black reel",
      },
      {
        src: twisterWirePacked,
        alt: "Close view of a large reel of silver coated sealing wire",
      },
      {
        src: twisterWireDetail,
        alt: "Close-up of the thin silver stainless steel sealing wire",
      },
    ],
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProductIndex, setActiveProductIndex] = useState(0);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [imageDirection, setImageDirection] = useState("next");
  const [imageExpanded, setImageExpanded] = useState(false);
  const [formStatus, setFormStatus] = useState({
    type: "idle",
    message: "",
  });
  const productDescriptionRef = useRef(null);
  const activeProduct = products[activeProductIndex];
  const activeImage = activeProduct.images[activeImageIndex];

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal-on-scroll");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!imageExpanded) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setImageExpanded(false);
      if (event.key === "ArrowLeft") {
        setImageDirection("previous");
        setActiveImageIndex(
          (current) =>
            (current - 1 + activeProduct.images.length) %
            activeProduct.images.length,
        );
      }
      if (event.key === "ArrowRight") {
        setImageDirection("next");
        setActiveImageIndex(
          (current) => (current + 1) % activeProduct.images.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeProduct.images.length, imageExpanded]);

  const changeImage = (direction) => {
    setImageDirection(direction > 0 ? "next" : "previous");
    setActiveImageIndex(
      (current) =>
        (current + direction + activeProduct.images.length) %
        activeProduct.images.length,
    );
  };

  const openImage = (index) => {
    setImageDirection(index >= activeImageIndex ? "next" : "previous");
    setActiveImageIndex(index);
    setImageExpanded(true);
  };

  const selectProduct = (index) => {
    setActiveProductIndex(index);
    setActiveImageIndex(0);
    setImageDirection("next");
    setImageExpanded(false);
    window.requestAnimationFrame(() => {
      productDescriptionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  const closeMenu = () => setMenuOpen(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append("_subject", "New website inquiry - Ahmad Trading Company");
    setFormStatus({ type: "sending", message: "Sending your message..." });

    try {
      const response = await fetch("https://formspree.io/f/xvkrdlnn", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        setFormStatus({
          type: "error",
          message: `We couldn't send your message (error ${response.status}). Please try again.`,
        });
        return;
      }

      form.reset();
      setFormStatus({
        type: "success",
        message: "Thanks! Your message has been sent successfully.",
      });
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setFormStatus({
        type: "error",
        message:
          "We couldn't connect to send your message. Check your internet connection and try again.",
      });
    }
  };

  return (
    <div>
      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          AHMAD <span>TRADING COMPANY</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#home" onClick={closeMenu}>
            Home
          </a>
          <a href="#about" onClick={closeMenu}>
            About Us
          </a>
          <a href="#products" onClick={closeMenu}>
            Products
          </a>
          <a href="#ceo" onClick={closeMenu}>
            CEO's Message
          </a>
          <a href="#contact" onClick={closeMenu} className="nav-contact">
            Contact Us
          </a>
        </nav>
      </header>

      <main>
        {/* SECTION 1: HOME */}
        <section id="home" className="hero">
          <video
            className="hero-video"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-hidden="true"
          >
            <source src="/videos/tanker-on-road.mp4" type="video/mp4" />
          </video>

          <div className="hero-content">
            <p className="eyebrow">PETROLEUM • CARGO • SECURITY</p>

            <h1>
              AHMAD <span>TRADING COMPANY</span>
            </h1>

            <h2>
              Trusted Sealing Solutions for
              <br />
              Safe Petroleum Transport
            </h2>

            <p className="hero-description">
              Your reliable partner for high-quality oil tanker seals and
              professional sealing solutions.
            </p>

            <div className="hero-buttons">
              <a href="#products" className="btn btn-gold">
                Discover Our Products
              </a>
              <a href="#contact" className="btn btn-outline">
                Contact Us
              </a>
            </div>

            <div className="experience">
              <strong>12+</strong>
              <span>Years of Industry Experience</span>
            </div>
          </div>
        </section>

        {/* SECTION 2: ABOUT US */}
        <section id="about" className="section about-section reveal-on-scroll">
          <div className="about-intro">
            <p className="eyebrow">WHO WE ARE</p>
            <h2>
              <span>Ahmad Trading Company</span>
            </h2>
            <div className="about-description">
              <p>
                is a registered trading company specializing in the supply of
                high-quality oil tanker seals and related sealing solutions.
                With over 12 years of industry experience, we have built our
                reputation on reliability, product quality, and a strong
                commitment to customer satisfaction.
              </p>
              <p>
                We understand the importance of safety, security, and
                reliability in petroleum transportation. That is why we strive
                to deliver products that meet our customers’ expectations while
                supporting their day-to-day operational needs.
              </p>
              <p>
                With years of experience and a customer-focused approach, we aim
                to establish long-term business partnerships built on trust,
                transparency, and quality service.
              </p>
            </div>
          </div>

          <div className="about-card-grid">
            <article className="about-card about-experience-card">
              <p className="about-card-kicker">INDUSTRY EXPERIENCE</p>
              <strong>12+</strong>
              <span>years supporting cargo and petroleum transport</span>
            </article>

            <article className="about-card about-location-card">
              <p className="about-card-kicker">WAREHOUSE LOCATION</p>
              <span className="about-location-marker" aria-hidden="true">
                ⌖
              </span>
              <h3>Lahore</h3>
              <span>Our warehouse is based in Lahore.</span>
            </article>

            <article className="about-card about-range-card">
              <p className="about-card-kicker">PRODUCT RANGE</p>
              <strong>05+</strong>
              <span>sealing products and cable options</span>
              <div className="about-product-tags" aria-label="Product types">
                <span>Cable</span>
                <span>Meter</span>
                <span>Bolt</span>
                <span>Plastic</span>
                <span>Twister wire</span>
              </div>
            </article>
          </div>
        </section>

        {/* SECTION 3: PRODUCTS */}
        <section
          id="products"
          className="section products-section reveal-on-scroll"
        >
          <div className="section-heading">
            <p className="eyebrow">WHAT WE OFFER</p>
            <h2>
              Seals built for <span>security</span>
            </h2>
            <div className="heading-line"></div>
            <p className="section-subtitle">
              Explore our product range for petroleum, utility, and cargo
              applications.
            </p>
          </div>

          <div className="product-showcase" key={activeProduct.name}>
            <div className="product-showcase-copy" ref={productDescriptionRef}>
              <p className="product-position">
                0{activeProductIndex + 1} <span>/</span> 0{products.length}
              </p>
              <p className="product-category">{activeProduct.category}</p>
              <h3>{activeProduct.name}</h3>
              <p className="product-specification">
                {activeProduct.specification}
              </p>
              <p className="product-description">{activeProduct.description}</p>
            </div>

            <div className="product-showcase-visual">
              <span className="product-orbit product-orbit-one" />
              <span className="product-orbit product-orbit-two" />
              <span className="product-orb product-orb-one" />
              <span className="product-orb product-orb-two" />
              <span className="product-orb product-orb-three" />

              {activeProduct.images
                .map((image, index) => ({ image, index }))
                .filter(({ index }) => index !== activeImageIndex)
                .slice(0, 2)
                .map(({ image, index }, cardIndex) => (
                  <button
                    type="button"
                    className={`product-floating-card product-floating-card-${cardIndex + 1}`}
                    onClick={() => openImage(index)}
                    aria-label={`View full size: ${image.alt}`}
                    key={image.src}
                  >
                    <img src={image.src} alt="" loading="lazy" />
                  </button>
                ))}

              <button
                type="button"
                className="product-gallery-arrow product-gallery-prev"
                onClick={() => changeImage(-1)}
                aria-label={`Previous ${activeProduct.name} photo`}
              >
                <span aria-hidden="true">←</span>
              </button>

              <figure className="product-main-figure">
                <button
                  type="button"
                  className={`product-main-image-button product-image-${imageDirection}`}
                  onClick={() => setImageExpanded(true)}
                  aria-label={`View full size: ${activeImage.alt}`}
                  key={activeImageIndex}
                >
                  <img src={activeImage.src} alt={activeImage.alt} />
                </button>
                <figcaption>
                  <span>AHMAD TRADING COMPANY</span>
                  <span>
                    {activeImageIndex + 1} / {activeProduct.images.length}
                  </span>
                </figcaption>
              </figure>

              <button
                type="button"
                className="product-gallery-arrow product-gallery-next"
                onClick={() => changeImage(1)}
                aria-label={`Next ${activeProduct.name} photo`}
              >
                <span aria-hidden="true">→</span>
              </button>

              <span className="product-visual-label">SECURE THE SUPPLY</span>
            </div>

            <div className="product-enquiry">
              <a href="#contact" className="btn btn-gold">
                Enquire About This Product <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="product-other-products">
              <div className="product-other-heading">
                <p>EXPLORE THE RANGE</p>
                <h3>
                  Other <span>Products</span>
                </h3>
              </div>
              <div
                className="product-selector"
                aria-label="Choose another product"
              >
                {products
                  .map((product, index) => ({ product, index }))
                  .filter(({ index }) => index !== activeProductIndex)
                  .map(({ product, index }) => (
                    <button
                      type="button"
                      onClick={() => selectProduct(index)}
                      key={product.name}
                    >
                      <span>0{index + 1}</span>
                      {product.name}
                    </button>
                  ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: CEO MESSAGE */}
        <section id="ceo" className="section ceo-section reveal-on-scroll">
          <div className="ceo-content">
            <div className="section-heading">
              <p className="eyebrow">A MESSAGE FROM OUR LEADERSHIP</p>
              <div className="heading-line"></div>
            </div>

            <div className="quote-mark">“</div>

            <blockquote>
              At Ahmad Trading Company, our mission is to provide reliable,
              high-quality
              oil tanker sealing solutions while maintaining the highest
              standards of professionalism and customer service. With 12 years
              of industry experience, we believe in building trust through
              quality products, honest business practices, and long-term
              relationships.
              <br />
              <br />
              Our aim is to continuously improve our services, meet the evolving
              needs of the petroleum industry, and become a leading and trusted
              supplier across Pakistan. We are committed to growing together
              with our clients by delivering value, reliability, and excellence
              in every business partnership.
            </blockquote>

            <div className="ceo-signature">
              <div className="signature-line"></div>
              <h3>Chief Executive Officer</h3>
              <p>Sheikh Asim Mehmood</p>
            </div>
          </div>
        </section>

        {/* SECTION 5: CONTACT US */}
        <section
          id="contact"
          className="section contact-section reveal-on-scroll"
        >
          <div className="section-heading">
            <p className="eyebrow">LET'S CONNECT</p>
            <h2>
              Contact <span>Us</span>
            </h2>
            <div className="heading-line"></div>
            <p className="section-subtitle">
              Have a question or need a product enquiry? We would love to hear
              from you.
            </p>
          </div>

          <div className="contact-container">
            <div className="contact-info">
              <h3>Get in Touch</h3>
              <p>
                Connect with Ahmad Trading Company for reliable oil tanker sealing
                solutions and business enquiries.
              </p>

              <div className="contact-item">
                <div className="contact-icon">☎</div>
                <div>
                  <h4>Phone</h4>
                  <p>
                    <a href="tel:+923319620823">+92 331 9620823</a>
                  </p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">✉</div>
                <div>
                  <h4>Email</h4>
                  <p>
                    <a href="mailto:asimmehmood765@gmail.com">
                      asimmehmood765@gmail.com
                    </a>
                  </p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">⌖</div>
                <div>
                  <h4>Location</h4>
                  <p>Lahore, Pakistan</p>
                </div>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <h3>Send Us a Message</h3>

              <label htmlFor="name">Your Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your name"
                required
              />

              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                required
              />

              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Write your message..."
                required
              ></textarea>

              <button
                type="submit"
                className="btn btn-gold"
                disabled={formStatus.type === "sending"}
              >
                {formStatus.type === "sending"
                  ? "Sending..."
                  : "Send Message →"}
              </button>

              {formStatus.message && (
                <p
                  className={`contact-form-status contact-form-status-${formStatus.type}`}
                  role={formStatus.type === "error" ? "alert" : "status"}
                  aria-live="polite"
                >
                  {formStatus.message}
                </p>
              )}

              <small>Your message will be sent directly to our email.</small>
            </form>
          </div>
        </section>
      </main>

      {imageExpanded && (
        <div
          className="image-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeProduct.name} photo viewer`}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setImageExpanded(false);
            }
          }}
        >
          <button
            type="button"
            className="image-lightbox-close"
            onClick={() => setImageExpanded(false)}
            aria-label="Close full size photo"
            autoFocus
          >
            ×
          </button>
          <button
            type="button"
            className="image-lightbox-arrow image-lightbox-prev"
            onClick={() => changeImage(-1)}
            aria-label="Previous photo"
          >
            ←
          </button>
          <img src={activeImage.src} alt={activeImage.alt} />
          <button
            type="button"
            className="image-lightbox-arrow image-lightbox-next"
            onClick={() => changeImage(1)}
            aria-label="Next photo"
          >
            →
          </button>
          <p className="image-lightbox-caption">
            {activeProduct.name} · {activeImageIndex + 1} of{" "}
            {activeProduct.images.length}
          </p>
        </div>
      )}

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          AHMAD <span>TRADING COMPANY</span>
        </a>

        <p>Trusted Sealing Solutions for Safe Petroleum Transport</p>

        <div className="footer-line"></div>

        <p className="copyright">
          © {new Date().getFullYear()} Ahmad Trading Company. All Rights
          Reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
