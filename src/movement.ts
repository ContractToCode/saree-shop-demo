import { useState, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
export function useEditorial(path: string, hash: string, reduce: boolean) {
  const [show, set] = useState(
    () => !reduce && path === "/" && !hash && !sessionStorage.ordhaniSeen,
  );
  const intro = show && path === "/" && !hash && !reduce;
  useLayoutEffect(() => {
    if (!intro) set(false);
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
    if (reduce || matchMedia("(pointer: coarse)").matches) return;
    const lenis = new Lenis({
      autoRaf: true,
      duration: 0.85,
      prevent: (node) => node.tagName === "DIALOG",
    });
    lenis.on("scroll", ScrollTrigger.update);
    return () => lenis.destroy();
  }, [path, hash, reduce]);
  useGSAP(
    () => {
      if (reduce) return;
      const phone = matchMedia("(max-width: 600px)").matches;
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      if (phone) tl.timeScale(1.45);
      if (intro) {
        sessionStorage.ordhaniSeen = "1";
        tl.from(".intro .brand", {
          letterSpacing: ".38em",
          opacity: 0,
          duration: 0.55,
        }).to(
          ".intro",
          {
            clipPath: "inset(0 0 100% 0)",
            duration: 0.6,
            onComplete: () => set(false),
          },
          0.54,
        );
      }
      const hero = document.querySelector(".hero");
      if (hero && !hash) {
        const start = intro ? 0.56 : 0;
        tl.from(
          ".scene",
          { clipPath: "inset(0 0 100% 0)", duration: 1.05 },
          start,
        ).from(
          ["header .brand", ".eyebrow"],
          { opacity: 0, y: 12, stagger: 0.07 },
          start + 0.16,
        );
        // The archive title can change while the route stays mounted.
        // Keep its text in normal flow, independent of the image mask.
        if (path === "/") {
          const split = SplitText.create(".hero h1", {
            type: "words",
            mask: "words",
          });
          tl.from(
            split.words,
            {
              yPercent: 105,
              duration: 0.75,
              stagger: 0.055,
              onComplete: () => split.revert(),
            },
            start + 0.25,
          );
        } else {
          tl.from(
            ".archive h1",
            {
              y: 14,
              opacity: 0,
              duration: 0.58,
              clearProps: "transform,opacity",
            },
            start + 0.2,
          );
        }
        tl.from(
          ".heroBody p,.heroButtons a,.caption",
          { opacity: 0, y: 16, stagger: 0.075, duration: 0.55 },
          start + 0.64,
        );
        if (!phone)
          gsap.to(".scene img", {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
      }
      if (path === "/") {
        document
          .querySelectorAll<HTMLElement>(phone ? ".story .reveal" : ".reveal")
          .forEach((el, i) =>
            gsap.from(el, {
              clipPath: "inset(0 0 15% 0)",
              y: 30,
              duration: 1,
              delay: (i % 2) * 0.09,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 96%", once: true },
            }),
          );
        document.querySelectorAll(".story h2,.campaign h2").forEach((el) => {
          const split = SplitText.create(el as HTMLElement, {
            type: "words",
            mask: "words",
          });
          gsap.from(split.words, {
            yPercent: 100,
            duration: 0.7,
            stagger: 0.045,
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });
        gsap.from(".homeGrid article", {
          y: 28,
          stagger: 0.1,
          duration: 0.8,
          scrollTrigger: { trigger: ".homeGrid", start: "top 94%", once: true },
        });
        gsap.fromTo(
          ".campaign img",
          { scale: 1.12 },
          {
            scale: 1,
            scrollTrigger: {
              trigger: ".campaign",
              scrub: true,
              start: "top bottom",
              end: "bottom top",
            },
          },
        );
      }
    },
    { dependencies: [path, reduce], revertOnUpdate: true },
  );
  return intro;
}
