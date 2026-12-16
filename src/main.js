import "@fontsource/source-sans-pro/latin-300.css";
import "@fontsource/source-sans-pro/latin-900.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./styles/main.css";

// Drop the preload guard once everything has loaded, which starts the
// entrance animations.
window.addEventListener("load", () => {
  document.body.classList.remove("is-preload");
});

// The page fills the screen, so touch scrolling is disabled.
window.ontouchmove = () => false;

// After rotating a phone, go back to the top.
window.onorientationchange = () => {
  document.body.scrollTop = 0;
};
