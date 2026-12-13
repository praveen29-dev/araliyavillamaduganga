import Link from "next/link";

type SectionCtaProps = {
  href: string;
  children: React.ReactNode;
  tone?: "dark" | "light";
  external?: boolean;
  className?: string;
};

export function SectionCta({
  href,
  children,
  tone = "dark",
  external = false,
  className = "",
}: SectionCtaProps) {
  const isLight = tone === "light";
  const classes = `group inline-flex items-center gap-3 font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.28em] transition ${
    isLight
      ? "text-white hover:text-white/75"
      : "text-[#0f1c1a] hover:text-[#0f1c1a]/70"
  } ${className}`;

  const line = (
    <span
      className={`block h-px w-8 transition-all duration-300 group-hover:w-12 ${
        isLight
          ? "bg-white/50 group-hover:bg-white"
          : "bg-[#0f1c1a]/50 group-hover:bg-[#0f1c1a]"
      }`}
      aria-hidden
    />
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        {line}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
      {line}
    </Link>
  );
}
