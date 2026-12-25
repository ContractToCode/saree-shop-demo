import { Link, NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  Menu,
  Search,
  ShoppingBag,
  Heart,
  ArrowLeft,
  ChevronRight,
} from "lucide-react";
import { AnimatePresence } from "motion/react";
import { collection, edits, search, money } from "./catalog";
import { useShop } from "./store";
import { Lines } from "./Orders";
import { Save, Photo } from "./ui";
import { Dialog } from "./dialog";
function Finder() {
  const [q, set] = useState(""),
    go = useNavigate();
  return (
    <>
      <h2>Search</h2>
      <form
        className="flex mb-6"
        onSubmit={(e) => {
          e.preventDefault();
          go("/search?q=" + encodeURIComponent(q));
        }}
      >
        <input
          autoFocus
          aria-label="Search catalogue"
          placeholder="Try Banarasi or emerald"
          value={q}
          onChange={(e) => set(e.target.value)}
        />
        <button className="btn" aria-label="See results">
          <Search />
        </button>
      </form>
      {search(q).map((p) => (
        <Link key={p.id} className="line compact" to={"/product/" + p.id}>
          <Photo id={p.image} />
          <div>
            <h3>{p.name}</h3>
            {money(p.price)}
          </div>
        </Link>
      ))}
      {!search(q).length && "No matching sarees"}
    </>
  );
}
export function Header({ checkout }: { checkout: boolean }) {
  const { open, panel, count, subtotal, add, remaining } = useShop();
  const brand = (
    <Link className="brand" to="/">
      ORDHANI
    </Link>
  );
  const links = (
    <>
      <NavLink to="/collection">Sarees</NavLink>
      <button onClick={() => open("collections")}>
        Collections
        <ChevronRight size={18} />
      </button>
      <Link to="/collection?sort=Newest">New Arrivals</Link>
      <Link to="/#craft">Our Craft</Link>
    </>
  );
  return checkout ? (
    <header>
      <nav className="wrap between">
        <Link to="/bag">
          <ArrowLeft size={16} /> Return to bag
        </Link>
        {brand}
        <span>Demo checkout</span>
      </nav>
    </header>
  ) : (
    <>
      <div className="announcement">
        Complimentary Shipping <span>on Orders </span>Above ₹5,000
      </div>
      <header className="shopHeader">
        <nav className="wrap between">
          <div className="desktop">{links}</div>
          <button
            className="mobile"
            aria-label="Open menu"
            onClick={() => open("menu")}
          >
            <Menu />
          </button>
          {brand}
          <div>
            <button aria-label="Search" onClick={() => open("search")}>
              <Search className="mobile" />
              <span>Search</span>
            </button>
            <NavLink className="desktop" to="/account">
              Account
            </NavLink>
            <NavLink className="desktop" to="/wishlist">
              <Heart />
              Wishlist
            </NavLink>
            <button
              aria-label={"Bag (" + count + ")"}
              onClick={() => open("bag")}
            >
              <ShoppingBag />
              <span>Bag ({count})</span>
              {count > 0 && <b className="mobile">{count}</b>}
            </button>
          </div>
        </nav>
      </header>
      <AnimatePresence>
        {panel && (
          <Dialog
            key={typeof panel === "string" ? panel : panel.id}
            title={typeof panel === "string" ? panel : panel.name}
            close={() => open(null)}
            left={panel === "menu" || panel === "collections"}
          >
            {panel === "search" ? (
              <Finder />
            ) : panel === "menu" ? (
              <div className="menu">
                {brand}
                {links}
                <Link to="/wishlist">Wishlist</Link>
                <Link to="/account">Account</Link>
                <Link to="/#story">Our story</Link>
              </div>
            ) : panel === "collections" ? (
              <div className="menu">
                <button className="backMenu label" onClick={() => open("menu")}>
                  <ArrowLeft size={16} /> Menu
                </button>
                <h2>Collections</h2>
                {edits.map((s, i) => (
                  <Link key={s} to={collection(i)}>
                    <Photo id={"h" + (i + 2)} />
                    {s}
                  </Link>
                ))}
                <Link className="label" to="/collection">
                  Shop all sarees
                </Link>
              </div>
            ) : panel === "bag" ? (
              <>
                <h2>Your Shopping Bag ({count})</h2>
                <Lines />
                {count ? (
                  <div className="bagActions">
                    <div className="between my-8">
                      <h3>Subtotal</h3>
                      {money(subtotal)}
                    </div>
                    <Link className="btn w-full" to="/checkout">
                      Checkout
                    </Link>
                    <Link
                      className="btn outlineBtn w-full mt-3"
                      onClick={() => open(null)}
                      to="/bag"
                    >
                      View bag
                    </Link>
                  </div>
                ) : (
                  <Link className="btn" to="/collection">
                    Explore collection
                  </Link>
                )}
              </>
            ) : (
              <>
                <Photo className="preview" id={panel.image} alt={panel.name} />
                <div className="between">
                  <h2>{panel.name}</h2>
                  <Save p={panel} />
                </div>
                {money(panel.price)} · {panel.fabric}
                <p>{panel.description}</p>
                <button className="btn w-full" onClick={() => add(panel)}>
                  {remaining(panel) ? "Add to bag" : "View bag"}
                </button>
                <Link
                  className="btn outlineBtn w-full mt-3"
                  to={"/product/" + panel.id}
                >
                  View details
                </Link>
              </>
            )}
          </Dialog>
        )}
      </AnimatePresence>
    </>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <Link className="brand" to="/">
              ORDHANI
            </Link>
            <small>The House of Indian Sarees</small>
            <p>
              Heritage, woven into elegance. Handloom sarees crafted in Varanasi
              and Kanchipuram for collectors worldwide.
            </p>
          </div>
          <div>
            <small>The house</small>
            <Link to="/#story">About us</Link>
            <Link to="/#craft">Our craft</Link>
            <Link to="/#collections">Collections</Link>
          </div>
          <div>
            <small>Client care</small>
            <Link to="/account">My account</Link>
            <Link to="/wishlist">Wishlist</Link>
            <Link to="/bag">Shopping bag</Link>
          </div>
          <div>
            <small>Discover</small>
            <Link to="/#gallery">Instagram gallery</Link>
            <Link to="/search">Search</Link>
          </div>
        </div>
        <div className="between total">
          <small>© 2026 ORDHANI</small>
          <small>Varanasi · Kanchipuram · Mumbai</small>
        </div>
      </div>
    </footer>
  );
}
