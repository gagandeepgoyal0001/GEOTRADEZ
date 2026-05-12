"use client";

const brands = [
  "Apple", "Stripe", "Linear", "Notion", "Pinterest", "Framer",
  "Shopify", "Discord", "Vercel", "Figma", "Cloudflare", "OpenAI",
];

export function LogoMarquee() {
  return (
    <section className="relative mt-20 border-y border-white/[0.06] py-10">
      <p className="mb-6 text-center text-[11px] uppercase tracking-[0.22em] text-zinc-500">
        Trusted aesthetic — inspired by, designed for the best
      </p>
      <div className="mask-fade-r relative overflow-hidden">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
          {[...brands, ...brands].map((b, i) => (
            <span
              key={i}
              className="font-display text-2xl font-semibold tracking-tight text-zinc-500/70 transition-colors hover:text-white"
            >
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
