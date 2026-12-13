import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export function useStory(still, lang) {
  useLayoutEffect(() => {
    document.documentElement.dataset.still = String(still);
    if (still) return;
    const ctx = gsap.context(() => {
      const scrub = (trigger, start = "top 85%", end = "bottom 25%") => ({
        trigger,
        start,
        end,
        scrub: true,
        invalidateOnRefresh: true,
      });
      gsap.to(".person", {
        yPercent: () => (innerWidth < 760 ? 2 : 10),
        scale: 1.09,
        ease: "none",
        scrollTrigger: scrub("#top", "top top", "bottom top"),
      });
      gsap.to(".heroCopy", {
        yPercent: () => (innerWidth < 760 ? 0 : -15),
        ease: "none",
        scrollTrigger: scrub("#top", "top top", "bottom top"),
      });
      gsap.fromTo(
        ".bioImage img",
        { scale: 1.22, yPercent: -5 },
        { scale: 1, yPercent: 0, scrollTrigger: scrub(".bioImage") },
      );
      gsap.from("dl div", {
        y: 20,
        opacity: 0.84,
        stagger: 0.08,
        scrollTrigger: scrub("dl", "top 94%", "bottom 85%"),
      });
      gsap.utils.toArray(".wrap h2 strong").forEach((el) =>
        gsap.from(el, {
          clipPath: "inset(0 0 100% 0)",
          y: 16,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 98%", once: true },
        }),
      );
      gsap.utils.toArray(".pair").forEach((el) =>
        gsap.from(el.children, {
          clipPath: "inset(0 0 70% 0)",
          stagger: 0.16,
          scrollTrigger: scrub(el, "top 94%", "center 65%"),
        }),
      );
      gsap.from(".blocks div", {
        z: 180,
        rotation: 28,
        y: -100,
        stagger: { each: 0.08, from: "center" },
        scrollTrigger: scrub(".blocks", "top 94%", "center 48%"),
      });
      gsap.from("#note em span", {
        opacity: 0.69,
        stagger: 0.08,
        scrollTrigger: scrub("#note h2", "top 83%", "bottom 65%"),
      });
    });
    const ro = new ResizeObserver(() => ScrollTrigger.refresh(true));
    ro.observe(document.body);
    return () => {
      ro.disconnect();
      ctx.revert();
    };
  }, [still, lang]);
}
