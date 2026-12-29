import { useEffect, useRef } from "react";

/** Keep the decorative rows idle outside the viewport and defer their images. */
export function useCoverBand() {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const band = ref.current;
    const rows = band?.querySelectorAll<HTMLElement>("[data-cover-row]");
    if (!band || !rows) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (motion.matches) { rows.forEach(row => { row.style.transform = "none"; }); return; }
      if (!visible || document.hidden) return;
      const distance = window.innerHeight - band.getBoundingClientRect().top;
      rows.forEach((row, index) => { row.style.transform = `translateX(${distance * (index ? .55 : -.55)}px)`; });
    };
    const schedule = () => { if (visible && !motion.matches && !document.hidden && !frame) frame = requestAnimationFrame(update); };
    const observer = new IntersectionObserver(entries => {
      visible = entries.some(entry => entry.isIntersecting);
      rows.forEach(row => { row.style.willChange = visible && !motion.matches ? "transform" : "auto"; });
      if (visible) schedule();
      else { cancelAnimationFrame(frame); frame = 0; }
    }, { rootMargin: "200px" });
    // Transforms hide incoming images from native lazy loading; fetch only near the band.
    const loader = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const image = entry.target as HTMLImageElement;
        image.loading = "eager";
        image.src = image.dataset["src"] ?? "";
        image.removeAttribute("data-src");
        loader.unobserve(image);
      });
    }, { rootMargin: "600px" });
    observer.observe(band);
    band.querySelectorAll<HTMLImageElement>("img[data-src]").forEach(image => loader.observe(image));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", schedule);
    update();
    return () => {
      observer.disconnect(); loader.disconnect(); cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, []);
  return ref;
}