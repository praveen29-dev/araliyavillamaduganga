import Link from "next/link";
import { AutoPlayVideo } from "@/components/auto-play-video";

const highlights = [
  "Mangrove tunnels and quiet waterways",
  "Island temples and local life along the river",
  "Birdlife and scenic Madu Ganga vistas",
  "Guided boat experiences for all ages",
];

/** Hosted on Cloudflare R2 (bucket: araliya-villa-media). */
const VIDEO_SRC =
  process.env.NEXT_PUBLIC_BOAT_SAFARI_VIDEO_URL ??
  "https://pub-117ee7ee28cd48388aa7a24f972f7ca9.r2.dev/boat-safari.mp4";

export function BoatSafariSection() {
  return (
    <section
      id="boat-safari"
      className="relative overflow-hidden bg-[#f3f5f4] text-[#0f1c1a]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(229,211,179,0.22),_transparent_55%)]" aria-hidden />

      <div className="relative">
        <div className="relative h-[52vh] min-h-[22rem] w-full overflow-hidden md:h-[62vh]">
          <AutoPlayVideo
            src={VIDEO_SRC}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#f3f5f4] via-[#f3f5f4]/15 to-black/25" />
          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-6 pb-10 md:px-10">
            <p className="font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.32em] text-[#0f1c1a]/75">
              Signature experience
            </p>
            <h2 className="mt-3 max-w-3xl font-[family-name:var(--font-script)] font-semibold text-[clamp(2rem,4vw,3rem)] leading-[1.15] text-[#0f1c1a] drop-shadow-[0_2px_16px_rgba(243,245,244,0.45)]">
              Madu Ganga Boat Safari
            </h2>
          </div>
        </div>

        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 md:gap-16 md:px-10 md:py-20">
          <div>
            <p className="font-[family-name:var(--font-jost)] text-base font-light leading-relaxed tracking-wide text-[#0f1c1a]/75 md:text-lg">
              Drift through one of Sri Lanka’s most distinctive wetlands—a boat
              safari on the Madu Ganga that reveals mangroves, wildlife, and
              riverside culture just beyond the villa.
            </p>
            <div className="mt-8">
              <Link
                href="/boat-safari"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#e5d3b3] px-7 py-3.5 font-[family-name:var(--font-jost)] text-[11px] font-medium uppercase tracking-[0.2em] text-[#2a241c] shadow-sm transition hover:bg-[#efe4d0]"
              >
                Explore Boat Safari
              </Link>
            </div>
          </div>

          <ul className="space-y-5 border-t border-[#0f1c1a]/10 pt-8 md:border-t-0 md:border-l md:pt-0 md:pl-12">
            {highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 font-[family-name:var(--font-jost)] text-base font-light leading-relaxed tracking-wide text-[#0f1c1a]/70 md:text-lg"
              >
                <DoneIcon />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function DoneIcon() {
  return (
    <span
      className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0f1c1a] text-white"
      aria-hidden
    >
      <svg viewBox="0 0 20 20" className="h-3 w-3" fill="none">
        <path
          d="M4.5 10.5 8 14l7.5-8"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
