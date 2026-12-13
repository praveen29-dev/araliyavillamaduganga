import Image from "next/image";
import Link from "next/link";

export function RestaurantSection() {
  return (
    <section
      id="restaurant"
      className="relative overflow-hidden bg-[#0f1c1a] text-[#f5f0e8]"
    >
      <div className="grid min-h-[28rem] md:min-h-[34rem] md:grid-cols-2 lg:min-h-[38rem]">
        <div className="relative min-h-[22rem] md:min-h-full">
          <Image
            src="/images/hero-image-2.jpg"
            alt="Dining atmosphere at Araliya Villa"
            fill
            className="object-cover object-center"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        <div className="flex items-center bg-[#0f1c1a] px-8 py-16 md:px-12 md:py-20 lg:px-16 lg:py-24">
          <div className="max-w-lg">
            <h2 className="font-[family-name:var(--font-script)] text-[clamp(2.1rem,4vw,3.25rem)] font-semibold leading-[1.15] tracking-tight text-white">
              Savour Every Meal by the Madu Ganga
            </h2>
            <p className="mt-5 font-[family-name:var(--font-jost)] text-base font-light leading-relaxed tracking-wide text-white/60 md:text-lg">
              Fresh flavours, attentive service, and a relaxed restaurant
              atmosphere—welcoming hotel guests and day visitors alike.
            </p>
            <Link
              href="/restaurant"
              className="mt-8 inline-flex items-center rounded-full bg-white px-7 py-3.5 font-[family-name:var(--font-jost)] text-[12px] font-medium tracking-wide text-[#0f1c1a] transition hover:bg-white/90"
            >
              Discover Dining
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
