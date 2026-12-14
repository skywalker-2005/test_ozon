import { ProgressBar } from "./progress.js";

const progressContainer = document.getElementById("progress-container");
const valueInput = document.getElementById("value");
const animateInput = document.getElementById("animate");
const hideInput = document.getElementById("hide");

const progress = new ProgressBar(progressContainer, {
  size: 150,
  strokeWidth: 14,
});

valueInput.addEventListener("input", (e) => {
  const cleanCount = e.target.value.replace(/\D/g, "").slice(0, 3);
  if (Number(cleanCount) > 100) {
    e.target.value = 100;
    progress.setCount(100);
  } else {
    e.target.value = cleanCount;
    progress.setCount(Number(cleanCount));
  }
});

animateInput.addEventListener("change", (e) => {
  progress.setAnimation(e.target.checked);
});

hideInput.addEventListener("change", (e) => {
  progress.setHidden(e.target.checked);
});
