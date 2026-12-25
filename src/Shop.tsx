import { useState, useLayoutEffect, useRef } from "react";
import {
  Link,
  useParams,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { ZoomIn, SlidersHorizontal } from "lucide-react";
import {
  collection,
  edits,
  findProduct,
  money,
  products,
  search,
} from "./catalog";
import { useShop } from "./store";
import { Grid, Photo, Save, Quantity, Empty } from "./ui";
import { Dialog } from "./dialog";
export function Collection({ mode = "collection" }: { mode?: string }) {
  const [params, set] = useSearchParams(),
    { saved } = useShop();
  const get = (k: string) => params.get(k) || "";
  const [expanded, expand] = useState(false);
  const active = ["edit", "fabric", "color", "price"].filter(get).length;
  function put(k: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(k, value);
    else next.delete(k);
    set(next, { replace: true, preventScrollReset: true });
  }
  const list = search(get("q")).filter(
    (p) =>
      (mode !== "wishlist" || saved.includes(p.id)) &&
      (!get("edit") || p.groups.includes(Number(get("edit")))) &&
      (!get("color") || p.color === get("color")) &&
      (!get("fabric") || p.fabric === get("fabric")) &&
      (!get("price") ||
        (get("price") === "Under ₹20,000"
          ? p.price < 20000
          : p.price >= 20000)),
  );
  if (get("sort") === "Newest") list.reverse();
  if (get("sort").startsWith("Price"))
    list.sort(
      (a, b) => (a.price - b.price) * (get("sort").endsWith("high") ? 1 : -1),
    );
  function select(k: string, title: string, values: string[]) {
    return (
      <select
        aria-label={title}
        value={get(k)}
        onChange={(e) => put(k, e.target.value)}
      >
        <option value="">{title}</option>
        {values.map((v, i) => (
          <option key={v} value={k === "edit" ? i : v}>
            {v}
          </option>
        ))}
      </select>
    );
  }
  return (
    <>
      {mode === "collection" ? (
        <section className="hero archive">
          <div className="scene">
            <Photo priority id="h13" />
          </div>
          <div className="wrap heroBody">
            <small className="eyebrow">Curated archive · Edition IV</small>
            <h1>
              {get("edit")
                ? edits[+get("edit")]
                : get("sort") === "Newest"
                  ? "NEW ARRIVALS"
                  : "THE HOUSE ARCHIVE"}
            </h1>
            <p>
              Handwoven Katan Banarasi, Kanjivaram and bridal heirloom silks,
              selected from the looms of Varanasi and Kanchipuram.
            </p>
          </div>
        </section>
      ) : (
        <h1 className="wrap pt-14">
          {mode === "search" ? "Search" : "My Wishlist"}
        </h1>
      )}
      <div className="wrap">
        <div className="filters">
          <input
            type="search"
            aria-label="Search sarees"
            placeholder="Search sarees"
            value={get("q")}
            onChange={(e) => put("q", e.target.value)}
          />
          <button
            className="filterToggle label"
            aria-expanded={expanded}
            aria-controls="refinements"
            onClick={() => expand(!expanded)}
          >
            <SlidersHorizontal size={16} />
            Filters{active ? " (" + active + ")" : ""}
          </button>
          <div id="refinements" className={expanded ? "expanded" : ""}>
            {select("edit", "All collections", edits)}
            {select("fabric", "All fabrics", [
              ...new Set(products.map((p) => p.fabric)),
            ])}
            {select("color", "All colours", [
              ...new Set(products.map((p) => p.color)),
            ])}
            {select("price", "All prices", [
              "Under ₹20,000",
              "₹20,000 and above",
            ])}
          </div>
          <small aria-live="polite">
            {list.length} {list.length === 1 ? "piece" : "pieces"}
          </small>
          {select("sort", "Featured", [
            "Price low to high",
            "Price high to low",
            "Newest",
          ])}
        </div>
        {params.size > 0 && (
          <button className="underline mt-3" onClick={() => set({})}>
            Reset filters
          </button>
        )}
        <div className="results py-12">
          {list.length ? (
            <Grid list={list} />
          ) : (
            <Empty
              title={
                mode === "wishlist" && !saved.length
                  ? "Your wishlist is empty"
                  : "No matching sarees"
              }
            />
          )}
        </div>
      </div>
    </>
  );
}
export function ProductPage() {
  const p = findProduct(useParams().id || ""),
    { add, remaining, open } = useShop(),
    go = useNavigate();
  const [photo, setPhoto] = useState(0),
    [zoom, setZoom] = useState(false),
    [qty, setQty] = useState(1),
    [stitched, stitch] = useState(false),
    [estimate, show] = useState("");
  const zoomArea = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const purchase = useRef<HTMLDivElement>(null);
  const priceRow = useRef<HTMLDivElement>(null);
  const [priceVisible, setPriceVisible] = useState(false);
  const [showBar, setShowBar] = useState(false);
  useLayoutEffect(() => {
    const button = purchase.current;
    if (!button || !priceRow.current) return;
    const observer = new IntersectionObserver(
      ([entry]) =>
        setShowBar(!entry.isIntersecting && entry.boundingClientRect.top > 0),
      { rootMargin: "0px 0px 80px" },
    );
    observer.observe(button);
    const priceObserver = new IntersectionObserver(
      ([entry]) => setPriceVisible(entry.isIntersecting),
      { rootMargin: "0px 0px -72px", threshold: 0.5 },
    );
    priceObserver.observe(priceRow.current);
    return () => {
      observer.disconnect();
      priceObserver.disconnect();
    };
  }, [p]);
  useLayoutEffect(() => {
    const area = zoomArea.current;
    if (!zoom || !area) return;
    area.scrollLeft = (area.scrollWidth - area.clientWidth) / 2;
    area.scrollTop = (area.scrollHeight - area.clientHeight) / 2;
  }, [zoom]);
  if (!p) return <Empty title="Saree unavailable" />;
  const available = remaining(p),
    n = Math.min(qty, available),
    detail = photo === 1 && p.photos.length === 2;
  return (
    <div className="wrap">
      <nav className="crumb">
        <Link to="/">Home</Link> /{" "}
        <Link to={collection(p.groups[0])}>{edits[p.groups[0]]}</Link> /{" "}
        {p.name}
      </nav>
      <div className="detail">
        <div className="viewer">
          <div className="thumbs">
            {p.photos.map((id, i) => (
              <button
                key={i}
                aria-label={"Image " + (i + 1)}
                aria-pressed={photo === i}
                onClick={() => setPhoto(i)}
                onKeyDown={(event) => {
                  const step = ["ArrowRight", "ArrowDown"].includes(event.key)
                    ? 1
                    : ["ArrowLeft", "ArrowUp"].includes(event.key)
                      ? -1
                      : 0;
                  if (!step) return;
                  event.preventDefault();
                  const next = (i + step + p.photos.length) % p.photos.length;
                  setPhoto(next);
                  event.currentTarget.parentElement
                    ?.querySelectorAll("button")
                    [next].focus();
                }}
              >
                <Photo
                  id={id}
                  className={i === 1 && p.photos.length === 2 ? "magnify" : ""}
                />
              </button>
            ))}
          </div>
          <button
            className="mainPhoto"
            onTouchStart={(e) => {
              const finger = e.touches[0];
              touch.current =
                e.touches.length === 1
                  ? { x: finger.clientX, y: finger.clientY }
                  : null;
            }}
            onTouchCancel={() => (touch.current = null)}
            onTouchEnd={(e) => {
              const start = touch.current;
              touch.current = null;
              if (!start) return;
              const dx = e.changedTouches[0].clientX - start.x;
              const dy = e.changedTouches[0].clientY - start.y;
              if (Math.abs(dx) > 38 && Math.abs(dx) > Math.abs(dy) * 1.5)
                setPhoto(
                  (current) =>
                    (current + (dx < 0 ? 1 : -1) + p.photos.length) %
                    p.photos.length,
                );
            }}
            onClick={() => setZoom(true)}
          >
            <Photo
              key={photo}
              priority
              id={p.photos[photo]}
              alt={p.name}
              className={detail ? "magnify" : ""}
            />
            <span>
              <ZoomIn size={16} />
              Inspect weave
            </span>
          </button>
        </div>
        <div className="info">
          <small>{edits[p.groups[0]]} · Handloom heirloom</small>
          <div className="between">
            <h1>{p.name}</h1>
            <Save p={p} />
          </div>
          <div className="between" ref={priceRow}>
            <h3>
              {money(p.price)}{" "}
              {p.original > 0 && <del>{money(p.original)}</del>}
            </h3>
            <small className="green" aria-live="polite">
              {available
                ? "In stock · " + available + " available"
                : "All pieces in bag"}
            </small>
          </div>
          Inclusive of all taxes. Complimentary shipping.
          <p>{p.description}</p>
          <div className="grid grid-cols-2 gap-5">
            <div>
              <small>Fabric</small>
              {p.fabric}
            </div>
            <div>
              <small>Colour</small>
              {p.color}
            </div>
            <div>
              <small>Dimensions</small>5.5 m saree + 0.8 m blouse
            </div>
            <div>
              <small>Delivery estimate</small>3–5 business days
            </div>
          </div>
          <div ref={purchase} className="purchase">
            <small className="mt-6 mb-2">Blouse piece option</small>
            <div className="flex gap-2">
              {["Unstitched · Included", "Tailoring + ₹1,500"].map(
                (label, i) => (
                  <button
                    key={label}
                    aria-pressed={stitched === !!i}
                    className={
                      "btn flex-1 " + (stitched === !!i ? "" : "outlineBtn")
                    }
                    onClick={() => stitch(!!i)}
                  >
                    {label}
                  </button>
                ),
              )}
            </div>
            {available ? (
              <>
                <div className="flex gap-3 my-4">
                  <Quantity value={n} max={available} onChange={setQty} />
                  <button
                    className="btn flex-1"
                    onClick={() => add(p, n, stitched)}
                  >
                    Add to bag
                  </button>
                </div>
                <button
                  className="btn outlineBtn w-full"
                  onClick={() => {
                    add(p, n, stitched, false);
                    go("/checkout");
                  }}
                >
                  Buy now
                </button>
              </>
            ) : (
              <button className="btn w-full my-4" onClick={() => open("bag")}>
                All pieces in bag · View bag
              </button>
            )}
          </div>
          {showBar && (
            <div className="buyBar">
              {!priceVisible && (
                <div>
                  <small>{n > 1 ? n + " pieces" : "Price"}</small>
                  <h3>{money((n || 1) * (p.price + (stitched ? 1500 : 0)))}</h3>
                </div>
              )}
              <button
                className="btn"
                onClick={() =>
                  available
                    ? purchase.current?.scrollIntoView({
                        block: "center",
                        behavior: matchMedia("(prefers-reduced-motion: reduce)")
                          .matches
                          ? "instant"
                          : "smooth",
                      })
                    : open("bag")
                }
              >
                {available ? "Choose options" : "View bag"}
              </button>
            </div>
          )}
          <details open>
            <summary>Product details & craft</summary>Handwoven in{" "}
            {p.fabric.includes("Kanjivaram") ? "Kanchipuram" : "Varanasi"} with
            a woven border. Subtle variations in the weave are characteristic of
            work on a handloom.
          </details>
          <details>
            <summary>Care instructions</summary>Dry clean only. Wrap in muslin,
            store away from sunlight and refold periodically.
          </details>
          <details>
            <summary>Check delivery</summary>
            <form
              className="flex"
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                const pin = e.currentTarget.querySelector("input")!;
                if (!pin.validity.valid) {
                  show("Enter a 6-digit Indian PIN starting with 1–9.");
                  pin.focus();
                  return;
                }
                show("Estimated delivery in India within 3–5 business days.");
              }}
            >
              <input
                required
                pattern="[1-9][0-9]{5}"
                aria-label="Delivery PIN"
                inputMode="numeric"
                aria-invalid={estimate.startsWith("Enter")}
                aria-describedby="pin-feedback"
                placeholder="6-digit PIN"
                onChange={() => show("")}
              />
              <button className="btn">Check</button>
            </form>
            <div id="pin-feedback" role="status">
              {estimate}
            </div>
          </details>
        </div>
      </div>
      <section className="space">
        <h2>You May Also Treasure</h2>
        <Grid list={products.filter((x) => x !== p).slice(0, 3)} />
      </section>
      {zoom && (
        <Dialog close={() => setZoom(false)}>
          <div
            ref={zoomArea}
            className="zoom"
            tabIndex={0}
            aria-label="Zoomed weave. Use arrow keys to pan."
            onPointerMove={(e) => {
              if (e.pointerType !== "mouse") return;
              const el = e.currentTarget;
              const box = el.getBoundingClientRect();
              el.scrollLeft =
                ((el.scrollWidth - el.clientWidth) * (e.clientX - box.left)) /
                box.width;
              el.scrollTop =
                ((el.scrollHeight - el.clientHeight) * (e.clientY - box.top)) /
                box.height;
            }}
          >
            <Photo priority id={p.photos[photo]} alt={p.name} />
          </div>
        </Dialog>
      )}
    </div>
  );
}
