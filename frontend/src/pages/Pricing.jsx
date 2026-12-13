
import { Link } from "react-router-dom";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Free Individual",
    price: "0",
    period: "forever",
    type: "individual",
    description: "For people looking to source construction materials.",
    features: [
      "Create an individual account",
      "Browse material listings",
      "View seller and material details",
      "Send enquiries to vendors"
    ]
  },
  {
    name: "Individual Premium",
    price: "1,499",
    period: "per month",
    type: "individual",
    description: "For individuals who need additional account benefits.",
    features: [
      "All individual free features",
      "Premium account status",
      "Premium support"
    ]
  },
  {
    name: "Vendor Premium",
    price: "4,999",
    period: "per month",
    type: "vendor",
    description: "For businesses and material suppliers.",
    features: [
      "Vendor business profile",
      "Upload and manage material listings",
      "Receive buyer enquiries",
      "Premium account status",
      "Premium support"
    ]
  }
];

export default function Pricing() {
  return (
    <main className="section container">
      <div className="center-heading page-heading">
        <span className="eyebrow">NEXBUILD MEMBERSHIP</span>
        <h1>Simple plans for <span>every account</span></h1>
        <p>Choose the account that matches the way you use NexBuild.</p>
      </div>

      <div className="pricing-grid">
        {plans.map((plan, index) => (
          <article className={`pricing-card ${index === 2 ? "pricing-featured" : ""}`} key={plan.name}>
            <span className="eyebrow">{plan.type === "vendor" ? "BUSINESS ACCOUNT" : "INDIVIDUAL ACCOUNT"}</span>
            <h2>{plan.name}</h2>
            <p>{plan.description}</p>
            <div className="plan-price">
              <strong>PKR {plan.price}</strong>
              <span> / {plan.period}</span>
            </div>

            <ul>
              {plan.features.map(feature => (
                <li key={feature}><Check size={17} /> {feature}</li>
              ))}
            </ul>

            <Link
              to={`/register?type=${plan.type}&plan=${encodeURIComponent(plan.name)}`}
              className="primary-btn full-btn"
            >
              Choose this plan
            </Link>
          </article>
        ))}
      </div>

      <div className="fee-note">
        <h3>One-time listing fee</h3>
        <p>
          PKR 500 per material listing. A listing should only become active
          after the payment has been verified by the backend.
        </p>
      </div>
    </main>
  );
}
