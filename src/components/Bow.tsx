// The Shoki bow, cut from the real brand artwork (public/images/brand/bow.png).
// It is applied as a CSS mask, so it takes the current text colour.
export function Bow({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`brand-bow inline-block shrink-0 ${className}`} />;
}

export function BowDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-5 text-claret ${className}`} role="separator">
      <div className="h-px grow bg-current opacity-40" />
      <Bow className="bow-swing h-16 w-20" />
      <div className="h-px grow bg-current opacity-40" />
    </div>
  );
}
