"use client";

type HamburgerButtonProps = {
  open: boolean;
  onClick: () => void;
  /** Tailwind classes for positioning/colour, e.g. "text-white" (bars use currentColor) */
  className?: string;
  controls?: string;
};

/** Three-line menu icon that animates into an "X" when open. */
export function HamburgerButton({
  open,
  onClick,
  className = "",
  controls,
}: HamburgerButtonProps) {
  const bar =
    "absolute left-0 block h-[2px] w-full rounded-full bg-current transition-all duration-300 ease-out";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      aria-controls={controls}
      className={`relative flex h-11 w-11 items-center justify-center rounded-full transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c4a574] ${className}`}
    >
      <span className="relative block h-[16px] w-[24px]" aria-hidden>
        <span
          className={`${bar} ${open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"}`}
        />
        <span
          className={`${bar} top-1/2 -translate-y-1/2 ${open ? "scale-x-0 opacity-0" : "opacity-100"}`}
        />
        <span
          className={`${bar} ${open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"}`}
        />
      </span>
    </button>
  );
}
