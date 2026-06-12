export default function Tools() {
  const coreTools = [
    "WordPress",
    "Elementor",
    "WPBakery",
    "Google Search Console",
    "PageSpeed Insights",
  ];

  const learningTools = [
    "Sanity CMS",
    "Next.js",
  ];

  return (
    <section
      id="tools"
      className="
        max-w-6xl
        mx-auto

        px-6
        lg:px-8

        pt-16
        pb-16
      "
    >
      {/* Heading */}
      <div className="mb-12 lg:mb-16">
        <p
          className="
            text-violet-400
            text-xs
            lg:text-sm

            tracking-[0.2em]
            mb-3
          "
        >
          TOOLS & PLATFORMS
        </p>

        <h2
          className="
            text-3xl
            sm:text-4xl
            lg:text-5xl

            font-bold
          "
        >
          What I Use
        </h2>
      </div>

      {/* Core Tools */}
      <div className="mb-12">
        <h3
          className="
            text-base
            lg:text-lg

            font-semibold
            mb-5
            text-white
          "
        >
          🛠 Tools I Work With
        </h3>

        <div className="flex flex-wrap gap-3">
          {coreTools.map((tool) => (
            <div
              key={tool}
              className="
                px-4
                py-2.5

                text-sm
                lg:text-base

                rounded-full

                border
                border-white/10

                bg-white/[0.03]

                hover:border-violet-500/30
                hover:bg-violet-500/5

                transition-all
                duration-300
              "
            >
              {tool}
            </div>
          ))}
        </div>
      </div>

      {/* Learning */}
      <div>
        <h3
          className="
            text-base
            lg:text-lg

            font-semibold
            mb-5

            text-white/70
          "
        >
          📚 Currently Learning
        </h3>

        <div className="flex flex-wrap gap-3">
          {learningTools.map((tool) => (
            <div
              key={tool}
              className="
                px-4
                py-2.5

                text-sm
                lg:text-base

                rounded-full

                border
                border-violet-500/20

                bg-violet-500/5
                text-violet-300
              "
            >
              {tool}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}