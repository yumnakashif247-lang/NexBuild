
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, MapPin, ArrowRight } from "lucide-react";
import api from "../services/api";

const categories = [
  "All",
  "Bricks & Blocks",
  "Tiles & Flooring",
  "Doors & Windows",
  "Pipes & Plumbing",
  "Tools & Equipment",
  "Other Materials"
];

function getImageUrl(image) {
  if (!image) return "/material-placeholder.png";

  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  const backendURL = (api.defaults.baseURL || "http://localhost:5000/api")
    .replace(/\/api\/?$/, "")
    .replace(/\/$/, "");

  if (image.startsWith("/uploads/")) {
    return `${backendURL}${image}`;
  }

  if (image.startsWith("uploads/")) {
    return `${backendURL}/${image}`;
  }

  return `${backendURL}/uploads/${image}`;
}

export default function Marketplace() {
  const [params] = useSearchParams();
  const [search, setSearch] = useState(params.get("search") || "");
  const [category, setCategory] = useState(params.get("category") || "All");
  const [sort, setSort] = useState("newest");
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadMaterials() {
      setLoading(true);
      setError("");

      try {
        const response = await api.get("/materials", {
          params: {
            search,
            category: category === "All" ? "" : category,
            sort
          }
        });

        if (active) {
          setMaterials(response.data.materials || []);
        }
      } catch (err) {
        if (active) {
          setMaterials([]);
          setError(
            err.response?.data?.message ||
            "Marketplace server is unavailable. Please start the backend."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    const timer = setTimeout(loadMaterials, 250);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [search, category, sort]);

  return (
    <main className="section container">
      <div className="page-heading">
        <span className="eyebrow">NEXBUILD MARKETPLACE</span>
        <h1>
          Find construction <span>materials</span>
        </h1>
        <p>
          Compare material details, prices, quantities and seller information.
        </p>
      </div>

      <div className="market-tools">
        <div className="search-field">
          <Search size={19} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search material or location..."
          />
        </div>

        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
        >
          {categories.map(item => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={e => setSort(e.target.value)}
        >
          <option value="newest">Newest listings</option>
          <option value="price-low">Price: low to high</option>
          <option value="price-high">Price: high to low</option>
        </select>
      </div>

      {loading && <p className="muted">Loading materials...</p>}

      {error && <p className="form-error">{error}</p>}

      {!loading && !error && (
        <>
          <p className="muted">
            {materials.length} listings found
          </p>

          {materials.length > 0 ? (
            <div className="product-grid">
              {materials.map(item => (
                <article className="product-card" key={item._id}>
                  <Link to={`/materials/${item._id}`}>
                    <div className="product-image-wrap">
                      <img
                        src={getImageUrl(item.images?.[0])}
                        alt={item.name || "Construction material"}
                        onError={e => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = "/material-placeholder.png";
                        }}
                      />

                      <span className="condition-label">
                        {item.condition}
                      </span>
                    </div>
                  </Link>

                  <div className="product-info">
                    <span className="product-category">
                      {item.category}
                    </span>

                    <h3>{item.name}</h3>

                    <p className="location-line">
                      <MapPin size={15} />
                      {item.location}, {item.city}
                    </p>

                    <div className="product-price-row">
                      <div>
                        <strong>
                          PKR {Number(item.price).toLocaleString("en-PK")}
                        </strong>
                        <small>
                          {item.unit ? `per ${item.unit}` : ""}
                        </small>
                      </div>

                      <Link
                        to={`/materials/${item._id}`}
                        className="round-arrow"
                      >
                        <ArrowRight size={18} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No materials found</h3>
              <p>
                Try another search or select a different category.
              </p>
            </div>
          )}
        </>
      )}
    </main>
  );
}
