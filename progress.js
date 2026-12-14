export class ProgressBar {
  constructor(container) {
    if (!container) throw Error("Контейнер отсутствует!!");
    this.container = container;
    this.count = 0;
    this.isAnimated = false;
    this.isHidden = false;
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
    this.container.innerHTML = `<svg class="progress-svg" viewBox="0 0 120 120">
        <circle class="progress-track" cx="60" cy="60" r="50" />
        <circle class="progress-arc"   cx="60" cy="60" r="50" />
     </svg>`;
    this.arc = this.container.querySelector(".progress-arc");
  }

  _render() {
    this.arc.style.setProperty("--p", this.count);
    this.container.classList.toggle("progress--animated", this.isAnimated);
    this.container.classList.toggle("progress--hidden", this.isHidden);
  }

  _check(count) {
    const num = Number(count);
    if (Number.isNaN(num)) return 0;
    return Math.min(100, Math.max(0, num));
  }
}
