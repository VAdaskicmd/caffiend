import { SeoHead } from "@/components/seo-head";

export function AboutPage() {
  return (
    <div className="px-8 py-16 md:py-24">
      <SeoHead
        title="CAFFIEND | About"
        description="Learn the story behind CAFFIEND and its coffee-fueled streetwear identity."
        canonicalPath="/about"
      />
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.16em] text-gray-200">
            About
          </p>
          <h1 className="text-4xl text-primary-foreground">
            Built for the ritual behind the work
          </h1>
          <p className="text-base text-gray-100">
            CAFFIEND is an editorial streetwear brand shaped by caffeine
            culture: opening-shift focus, late-night creativity, and the uniform
            that carries both.
          </p>
          <p className="text-base text-gray-100">
            The Coffeehouse line leans warm, minimal, and nostalgic. Dark Roast
            pushes deeper into grunge, contrast, and nocturnal energy. Together
            they form one system: refined essentials with attitude.
          </p>
        </div>
        <div className="overflow-hidden rounded-xl border border-border">
          <img
            src="https://c.animaapp.com/mr70zctzwQYUVu/img/uploaded-asset-1783846257411-0.png"
            alt="Coffea Arabica botanical illustration alongside caffeine molecular structure — Plant. Roast. Drink. Repeat."
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
