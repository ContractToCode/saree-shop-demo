import { Link, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import { money, findProduct } from "./catalog";
import { useShop } from "./store";
import { Quantity, Photo, Empty } from "./ui";
export function Lines({ compact = false }: { compact?: boolean }) {
  const { items, remaining, change } = useShop();
  return items.map(({ p, qty, stitched }, i) => (
    <div key={p.id + stitched} className={"line " + (compact ? "compact" : "")}>
      <Link to={"/product/" + p.id}>
        <Photo id={p.image} alt={p.name} />
      </Link>
      <div className="grow">
        <small>{p.fabric}</small>
        <Link to={"/product/" + p.id}>
          <h3>{p.name}</h3>
        </Link>
        {p.color} ·{" "}
        {stitched ? "Tailoring (+ ₹1,500)" : "Unstitched blouse included"}
        {compact ? (
          <div>Qty {qty}</div>
        ) : (
          <div className="between mt-4">
            <Quantity
              value={qty}
              max={remaining(p) + qty}
              onChange={(v) => change(i, v)}
            />
            <button className="label" onClick={() => change(i, 0)}>
              Remove
            </button>
          </div>
        )}
      </div>
      <strong>{money(qty * (p.price + (stitched ? 1500 : 0)))}</strong>
    </div>
  ));
}
export function Summary({ shipping = 0 }: { shipping?: number }) {
  const { subtotal } = useShop();
  return (
    <>
      <div className="between">
        Subtotal <span>{money(subtotal)}</span>
      </div>
      <div className="between">
        Insured shipping{" "}
        <small className="green">
          {shipping ? money(shipping) : "Complimentary"}
        </small>
      </div>
      <div className="between">
        Archival muslin packaging <small>Included</small>
      </div>
      <div className="between total">
        <small>Total (INR)</small>
        <h3>{money(subtotal + shipping)}</h3>
      </div>
    </>
  );
}
export function Bag() {
  const { count } = useShop();
  return count ? (
    <section className="wrap space">
      <small>Your selection</small>
      <div className="between rule">
        <h1>Shopping Bag</h1>
        <Link className="label" to="/collection">
          Continue exploring
        </Link>
      </div>
      <div className="columns">
        <div>
          <Lines />
        </div>
        <aside>
          <h3>Order Summary</h3>
          <Summary />
          <Link className="btn w-full" to="/checkout">
            Proceed to checkout
          </Link>
          <p>
            Taxes included. Each saree arrives wrapped in muslin with care
            instructions.
          </p>
        </aside>
      </div>
    </section>
  ) : (
    <Empty title="Your shopping bag is empty" />
  );
}
const fields = [
  "Full name",
  "Email address",
  "Phone number",
  "Street address",
  "City",
  "State",
  "PIN code",
];
function fieldError(input: HTMLInputElement) {
  if (!input.value.trim())
    return input.name === "PIN code"
      ? "Enter your PIN code."
      : "Enter your " + input.name.toLowerCase() + ".";
  if (input.validity.valid) return "";
  switch (input.name) {
    case "Email address":
      return "Use an email address like name@example.com.";
    case "Phone number":
      return "Enter a 10-digit Indian mobile number, with or without +91.";
    case "PIN code":
      return "Enter a 6-digit Indian PIN starting with 1–9.";
    default:
      return "Check this field.";
  }
}
export function Checkout() {
  const { count, subtotal, profile, orders, bag, update } = useShop(),
    go = useNavigate();
  const [fee, set] = useState(0),
    [payment, pay] = useState("Card");
  const [errors, setErrors] = useState<Record<string, string>>({});
  function validate(input: HTMLInputElement) {
    const { name } = input;
    const message = fieldError(input);
    setErrors((previous) => ({ ...previous, [name]: message }));
  }
  function field(name: string) {
    const i = fields.indexOf(name);
    const id = "checkout-" + i;
    return (
      <div key={name} className={i === 2 || i === 3 ? "col-span-full" : ""}>
        <label htmlFor={id}>{name}</label>
        <input
          id={id}
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? id + "-error" : undefined}
          inputMode={i === 6 ? "numeric" : undefined}
          onBlur={(e) => validate(e.currentTarget)}
          onChange={(e) => {
            if (errors[name]) validate(e.currentTarget);
          }}
          required
          name={name}
          defaultValue={profile[name]}
          type={i === 1 ? "email" : i === 2 ? "tel" : "text"}
          autoComplete={
            [
              "name",
              "email",
              "tel",
              "street-address",
              "address-level2",
              "address-level1",
              "postal-code",
            ][i]
          }
          pattern={
            i === 6
              ? "[1-9][0-9]{5}"
              : i === 2
                ? "(?:\\+91 ?)?[6-9][0-9]{9}"
                : i === 1
                  ? undefined
                  : ".*\\S.*"
          }
        />
        <div className="fieldError" id={id + "-error"} aria-live="polite">
          {errors[name]}
        </div>
      </div>
    );
  }
  return count ? (
    <form
      className="wrap columns space checkout"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const inputs = Array.from(
          e.currentTarget.querySelectorAll<HTMLInputElement>("input[required]"),
        );
        const issues = Object.fromEntries(
          inputs.map((input) => [input.name, fieldError(input)]),
        );
        setErrors(issues);
        const first = inputs.find((input) => issues[input.name]);
        if (first) {
          first.focus();
          return;
        }
        const form = new FormData(e.currentTarget),
          number = "OR" + Date.now().toString().slice(-9);
        update({
          bag: [],
          profile: Object.fromEntries(
            fields.map((k) => [k, String(form.get(k)).trim()]),
          ),
          orders: [
            {
              number,
              total: subtotal + fee,
              items: bag,
              date: new Date().toLocaleDateString("en-IN"),
              delivery: fee ? "1–2 business days" : "3–5 business days",
              payment,
            },
            ...orders,
          ],
        });
        go("/confirmation/" + number, { replace: true });
      }}
    >
      <div>
        <h1>1. Client Details</h1>
        <div className="grid grid-cols-2 gap-4">
          {fields.slice(0, 3).map(field)}
        </div>
        <h2>2. Delivery Address</h2>
        <div className="grid grid-cols-3 gap-4">
          {fields.slice(3).map(field)}
        </div>
        <h2>3. Shipping Method</h2>
        {[0, 750].map((f) => (
          <label className="choice" key={f}>
            <input
              type="radio"
              name="shipping"
              checked={fee === f}
              onChange={() => set(f)}
            />
            <span className="grow">
              {f ? "Express air dispatch" : "Complimentary insured courier"}
              <small>{f ? "1–2" : "3–5"} business days</small>
            </span>
            {f ? "₹750" : "Free"}
          </label>
        ))}
        <h2>4. Payment</h2>
        <p>
          Demo checkout for India. Use sample details. Information stays on this
          device. No payment or shipment will be made.
        </p>
        <div className="flex gap-3">
          {["Card", "UPI", "Cash on delivery"].map((method) => (
            <label className="choice grow" key={method}>
              <input
                type="radio"
                name="payment"
                checked={method === payment}
                onChange={() => pay(method)}
              />
              {method}
            </label>
          ))}
        </div>
      </div>
      <aside>
        <h3>In Your Bag ({count})</h3>
        <Lines compact />
        <Summary shipping={fee} />
        <button className="btn w-full">
          Place demo order · {money(subtotal + fee)}
        </button>
      </aside>
    </form>
  ) : (
    <Empty title="Your bag is empty" />
  );
}
export function Account() {
  const { profile, orders, saved, update } = useShop(),
    { number } = useParams();
  const list = number ? orders.filter((o) => o.number === number) : orders;
  if (number && !list.length) return <Empty title="Order unavailable" />;
  return (
    <section className="wrap space columns">
      <div>
        <small>
          {number ? "Demo order · No payment taken" : "Your private archive"}
        </small>
        <h1>{number ? "Order confirmed" : "My Account"}</h1>
        {number ? (
          <p>
            Thank you, {profile["Full name"]}. Your simulated order is saved on
            this device.
          </p>
        ) : (
          <>
            <h3>{profile["Full name"] || "Guest"}</h3>
            <p>
              {fields
                .slice(1)
                .map((k) => profile[k])
                .filter(Boolean)
                .join(" · ") ||
                "Your delivery details will appear here after checkout."}
            </p>
            {profile.City && (
              <button
                className="label underline mb-6"
                onClick={() => update({ profile: {} })}
              >
                Clear saved details
              </button>
            )}
          </>
        )}
        <div className="flex flex-wrap gap-3">
          <Link className="btn" to="/collection">
            Explore collection
          </Link>
          <Link
            className="btn outlineBtn"
            to={number ? "/account" : "/wishlist"}
          >
            {number ? "My account" : "Wishlist (" + saved.length + ")"}
          </Link>
        </div>
      </div>
      <aside>
        <h3>{number ? "Order summary" : "Demo orders"}</h3>
        {!list.length && "No orders yet."}
        {list.map((o) => (
          <div className="total" key={o.number}>
            <Link to={"/confirmation/" + o.number}>
              {o.number} · {o.date}
            </Link>
            {o.items.map((l, i) => (
              <p key={i}>
                {findProduct(l.id)?.name} × {l.qty}
                {l.stitched ? " · Tailored" : ""}
              </p>
            ))}
            <small>
              {o.payment} · {o.delivery}
            </small>
            <h3>{money(o.total)}</h3>
          </div>
        ))}
      </aside>
    </section>
  );
}
