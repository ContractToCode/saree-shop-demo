import { Link } from "react-router-dom";
import { Heart, Minus, Plus, Eye } from "lucide-react";
import { type Product, money } from "./catalog";
import { useShop } from "./store";
export function Photo({
  id,
  alt = "",
  className = "",
  priority = false,
}: {
  id: string;
  alt?: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <img
      className={className}
      alt={alt}
      src={"/" + id + ".webp"}
      srcSet={
        priority
          ? undefined
          : "/" +
            id +
            "-sm.webp 480w, /" +
            id +
            ".webp " +
            (["h1", "h13"].includes(id) ? 1376 : id === "h11" ? 1200 : 896) +
            "w"
      }
      sizes={priority ? undefined : "auto, (max-width: 700px) 90vw, 40vw"}
      fetchPriority={priority ? "high" : "auto"}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
    />
  );
}
export function Save({ p }: { p: Product }) {
  const { saved, toggle } = useShop();
  return (
    <button
      className="save"
      aria-label={"Wishlist " + p.name}
      aria-pressed={saved.includes(p.id)}
      onClick={() => toggle(p.id)}
    >
      <Heart size={18} fill={saved.includes(p.id) ? "currentColor" : "none"} />
    </button>
  );
}
export function Quantity({
  value,
  max,
  onChange,
}: {
  value: number;
  max: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="quantity">
      <button
        aria-label="Decrease quantity"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
      >
        <Minus size={14} />
      </button>
      {value}
      <button
        aria-label="Increase quantity"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        <Plus size={14} />
      </button>
    </div>
  );
}
export function Grid({
  list,
  home = false,
}: {
  list: Product[];
  home?: boolean;
}) {
  const { open, add, remaining } = useShop();
  return (
    <div className={"grid products " + (home ? "homeGrid" : "")}>
      {list.map((p) => (
        <article key={p.id}>
          <div className="relative">
            <Link to={"/product/" + p.id} className="portrait">
              <Photo id={p.image} alt={p.name} />
              {p.id === "royal" && <Photo id="p2" className="alternate" />}
            </Link>
            <Save p={p} />
            <button
              className="peek"
              aria-label={"Preview " + p.name}
              onClick={() => open(p)}
            >
              <Eye size={18} />
            </button>
          </div>
          <Link className="block" to={"/product/" + p.id}>
            <small>{p.fabric}</small>
            <h3>{p.name}</h3>
            {money(p.price)}
          </Link>
          <div className="between actions">
            <button aria-label={"Quick view " + p.name} onClick={() => open(p)}>
              <Eye size={18} />
              <span>Quick view</span>
            </button>
            {home ? (
              <Link to={"/product/" + p.id}>View details</Link>
            ) : (
              <button onClick={() => add(p)}>
                {remaining(p) ? "Add to bag" : "View bag"}
              </button>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
export function Empty({ title }: { title: string }) {
  return (
    <section className="wrap space text-center">
      <h1>{title}</h1>
      <Link className="btn" to="/collection">
        Explore collection
      </Link>
    </section>
  );
}
