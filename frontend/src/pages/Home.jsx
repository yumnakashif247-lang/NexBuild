
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search, ArrowRight, Package, Layers, DoorOpen,
  Pipette, Hammer, Truck, Recycle, ShieldCheck,
  MapPin, Store, UserRound, CircleCheck, Leaf,
  Building2, Sparkles, BadgeCheck, TrendingUp
} from "lucide-react";

const categories = [
  {
    name: "Bricks & Blocks",
    icon: Package,
    image:"https://cementostorices.com/assets/images/jpg/construccion/tabique/piezas-de-tabiques-rojos-apilados-en-el-exterior_01.jpg"
  },
  {
    name: "Tiles & Flooring",
    icon: Layers,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900"
  },
  {
    name: "Doors & Windows",
    icon: DoorOpen,
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900"
  },
  {
    name: "Pipes & Plumbing",
    icon: Pipette,
    image: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=900"
  },
  {
    name: "Tools & Equipment",
    icon: Hammer,
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=900"
  },
  {
    name: "Other Materials",
    icon: Truck,
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900"
  }
];

const featured = [
  {
    id: "sample-bricks",
    name: "Surplus Red Clay Bricks",
    category: "Bricks & Blocks",
    price: 18,
    unit: "per brick",
    location: "Gulshan-e-Iqbal, Karachi",
    condition: "Unused surplus",
    image: "https://images.pexels.com/photos/40059189/pexels-photo-40059189.jpeg"
  },
  {
    id: "sample-tiles",
    name: "Ceramic Floor Tiles",
    category: "Tiles & Flooring",
    price: 145,
    unit: "per sq. ft.",
    location: "DHA Phase 6, Karachi",
    condition: "Unused",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900"
  },
  {
  id: "sample-door",
  name: "Wooden Interior Door",
  category: "Doors & Windows",
  price: 8500,
  unit: "per piece",
  location: "North Nazimabad, Karachi",
  condition: "Good",
  image: "https://images.prismic.io/deuren/82902243-fde9-4340-a8fd-ab11dbdfce38_Deuren-Product-page-Featured--1080-x-1080-Single-Modern-Internal.jpg?auto=compress%2Cformat&fit=max&h=1000&rect=0%2C0%2C1080%2C1080&w=1000"
}
];

export default function Home() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  function searchMaterials(e) {
    e.preventDefault();
    navigate(`/marketplace?search=${encodeURIComponent(search)}`);
  }

  return (
    <main className="home-page">

      {/* HERO */}
      <section className="home-hero">
        <div className="home-hero-overlay" />
        <div className="container home-hero-inner">
          <div className="home-hero-content">
            <span className="home-eyebrow">
              <Recycle size={16} />
              SMARTER CONSTRUCTION MATERIAL REUSE
            </span>

            <h1>
              Build Better.
              <span> Waste Less.</span>
            </h1>

            <p>
              Your marketplace for surplus construction materials.
              Discover quality stock, compare prices and connect
              directly with material vendors.
            </p>

            <form className="home-search" onSubmit={searchMaterials}>
              <Search size={21} />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search bricks, tiles, pipes, doors..."
              />
              <button type="submit">
                Search <ArrowRight size={17} />
              </button>
            </form>

            <div className="home-trust-points">
              <span><ShieldCheck size={17} /> Direct vendor enquiries</span>
              <span><Leaf size={17} /> Sustainable material reuse</span>
            </div>
          </div>

          <div className="home-hero-visual">
            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200"
              alt="Construction site"
            />
            <div className="home-visual-caption">
              <div className="home-caption-icon"><Package size={23} /></div>
              <div>
                <strong>Give materials a second life.</strong>
                <span>Buy smart. Sell surplus. Build sustainably.</span>
              </div>
            </div>
            <div className="home-floating-tag">
              <Sparkles size={16} /> A smarter way to build
            </div>
          </div>
        </div>

        <div className="home-hero-bottom container">
          <span>Explore the NexBuild marketplace</span>
          <Link to="/marketplace">
            Browse materials <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* STATS */}
      <section className="home-stats">
        <div className="container home-stats-grid">
          <div className="home-stat">
            <span className="home-stat-icon"><Layers size={21} /></span>
            <div><strong>6</strong><small>Material categories</small></div>
          </div>
          <div className="home-stat">
            <span className="home-stat-icon"><MapPin size={21} /></span>
            <div><strong>Karachi</strong><small>Initial launch market</small></div>
          </div>
          <div className="home-stat">
            <span className="home-stat-icon"><UserRound size={21} /></span>
            <div><strong>2</strong><small>Account types</small></div>
          </div>
          <div className="home-stat">
            <span className="home-stat-icon"><Recycle size={21} /></span>
            <div><strong>One goal</strong><small>Reduce material waste</small></div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="home-section container">
        <div className="home-section-heading">
          <div>
            <span className="home-kicker">EXPLORE THE MARKETPLACE</span>
            <h2>Find materials by <span>category.</span></h2>
            <p>Explore different types of construction materials in one place.</p>
          </div>
          <Link to="/marketplace" className="home-text-link">
            View all materials <ArrowRight size={17} />
          </Link>
        </div>

        <div className="home-category-grid">
          {categories.map(item => {
            const Icon = item.icon;
            return (
              <Link
                to={`/marketplace?category=${encodeURIComponent(item.name)}`}
                className="home-category-card"
                key={item.name}
              >
                <img src={item.image} alt={item.name} loading="lazy" />
                <div className="home-category-shade" />
                <div className="home-category-icon"><Icon size={23} /></div>
                <div className="home-category-content">
                  <h3>{item.name}</h3>
                  <span>Explore category <ArrowRight size={16} /></span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* FEATURED MATERIALS */}
      <section className="home-featured-section">
        <div className="container home-section">
          <div className="home-section-heading">
            <div>
              <span className="home-kicker">DISCOVER MATERIALS</span>
              <h2>Explore featured <span>materials.</span></h2>
              <p>See examples of how construction materials are presented on NexBuild.</p>
            </div>
            <Link to="/marketplace" className="home-text-link">
              Explore marketplace <ArrowRight size={17} />
            </Link>
          </div>

          <div className="home-product-grid">
            {featured.map(item => (
              <article className="home-product-card" key={item.id}>
                <Link to={`/materials/${item.id}`} className="home-product-image">
                  <img src={item.image} alt={item.name} loading="lazy" />
                  <span className="home-condition">{item.condition}</span>
                  <span className="home-image-arrow"><ArrowRight size={18} /></span>
                </Link>
                <div className="home-product-info">
                  <span className="home-product-category">{item.category}</span>
                  <h3>{item.name}</h3>
                  <p className="home-product-location">
                    <MapPin size={15} /> {item.location}
                  </p>
                  <div className="home-product-bottom">
                    <div>
                      <strong>PKR {item.price.toLocaleString("en-PK")}</strong>
                      <small>{item.unit}</small>
                    </div>
                    <Link to={`/materials/${item.id}`} className="home-product-link">
                      View <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="home-demo-note">
            These are sample demonstration listings, not verified vendor offers.
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="home-section container">
        <div className="home-section-heading">
          <div>
            <span className="home-kicker">SIMPLE AND PRACTICAL</span>
            <h2>One platform. <span>Two ways to connect.</span></h2>
            <p>Whether you need materials or have surplus stock, NexBuild connects you.</p>
          </div>
        </div>

        <div className="home-account-grid">
          <article className="home-account-card">
            <div className="home-account-icon blue"><UserRound size={27} /></div>
            <span className="home-account-label">FOR BUYERS</span>
            <h3>Individuals</h3>
            <p>
              Browse available materials, compare prices and quality,
              view seller details and send enquiries directly through NexBuild.
            </p>
            <ul>
              <li><CircleCheck size={17} /> Browse material listings</li>
              <li><CircleCheck size={17} /> View photos and descriptions</li>
              <li><CircleCheck size={17} /> Contact vendors through enquiries</li>
            </ul>
            <Link to="/register?type=individual" className="home-account-btn">
              Join as Individual <ArrowRight size={17} />
            </Link>
          </article>

          <article className="home-account-card home-vendor-card">
            <div className="home-account-icon gold"><Store size={27} /></div>
            <span className="home-account-label">FOR SELLERS</span>
            <h3>Vendors & Businesses</h3>
            <p>
              Create a vendor profile, upload actual material photos,
              add prices, describe quality and respond to buyer enquiries.
            </p>
            <ul>
              <li><CircleCheck size={17} /> Create a vendor profile</li>
              <li><CircleCheck size={17} /> Upload material photos</li>
              <li><CircleCheck size={17} /> Manage listings and enquiries</li>
            </ul>
            <Link to="/register?type=vendor" className="home-account-btn">
              Join as Vendor <ArrowRight size={17} />
            </Link>
          </article>
        </div>
      </section>

      {/* SELLER CTA */}
      <section className="home-seller-banner">
        <div className="container home-seller-inner">
          <div className="home-seller-icon"><Building2 size={32} /></div>
          <div className="home-seller-copy">
            <span className="home-kicker">FOR CONSTRUCTION BUSINESSES</span>
            <h2>Have surplus material? <span>Put it to use.</span></h2>
            <p>List your available stock and connect with potential buyers.</p>
          </div>
          <Link to="/register?type=vendor" className="home-seller-btn">
            Start Selling <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* PURPOSE */}
      
<section className="home-purpose-new">
  <div className="home-purpose-glow" />

  <div className="container home-purpose-layout">
    <div className="home-purpose-content">
      <span className="home-purpose-label">
        <Leaf size={16} />
        OUR PURPOSE & VISION
      </span>

      <h2>
        Construction deserves
        <span> a smarter future.</span>
      </h2>

      <p>
        Every usable material has value. NexBuild helps surplus
        construction materials find a new purpose by connecting
        vendors with people who need them.
      </p>

      <Link to="/marketplace" className="home-purpose-button">
        Explore Marketplace <ArrowRight size={18} />
      </Link>

      <div className="home-purpose-note">
        <ShieldCheck size={17} />
        <span>Connecting buyers and vendors through one platform</span>
      </div>
    </div>

    <div className="home-purpose-visual">
      <div className="home-purpose-orbit">
        <div className="home-purpose-main-icon">
          <Recycle size={53} />
        </div>
        <span className="purpose-dot purpose-dot-one" />
        <span className="purpose-dot purpose-dot-two" />
        <span className="purpose-dot purpose-dot-three" />
      </div>

      <div className="purpose-info-card purpose-card-one">
        <div className="purpose-info-icon">
          <Package size={21} />
        </div>
        <div>
          <strong>Reuse Materials</strong>
          <span>Give surplus stock another purpose</span>
        </div>
      </div>

      <div className="purpose-info-card purpose-card-two">
        <div className="purpose-info-icon">
          <Store size={21} />
        </div>
        <div>
          <strong>Connect Vendors</strong>
          <span>Bring buyers and sellers together</span>
        </div>
      </div>

      <div className="purpose-info-card purpose-card-three">
        <div className="purpose-info-icon">
          <Leaf size={21} />
        </div>
        <div>
          <strong>Reduce Waste</strong>
          <span>Support responsible material use</span>
        </div>
      </div>
    </div>
  </div>

  <div className="container home-purpose-bottom">
    <span>NEXBUILD</span>
    <span>Reuse resources. Rebuild the future.</span>
    <Link to="/marketplace">
      Discover more <ArrowRight size={15} />
    </Link>
  </div>
</section>


    </main>
  );
}
