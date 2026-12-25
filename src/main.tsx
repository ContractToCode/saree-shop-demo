import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { MotionConfig, motion, useReducedMotion } from "motion/react";
import { useLayoutEffect } from "react";
import { Header, Footer } from "./Layout";
import { Home } from "./Home";
import { Collection, ProductPage } from "./Shop";
import { Account, Checkout, Bag } from "./Orders";
import { Provider, useShop } from "./store";
import { Empty } from "./ui";
import { useEditorial } from "./movement";
import "@fontsource/libre-bodoni/latin-400.css";
import "@fontsource/alata/latin-400.css";
import "lenis/dist/lenis.css";
import "./style.css";
function App() {
  const { pathname, hash, key } = useLocation(),
    { open } = useShop(),
    reduce = useReducedMotion();
  const intro = useEditorial(pathname, hash, !!reduce);
  useLayoutEffect(() => {
    open(null);
  }, [key]);
  return (
    <MotionConfig reducedMotion="user">
      <Header checkout={pathname === "/checkout"} />
      {intro && (
        <div className="intro" aria-hidden>
          <div className="brand">ORDHANI</div>
        </div>
      )}
      <motion.main
        key={pathname}
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.32 }}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/bag" element={<Bag />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/confirmation/:number" element={<Account />} />
          <Route path="/account" element={<Account />} />
          <Route path="/wishlist" element={<Collection mode="wishlist" />} />
          <Route path="/search" element={<Collection mode="search" />} />
          <Route path="*" element={<Empty title="Page not found" />} />
        </Routes>
      </motion.main>
      {pathname !== "/checkout" && <Footer />}
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Provider>
      <App />
    </Provider>
  </BrowserRouter>,
);
