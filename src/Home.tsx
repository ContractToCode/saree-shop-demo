import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { products, edits, themes, collection } from "./catalog";
import { Grid, Photo } from "./ui";
import { useShop } from "./store";
export function Home() {
  const { newsletter, update } = useShop(),
    [quote, setQuote] = useState(0);
  const rail = useRef<HTMLDivElement>(null);
  const [edit, setEdit] = useState(0);
  function move(direction: number) {
    const container = rail.current;
    if (!container) return;
    const stride =
      container.children[1].getBoundingClientRect().left -
      container.children[0].getBoundingClientRect().left;
    container.scrollTo({
      left: stride * (edit + direction),
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return (
    <>
      <section className="hero">
        <div className="scene">
          <Photo
            priority
            id="h1"
            alt="Burgundy Banarasi silk with a gold zari border in a sunlit palace courtyard"
          />
        </div>
        <div className="wrap between heroBody">
          <div>
            <small className="eyebrow">
              The House of Indian Sarees
              <span> · Heritage, Woven Into Elegance</span>
            </small>
            <h1>
              THE ART OF
              <br />
              TIMELESS DRAPING
            </h1>
            <p>
              Discover the beauty of Indian craftsmanship, where every thread
              tells a story.
            </p>
            <div className="flex gap-4 heroButtons">
              <Link className="btn" to="/collection">
                Explore Collection
              </Link>
              <a className="btn outlineBtn" href="#story">
                Discover Our Story
              </a>
            </div>
          </div>
          <div className="caption">
            <small>Couture Campaign</small>Banarasi Katan Silk · Varanasi
          </div>
        </div>
      </section>
      <section className="wrap space" id="collections">
        <div className="between rule">
          <div>
            <small>Curated stories</small>
            <h2>Featured Collections</h2>
          </div>
          <Link className="label" to="/collection">
            <span className="wideCopy">View all five edits</span>
            <span className="shortCopy">All five</span>
          </Link>
        </div>
        <div
          className="edits"
          ref={rail}
          onScroll={(e) => {
            const el = e.currentTarget;
            const stride =
              el.children[1].getBoundingClientRect().left -
              el.children[0].getBoundingClientRect().left;
            if (stride > 0)
              setEdit(
                Math.max(
                  0,
                  Math.min(
                    edits.length - 1,
                    Math.round(el.scrollLeft / stride),
                  ),
                ),
              );
          }}
        >
          {edits.map((name, i) => (
            <Link className="reveal" key={name} to={collection(i)}>
              <div className="crop">
                <Photo id={"h" + (i + 2)} alt={name} />
              </div>
              <div className="editCaption" data-selected={i === edit}>
                <div className="between">
                  <small>
                    0{i + 1} · {themes[i]}
                  </small>
                  <small>Explore</small>
                </div>
                <h3>{name}</h3>
                {
                  [
                    "Lustrous pure mulberry and organza drapes",
                    "Ceremonial weaves crafted for generations",
                    "Kadhua brocades in radiant gold zari",
                    "Undisturbed looms and quiet textures",
                    "Jewel tones for evening gatherings",
                  ][i]
                }
              </div>
            </Link>
          ))}
        </div>
        <div className="railNav">
          <button
            aria-label="Previous collection"
            disabled={!edit}
            onClick={() => move(-1)}
          >
            <ChevronLeft size={19} />
          </button>
          <div className="railTrack">
            <div style={{ transform: "translateX(" + edit * 100 + "%)" }} />
          </div>
          <small aria-live="polite">0{edit + 1} / 05</small>
          <button
            aria-label="Next collection"
            disabled={edit === edits.length - 1}
            onClick={() => move(1)}
          >
            <ChevronRight size={19} />
          </button>
        </div>
      </section>
      <section className="tint space">
        <div className="wrap">
          <div className="between mb-10">
            <div>
              <h2>THE MOST LOVED</h2>Exceptional pieces, chosen to be treasured.
            </div>
            <Link className="label" to="/collection">
              <span className="wideCopy">Shop all sarees</span>
              <span className="shortCopy">Shop all</span>
            </Link>
          </div>
          <Grid home list={products.slice(0, 4)} />
        </div>
      </section>
      <section id="story" className="wrap space story">
        <div className="reveal">
          <Photo id="h11" alt="Artisan working at a handloom" />
        </div>
        <div>
          <small>Our Heritage</small>
          <h2>MORE THAN A SAREE. A LEGACY.</h2>
          <p>
            Rooted in India’s extraordinary textile traditions, ORDHANI
            celebrates the artistry, heritage and craftsmanship woven into every
            drape.
          </p>
          <p>
            In Varanasi and Kanchipuram, the rhythm of a wooden shuttle passes
            from one generation to the next. Our collections bring these
            distinct weaving traditions together.
          </p>
          <a href="#craft" className="btn outlineBtn">
            Discover our craft
          </a>
        </div>
      </section>
      <section id="craft" className="tint">
        <div className="wrap space story reverse">
          <div>
            <small>Savoir-faire · Varanasi & Kanchipuram</small>
            <h2>Pure Zari, Kadhua Brocade & Unhurried Looms</h2>
            <p>
              In kadhua weaving, an artisan works each motif separately into the
              silk. Look closely at the reverse of the cloth to see how the
              threads finish at the edges of each flower.
            </p>
            <div className="flex gap-8">
              <div>
                <h3>320+ Hours</h3>For an intricate bridal weave
              </div>
              <div>
                <h3>Mulberry silk</h3>A naturally lustrous fibre
              </div>
            </div>
          </div>
          <div className="reveal">
            <Photo id="h12" alt="Close view of the woven zari border" />
          </div>
        </div>
      </section>
      <section className="campaign">
        <Photo id="h13" alt="Ivory silk campaign in an arched courtyard" />
        <div>
          <small>Heritage · Couture Campaign</small>
          <h2>
            EVERY THREAD
            <br />
            HAS A STORY.
          </h2>
          <Link className="btn light" to={collection(3)}>
            Explore the collection
          </Link>
        </div>
      </section>
      <section className="wrap space">
        <div className="text-center rule">
          <small>Client reflections</small>
          <h2>Worn & Cherished Worldwide</h2>
        </div>
        <div className="quotes">
          {[
            "The drape of the Royal Banarasi feels weightless yet substantial. It arrived in a box as lovely as the silk itself.",
            "The antique gold zari catches evening candlelight without ever feeling ostentatious.",
            "For my sister’s wedding in Jaipur, the Emerald Bridal Silk drew more compliments than I can count.",
          ].map((q, i) => (
            <blockquote className={quote === i ? "chosen" : ""} key={q}>
              “{q}”
              <small>
                {
                  [
                    "Meera Kapoor · London",
                    "Devika Singhania · Mumbai",
                    "Amrita Rao · Singapore",
                  ][i]
                }
              </small>
            </blockquote>
          ))}
        </div>
        <div className="dots">
          {[0, 1, 2].map((i) => (
            <button
              key={i}
              aria-label={"Review " + (i + 1)}
              aria-pressed={i === quote}
              onClick={() => setQuote(i)}
            >
              ●
            </button>
          ))}
        </div>
      </section>
      <section id="gallery" className="text-center">
        <small>Instagram · @ordhani</small>
        <h2>Life in ORDHANI</h2>
        <div className="gallery">
          {["h4", "h12", "h2", "h6", "h3"].map((id, i) => (
            <Link key={id} to={collection([2, 3, 0, 4, 1][i])}>
              <Photo id={id} alt={edits[[2, 3, 0, 4, 1][i]]} />
            </Link>
          ))}
        </div>
      </section>
      <section className="wine space text-center">
        <small>Private atelier dispatch</small>
        <h2>
          AN INVITATION
          <br />
          TO ELEGANCE
        </h2>
        <p>
          Discover new collections, timeless inspiration and stories from the
          world of ORDHANI.
        </p>
        {newsletter ? (
          <div role="status">
            Subscription saved on this device.{" "}
            <button
              className="underline"
              onClick={() => update({ newsletter: "" })}
            >
              Unsubscribe
            </button>
          </div>
        ) : (
          <form
            className="subscribe"
            onSubmit={(e) => {
              e.preventDefault();
              update({
                newsletter: String(new FormData(e.currentTarget).get("email")),
              });
            }}
          >
            <input
              required
              type="email"
              aria-label="Email for newsletter"
              name="email"
              placeholder="Enter your email address"
            />
            <button className="btn light">Subscribe</button>
          </form>
        )}
      </section>
    </>
  );
}
