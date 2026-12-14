export class ProgressBar {
  constructor(container, params = {}) {
    if (!container) throw Error("Контейнер отсутствует!!");
    this.container = container;
    this.count = 0;
    this.isAnimated = false;
    this.isHidden = false;

    this.size = params.size ?? 150;
    this.strokeWidth = params.strokeWidth ?? 10;

    this.viewBox = this.size;
    this.center = this.viewBox / 2;
    this.radius = this.viewBox / 2 - this.strokeWidth / 2 - 2;
    this.circumference = 2 * Math.PI * this.radius;

    this._buildElements();
    this._render();
  }

  setCount(count) {
    this.count = this._check(count);
    this._render();
  }

  setAnimation(isAnimated) {
    this.isAnimated = Boolean(isAnimated);
    this._render();
  }

  setHidden(isHidden) {
    this.isHidden = Boolean(isHidden);
    this._render();
  }

  _buildElements() {
    this.container.innerHTML = `<svg class="progress-svg" viewBox="0 0 ${this.viewBox} ${this.viewBox}">
        <circle class="progress-track" cx="${this.center}" cy="${this.center}" r="${this.radius}" />
        <circle class="progress-arc"   cx="${this.center}" cy="${this.center}" r="${this.radius}" />
     </svg>`;
    this.arc = this.container.querySelector(".progress-arc");
    this.container.style.setProperty("--size", `${this.size}px`);
    this.container.style.setProperty("--stroke-width", this.strokeWidth);
    this.container.style.setProperty("--circumference", this.circumference);
  }

  _render() {
    this.arc.style.setProperty("--p", this.count);
    this.container.classList.toggle("progress--animated", this.isAnimated);
    this.container.classList.toggle("progress--hidden", this.isHidden);
  }

  _check(count) {
    const num = Number(count);
    if (Number.isNaN(num)) {
      console.error("Введено не число!!");
      return 0;
    }
    return Math.min(100, Math.max(0, num));
  }
}
