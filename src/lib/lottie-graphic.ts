import type { AnimationItem } from "lottie-web";

const PRELOAD_MARGIN = "300px";
const VISIBLE_RATIO = 0.5;

/** Loads the Lottie player only when a graphic is about to be needed. */
export class LottieGraphic extends HTMLElement {
  #animation?: Promise<AnimationItem>;
  #observers: IntersectionObserver[] = [];
  #reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  connectedCallback() {
    if (this.dataset.trigger === "manual") return;

    this.#onceVisible({ rootMargin: PRELOAD_MARGIN }, () => this.#load());
    this.#onceVisible({ threshold: VISIBLE_RATIO }, () => {
      this.play();
      this.addEventListener("pointerenter", this.#replayWhenFinished);
    });
  }

  disconnectedCallback() {
    this.#observers.forEach((observer) => observer.disconnect());
    this.#animation?.then((animation) => animation.destroy());
    this.#animation = undefined;
  }

  async play() {
    const animation = await this.#load();
    if (this.#reducedMotion.matches) {
      animation.goToAndStop(animation.totalFrames - 1, true);
      return;
    }
    animation.goToAndPlay(0, true);
  }

  #replayWhenFinished = async () => {
    const animation = await this.#load();
    if (animation.isPaused) this.play();
  };

  #load() {
    this.#animation ??= this.#createAnimation();
    return this.#animation;
  }

  async #createAnimation() {
    const { default: lottie } = await import(
      "lottie-web/build/player/lottie_light"
    );
    const animation = lottie.loadAnimation({
      container: this,
      path: this.dataset.src,
      autoplay: false,
      loop: false,
    });
    await new Promise<void>((resolve, reject) => {
      animation.addEventListener("DOMLoaded", () => resolve());
      animation.addEventListener("data_failed", () =>
        reject(new Error(`Could not load animation ${this.dataset.src}`)),
      );
    });
    return animation;
  }

  #onceVisible(options: IntersectionObserverInit, callback: () => void) {
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      callback();
    }, options);
    observer.observe(this);
    this.#observers.push(observer);
  }
}
