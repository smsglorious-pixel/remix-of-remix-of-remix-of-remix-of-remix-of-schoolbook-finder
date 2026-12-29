import { useEffect, useRef, useState } from "react";
import atlas from "../assets/readers-cover-atlas.webp.asset.json";
import { readerCovers } from "./reader-covers";
import { canRunBookFlight } from "./book-flight";

interface FlightController {
  start(): void;
  setPaused(value: boolean): void;
  dispose(): void;
}

/** Load the optional scene independently of shopping and keep one owner for cleanup. */
export function useBookFlight() {
  const heroRef = useRef<HTMLElement | null>(null);
  const flightRef = useRef<HTMLElement | null>(null);
  const controller = useRef<FlightController | null>(null);
  const [active, setActive] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const hero = heroRef.current;
    const section = flightRef.current;
    if (!hero || !section) return;
    const stats = section.querySelector<HTMLElement>("[data-flight-stats]");
    if (stats) stats.hidden = !new URLSearchParams(window.location.search).has("stats");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const device = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean; effectiveType?: string } };
    if (!canRunBookFlight({ reducedMotion: motion.matches, saveData: device.connection?.saveData ?? false, effectiveType: device.connection?.effectiveType ?? "", deviceMemory: device.deviceMemory ?? null })) return;

    let cancelled = false;
    let removeScroll = () => {};
    const shelf = hero.querySelector<HTMLElement>("#shelf");
    const entrances = [...hero.querySelectorAll<HTMLElement>(".bk")].filter(book => book.offsetWidth > 0).map((book, index) => {
      const tilt = (index % 2 ? 1 : -1) * (9 + index % 3 * 5);
      const turn = "rotateY(24deg)";
      return book.animate([
        { transform: `translateY(-120vh) rotate(${tilt * 2}deg) ${turn}`, easing: "cubic-bezier(.5,0,.9,.6)" },
        { transform: `translateY(0) rotate(${tilt * .35}deg) ${turn}`, offset: .5, easing: "ease-out" },
        { transform: `translateY(-52px) rotate(${-tilt * .3}deg) ${turn}`, offset: .68, easing: "ease-in" },
        { transform: `translateY(0) rotate(${tilt * .12}deg) ${turn}`, offset: .84, easing: "ease-out" },
        { transform: `translateY(-9px) ${turn}`, offset: .92, easing: "ease-in" },
        { transform: turn },
      ], { duration: 1250, delay: 120 + index * 130, fill: "backwards" });
    });
    const move = (event: PointerEvent) => {
      if (event.pointerType === "mouse") shelf?.style.setProperty("--mx", (event.clientX / window.innerWidth * 2 - 1).toFixed(2));
    };
    const stop = () => {
      cancelled = true;
      removeScroll();
      entrances.forEach(animation => animation.cancel());
      hero.removeEventListener("pointermove", move);
      controller.current?.dispose();
      controller.current = null;
    };
    const disable = () => { stop(); setActive(false); };
    const canvas = section.querySelector("canvas");
    hero.addEventListener("pointermove", move, { passive: true });
    motion.addEventListener("change", disable);
    canvas?.addEventListener("webglcontextlost", disable);

    void (async () => {
      try {
        // Shopping and the original shelf paint before downloading optional 3D.
        await Promise.all(entrances.map(animation => animation.finished.catch(() => {})));
        if (cancelled) return;
        const path = "/animations/winners-flight.js";
        const renderer = await import(/* @vite-ignore */ path);
        if (cancelled) return;
        const books = Array.from({ length: 40 }, (_, index) => {
          const book = readerCovers[index % readerCovers.length]!;
          return [book.slug, book.title];
        });
        const scene: FlightController = await renderer.flight(section, books, atlas.url);
        if (cancelled) { scene.dispose(); return; }
        controller.current = scene;
        // Finish the original entrance before handing over to the settled FRESH copy.
        if (cancelled) return;
        const activate = () => {
          if (cancelled || window.scrollY >= 40) return;
          hero.removeEventListener("pointermove", move);
          removeScroll();
          setActive(true);
        };
        if (window.scrollY < 40) activate();
        else {
          window.addEventListener("scroll", activate, { passive: true });
          removeScroll = () => window.removeEventListener("scroll", activate);
        }
      } catch { stop(); /* Texture/WebGL unavailable: keep the original usable shelf. */ }
    })();
    return () => {
      stop();
      motion.removeEventListener("change", disable);
      canvas?.removeEventListener("webglcontextlost", disable);
    };
  }, []);

  useEffect(() => { if (active) controller.current?.start(); }, [active]);
  useEffect(() => { controller.current?.setPaused(paused); }, [paused]);
  return { heroRef, flightRef, active, paused, togglePaused: () => setPaused(value => !value) };
}