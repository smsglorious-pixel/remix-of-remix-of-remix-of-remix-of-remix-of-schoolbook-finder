import { act, cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useCoverBand } from "../lib/use-cover-band";

const observers: { margin: string; targets: Element[]; notify(visible: boolean): void }[] = [];
const raf = vi.fn(() => 1);

function Band() {
  const ref = useCoverBand();
  return <div ref={ref}><div data-cover-row=""><img data-src="/cover.jpg" alt="" width="160" height="220" loading="lazy" /></div></div>;
}

beforeEach(() => {
  observers.length = 0;
  raf.mockClear();
  vi.stubGlobal("requestAnimationFrame", raf);
  vi.stubGlobal("IntersectionObserver", class {
    targets: Element[] = [];
    constructor(callback: IntersectionObserverCallback, options: IntersectionObserverInit) {
      observers.push({ margin: options.rootMargin ?? "", targets: this.targets, notify: visible => callback(this.targets.map(target => ({ target, isIntersecting: visible } as IntersectionObserverEntry)), this as unknown as IntersectionObserver) });
    }
    observe(target: Element) { this.targets.push(target); }
    unobserve() {}
    disconnect() {}
  });
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe("Lightweight decorative covers", () => {
  it("does not fetch decorative covers before visitors approach the band", () => {
    const { container } = render(<Band />);
    const image = container.querySelector("img");
    expect(image?.getAttribute("src")).toBeNull();
    expect(observers.find(observer => observer.margin === "600px")?.targets).toEqual([image]);
    act(() => observers.find(observer => observer.margin === "600px")?.notify(true));
    expect(image?.getAttribute("src")).toBe("/cover.jpg");
    expect(image?.loading).toBe("eager");
  });
  it("does not schedule scroll work while the band is off-screen", () => {
    render(<Band />);
    act(() => window.dispatchEvent(new Event("scroll")));
    expect(raf).not.toHaveBeenCalled();
    act(() => observers.find(observer => observer.margin === "200px")?.notify(true));
    expect(raf).toHaveBeenCalledTimes(1);
  });
  it("leaves the decorative rows still for reduced-motion visitors", () => {
    vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener() {}, removeEventListener() {} }));
    const { container } = render(<Band />);
    act(() => observers.find(observer => observer.margin === "200px")?.notify(true));
    expect(raf).not.toHaveBeenCalled();
    expect(container.querySelector<HTMLElement>("[data-cover-row]")?.style.transform).toBe("none");
  });
});