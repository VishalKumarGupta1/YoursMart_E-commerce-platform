import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";

const shopCategories = [
  "Men",
  "Women",
  "Kids",
  "Electronics",
  "Footwear",
  "Accessories",
];

const careLinks = [
  { label: "My account", to: "/shop/account" },
  { label: "My profile", to: "/shop/view-profile" },
  { label: "Order history", to: "/shop/account" },
  { label: "Checkout", to: "/shop/checkout" },
];

const Footer = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  const shopByCategory = (category) => {
    sessionStorage.setItem(
      "filters",
      JSON.stringify({ category: [category], brand: [] })
    );
    navigate("/shop/listing");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubscribe = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
    setEmail("");
  };

  const backToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="border-t border-line bg-ink text-ivory">
      <div className="mx-auto max-w-[1500px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr] lg:gap-16">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-champagne" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-champagne-light">
                The house of
              </span>
            </div>
            <Link
              to="/shop/home"
              className="mt-4 inline-block font-display text-4xl tracking-[0.14em] text-ivory transition-colors hover:text-champagne-light sm:text-5xl"
            >
              YOURSMART
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/60">
              Considered design for the everyday. A curated edit of pieces
              chosen to be kept, not replaced.
            </p>

            <form onSubmit={handleSubscribe} className="mt-8 max-w-md">
              <label
                htmlFor="footer-email"
                className="text-[10px] uppercase tracking-[0.28em] text-ivory/50"
              >
                Join the list
              </label>
              <div className="mt-3 flex items-center border-b border-ivory/25 transition-colors focus-within:border-champagne">
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Your email address"
                  className="w-full bg-transparent py-3 text-sm text-ivory placeholder:text-ivory/40 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to the list"
                  className="flex h-10 w-10 shrink-0 items-center justify-center text-ivory transition-colors hover:text-champagne-light"
                >
                  <ArrowForwardIcon sx={{ fontSize: 18 }} />
                </button>
              </div>
              <p
                aria-live="polite"
                className="mt-3 min-h-5 text-[10px] uppercase tracking-[0.2em] text-champagne-light"
              >
                {joined ? "You're on the list. Welcome to the house." : ""}
              </p>
            </form>
          </div>

          <div>
            <h3 className="text-[10px] uppercase tracking-[0.28em] text-ivory/50">
              Shop
            </h3>
            <ul className="mt-5 space-y-3">
              <li>
                <Link
                  to="/shop/listing"
                  className="text-sm text-ivory/70 transition-colors hover:text-champagne-light"
                >
                  The collection
                </Link>
              </li>
              {shopCategories.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => shopByCategory(category)}
                    className="text-sm text-ivory/70 transition-colors hover:text-champagne-light"
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] uppercase tracking-[0.28em] text-ivory/50">
              Client care
            </h3>
            <ul className="mt-5 space-y-3">
              {careLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-ivory/70 transition-colors hover:text-champagne-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <h3 className="text-[10px] uppercase tracking-[0.28em] text-ivory/50">
                Assistance
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ivory/60">
                Stylists available seven days a week, from nine to nine.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-ivory/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[10px] uppercase tracking-[0.22em] text-ivory/45">
            © {new Date().getFullYear()} YoursMart. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="hidden text-[10px] uppercase tracking-[0.22em] text-ivory/45 sm:block">
              Considered design, quietly delivered.
            </span>
            <button
              type="button"
              onClick={backToTop}
              className="group flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-ivory/60 transition-colors hover:text-champagne-light"
            >
              Back to top
              <ArrowUpwardIcon
                sx={{ fontSize: 14 }}
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
