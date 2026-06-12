import { Search, Globe, Layers3 } from "lucide-react";
export default function Expertise() {
  return (
    <section 
    id="capabilities"
    className="max-w-6xl mx-auto px-8 pt-[4rem] pb-[4rem]">

      <div className="mb-16">
        <p className="text-violet-400 text-sm tracking-[0.2em] mb-4">
          CAPABILITIES
        </p>

        <h2 className="text-4xl lg:text-5xl font-bold">
          What I Work With
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

  {/* Technical SEO */}
  <div
    className="
    p-8
    rounded-[32px]
    border
    border-violet-500/20
    bg-gradient-to-b
    from-violet-500/10
    to-transparent

    hover:-translate-y-2
    hover:border-violet-500/40

    transition-all
    duration-300
    "
  >
    <Search size={28} className="mb-6 text-violet-400" />

    <h3 className="text-xl font-semibold mb-4">
      Technical SEO
    </h3>

    <p className="text-white/60 leading-7">
      Website audits, crawl optimization, 
      indexing improvements, and basic speed/performance checks.
    </p>
  </div>

  {/* WordPress */}
  <div
    className="
    p-8
    rounded-[32px]
    border
    border-sky-500/20
    bg-gradient-to-b
    from-sky-500/10
    to-transparent

    hover:-translate-y-2
    hover:border-sky-500/40

    transition-all
    duration-300
    "
  >
    <Globe size={28} className="mb-6 text-sky-400" />

    <h3 className="text-xl font-semibold mb-4">
      WordPress Development
    </h3>

    <p className="text-white/60 leading-7">
      Elementor, WPBakery, custom layouts,
      SEO-friendly structures, performance
      optimization and maintenance.
    </p>
  </div>

  {/* Headless */}
  <div
    className="
    p-8
    rounded-[32px]
    border
    border-orange-500/20
    bg-gradient-to-b
    from-orange-500/10
    to-transparent

    hover:-translate-y-2
    hover:border-orange-500/40

    transition-all
    duration-300
    "
  >
    <Layers3 size={28} className="mb-6 text-orange-400" />

    <h3 className="text-xl font-semibold mb-4">
      On-Page SEO & Content
    </h3>

    <p className="text-white/60 leading-7">
     Generating SEO-friendly titles and meta descriptions, 
     inputting data, and managing content formatting to improve search readability.
    </p>
  </div>

</div>

    </section>
  );
}