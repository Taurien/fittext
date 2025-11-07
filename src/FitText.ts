/**
 * fitText - vanilla TypeScript port of FitText functionality
 *
 * Provides a small helper that applies the FitText resizing algorithm to an
 * existing DOM element (or selector). It returns a control object with a
 * `destroy` method to remove listeners and a `resizer` method to trigger
 * recalculation manually.
 */

export interface FitTextOptions {
  /** Controls resize aggressiveness (default: 1) */
  compressor?: number;
  /** Minimum font size in pixels (default: no limit) */
  minFontSize?: number;
  /** Maximum font size in pixels (default: no limit) */
  maxFontSize?: number;
}

export interface FitTextController {
  /** Manually trigger a resize calculation */
  resizer: () => void;
  /** Remove event listeners and stop automatic resizing */
  destroy: () => void;
}

/**
 * Apply FitText behavior to an element or selector.
 *
 * @param el - HTMLElement or selector string
 * @param options - FitTextOptions
 * @returns FitTextController
 */
export function fitText(
  el: HTMLElement | string,
  options: FitTextOptions = {}
): FitTextController {
  const element: HTMLElement | null =
    typeof el === "string" ? (document.querySelector(el) as HTMLElement) : el;

  if (!element) {
    throw new Error("fitText: target element not found");
  }

  const {
    compressor = 1,
    minFontSize = Number.NEGATIVE_INFINITY,
    maxFontSize = Number.POSITIVE_INFINITY,
  } = options;

  const resizer = () => {
    const width = element.offsetWidth;
    let fontSize = width / (compressor * 10);
    fontSize = Math.max(
      Math.min(fontSize, Number(maxFontSize)),
      Number(minFontSize)
    );
    element.style.fontSize = `${fontSize}px`;
  };

  // Initial call
  resizer();

  // Attach listeners
  window.addEventListener("resize", resizer);
  window.addEventListener("orientationchange", resizer);

  return {
    resizer,
    destroy() {
      window.removeEventListener("resize", resizer);
      window.removeEventListener("orientationchange", resizer);
    },
  };
}

export default fitText;
