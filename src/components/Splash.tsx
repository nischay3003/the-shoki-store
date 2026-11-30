import { CookieLoader } from "./CookieLoader";

// The overlay's styles travel with its HTML on purpose. If they lived in the site stylesheet and
// that file were stale or failed to load, the overlay could cover the page forever.
// --intro holds the homepage entrance back until the splash has lifted.
const styles = `
:root{--intro:1.3s}
.splash{position:fixed;inset:0;z-index:70;display:flex;align-items:center;justify-content:center;background:#f8f0e0;animation:splash-out .4s ease-in 1.3s forwards}
@keyframes splash-out{to{opacity:0;visibility:hidden;transform:translateY(-100%)}}
@media (prefers-reduced-motion:reduce){.splash{display:none}}
`;

// Welcome screen on every full page load (not when moving between pages inside the site).
// CSS removes it by itself, without JavaScript.
export function Splash() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: styles }} />
      <div className="splash" aria-hidden="true">
        <CookieLoader />
      </div>
    </>
  );
}
