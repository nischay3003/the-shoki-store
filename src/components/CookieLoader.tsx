// Cookie that wobbles while crumbs fall. Pure SVG + CSS (styles in globals.css), no JavaScript.
export function CookieLoader({ label = "Unwrapping goodies…" }: { label?: string }) {
  return (
    <div className="flex flex-col items-center gap-4 text-claret" role="status">
      <svg viewBox="0 0 120 120" aria-hidden="true" className="cookie size-24 md:size-28">
        {/* Cookie with a bite taken out of the top right */}
        <path
          d="M60 8a52 52 0 1 0 52 52c-8 3-17-2-17-11-10 2-18-6-15-15-10 1-17-8-13-17-2-6-4-9-7-9Z"
          fill="#d99a52"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <g fill="currentColor">
          <ellipse className="chip" cx="40" cy="38" rx="8" ry="7" />
          <ellipse className="chip" cx="66" cy="60" rx="9" ry="8" />
          <ellipse className="chip" cx="35" cy="72" rx="7" ry="6" />
          <ellipse className="chip" cx="60" cy="90" rx="6" ry="5" />
          <ellipse className="chip" cx="90" cy="76" rx="6" ry="6" />
        </g>
        <g fill="#d99a52">
          <circle className="crumb" cx="96" cy="30" r="4" />
          <circle className="crumb" cx="104" cy="42" r="3" />
          <circle className="crumb" cx="88" cy="22" r="2.5" />
        </g>
      </svg>
      <p className="font-serif text-2xl font-semibold">{label}</p>
    </div>
  );
}
