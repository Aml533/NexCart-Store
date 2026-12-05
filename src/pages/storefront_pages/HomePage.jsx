import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Heart,
  Leaf,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { notify } from "../../utils/notifications";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import Modal from "../../components/common/Modal";
import "../../styles/home.css";

const categories = [
  {
    name: "Everyday Essentials",
    detail: "Small upgrades, every day",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=85",
    number: "01",
  },
  {
    name: "Tech & Gadgets",
    detail: "Smart finds for modern life",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=900&q=85",
    number: "02",
  },
  {
    name: "Home & Living",
    detail: "Make yourself at home",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85",
    number: "03",
  },
  {
    name: "Style & Accessories",
    detail: "The details make the look",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85",
    number: "04",
  },
];

const featuredProducts = [
  {
    id: "headphones",
    name: "Studio Wireless Headphones",
    category: "Tech & Gadgets",
    price: "$89.00",
    rating: "4.9",
    badge: "BESTSELLER",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",
    tone: "sand",
  },
  {
    id: "lamp",
    name: "Soft Glow Table Lamp",
    category: "Home & Living",
    price: "$64.00",
    rating: "4.8",
    badge: "JUST IN",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85",
    tone: "blue",
  },
  {
    id: "bag",
    name: "Everyday Carry Tote",
    category: "Style & Accessories",
    price: "$48.00",
    rating: "4.9",
    badge: "CUSTOMER PICK",
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85",
    tone: "rose",
  },
  {
    id: "speaker",
    name: "Portable Mini Speaker",
    category: "Tech & Gadgets",
    price: "$55.00",
    rating: "4.7",
    badge: "",
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85",
    tone: "green",
  },
];

const HomePage = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [savedProducts, setSavedProducts] = useState([]);

  const handleNewsletterSubmit = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    setIsSubscribed(true);
    setEmail("");
    notify.success("Thanks for joining! Keep an eye on your inbox.");
  };

  const toggleSavedProduct = (product) => {
    const isSaved = savedProducts.includes(product.id);
    setSavedProducts((current) =>
      isSaved
        ? current.filter((id) => id !== product.id)
        : [...current, product.id],
    );
    notify.info(
      isSaved ? "Removed from your saved items." : "Saved for later.",
    );
  };

  return (
    <div className="nc-home">
      <section className="nc-home-hero" aria-labelledby="home-title">
        <img
          className="nc-home-hero-image"
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=2200&q=90"
          alt="A bright, welcoming modern shop"
        />
        <div className="nc-home-hero-shade" />
        <div className="nc-home-hero-content">
          <p className="nc-home-kicker"><span /> GOOD FINDS. GOOD FEELING.</p>
          <h1 id="home-title">Your world.<br /><em>One cart.</em></h1>
          <p className="nc-home-hero-copy">
            Discover everyday favorites, thoughtful essentials, and little
            things that make life feel more like you.
          </p>
          <div className="nc-home-hero-actions">
            <Link to="/shop" className="nc-home-primary-link">
              Explore the collection <ArrowUpRight size={17} />
            </Link>
            <a href="#home-categories" className="nc-home-scroll-link">
              Take a look around <ArrowDownRight size={15} />
            </a>
          </div>
          <div className="nc-home-proof">
            <div className="nc-home-proof-icon"><Heart size={16} /></div>
            <p><strong>A better kind of shopping.</strong><span>Curated picks. Everyday value. Always.</span></p>
          </div>
        </div>
        <div className="nc-home-hero-caption"><span>MADE FOR YOUR EVERYDAY</span><span>01 — 04</span></div>
      </section>

      <section className="nc-home-benefits" aria-label="Shopping benefits">
        <div><span className="nc-benefit-icon"><Truck size={19} /></span><p><strong>Free shipping</strong><span>On orders over $75</span></p></div>
        <div><span className="nc-benefit-icon"><ShieldCheck size={19} /></span><p><strong>Secure checkout</strong><span>Shop with confidence</span></p></div>
        <div><span className="nc-benefit-icon"><Leaf size={19} /></span><p><strong>Thoughtful picks</strong><span>Chosen with care</span></p></div>
      </section>

      <section className="nc-home-section nc-home-categories" id="home-categories">
        <div className="nc-home-section-heading">
          <div><p className="nc-home-kicker"><span /> FIND YOUR NEXT FAVORITE</p><h2>Good things, <em>this way.</em></h2></div>
          <Link to="/shop" className="nc-home-text-link">Browse all categories <ArrowRight size={16} /></Link>
        </div>
        <div className="nc-category-grid">
          {categories.map((category) => (
            <Link to="/shop" className="nc-category-card" key={category.number}>
              <img src={category.image} alt={category.name} loading="lazy" />
              <span className="nc-category-number">{category.number} / CATEGORY</span>
              <div className="nc-category-copy"><div><h3>{category.name}</h3><p>{category.detail}</p></div><span className="nc-category-arrow"><ArrowUpRight size={19} /></span></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="nc-home-section nc-home-featured" id="home-featured">
        <div className="nc-home-section-heading">
          <div><p className="nc-home-kicker"><span /> A FEW THINGS WE LOVE</p><h2>Currently <em>in good company.</em></h2></div>
          <Link to="/shop" className="nc-home-text-link">Shop all products <ArrowRight size={16} /></Link>
        </div>
        <div className="nc-featured-grid">
          {featuredProducts.map((product) => {
            const isSaved = savedProducts.includes(product.id);
            return (
              <article className="nc-product-card" key={product.id}>
                <button className="nc-product-image" onClick={() => setSelectedProduct(product)} aria-label={`View ${product.name}`}>
                  <img src={product.image} alt={product.name} loading="lazy" />
                  <span className={`nc-product-tone nc-product-tone-${product.tone}`} />
                  {product.badge && <span className="nc-product-badge">{product.badge}</span>}
                </button>
                <button className={`nc-product-save${isSaved ? " is-saved" : ""}`} onClick={() => toggleSavedProduct(product)} aria-label={isSaved ? `Remove ${product.name} from saved items` : `Save ${product.name}`}><Heart size={17} fill={isSaved ? "currentColor" : "none"} /></button>
                <button className="nc-product-info" onClick={() => setSelectedProduct(product)}>
                  <span><span className="nc-product-category">{product.category}</span><strong>{product.name}</strong><span className="nc-product-rating">★ {product.rating} <i>·</i> Customer favorite</span></span>
                  <strong className="nc-product-price">{product.price}</strong>
                </button>
              </article>
            );
          })}
        </div>
        <div className="nc-home-featured-footer"><p>Good finds, picked for real life.</p><Link to="/shop">See what else is good <ArrowRight size={15} /></Link></div>
      </section>

      <section className="nc-home-story">
        <div className="nc-home-story-image"><img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85" alt="A calm, thoughtfully styled living space" loading="lazy" /></div>
        <div className="nc-home-story-copy"><p className="nc-home-kicker"><span /> A LITTLE MORE INTENTION</p><h2>Less scrolling.<br /><em>More finding.</em></h2><p>We bring together the useful, the lovely, and the surprisingly delightful—so your next favorite thing is always just around the corner.</p><Link to="/shop" className="nc-home-primary-link">Find your next favorite <ArrowUpRight size={17} /></Link><span className="nc-home-story-mark">N</span></div>
      </section>

      <section className="nc-home-newsletter" id="home-newsletter">
        <div className="nc-newsletter-decoration">N.</div>
        <div className="nc-newsletter-content"><p className="nc-home-kicker"><span /> THE GOOD THINGS LETTER</p><h2>A little good<br />in your inbox.</h2><p>Fresh finds, helpful ideas, and first dibs on the things you’ll love.</p>
          {isSubscribed ? <div className="nc-newsletter-success" role="status"><Check size={19} /> You’re on the list. Talk soon!</div> : <form className="nc-newsletter-form" onSubmit={handleNewsletterSubmit}><Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Your email address" aria-label="Your email address" required /><Button type="submit">Count me in <ArrowRight size={16} /></Button></form>}
          <small>No spam, ever. Unsubscribe whenever you like.</small>
        </div>
        <div className="nc-newsletter-side-note">GOOD FINDS, FROM US TO YOU <span>✳</span></div>
      </section>

      <Modal isOpen={Boolean(selectedProduct)} onClose={() => setSelectedProduct(null)} title="A closer look" labelledBy="home-product-modal-title">
        {selectedProduct && <div className="nc-product-modal-content"><img src={selectedProduct.image} alt={selectedProduct.name} /><div><span className="nc-product-category">{selectedProduct.category}</span><h3>{selectedProduct.name}</h3><p className="nc-product-modal-rating">★ {selectedProduct.rating} <span>Customer favorite</span></p><p>A thoughtful pick for your everyday. Discover more details and availability in the shop.</p><strong>{selectedProduct.price}</strong><Link to="/shop" className="nc-home-primary-link" onClick={() => setSelectedProduct(null)}>Visit the shop <ArrowUpRight size={17} /></Link></div></div>}
      </Modal>
    </div>
  );
};

export default HomePage;
