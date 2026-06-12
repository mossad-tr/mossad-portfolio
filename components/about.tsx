export default function About() {
  return (
    <section
      id="about"
      className="
        max-w-6xl
        mx-auto

        px-6
        md:px-8

        py-20
        lg:py-32
      "
    >
      <div
        className="
          grid
          lg:grid-cols-2

          gap-10
          lg:gap-20

          items-start
        "
      >
        {/* LEFT */}
        <div>
          <p
            className="
              text-violet-400
              text-sm
              tracking-[0.2em]
              mb-6
            "
          >
            ABOUT ME
          </p>

          <h2
            className="
              text-3xl
              sm:text-4xl
              lg:text-6xl

              font-bold
              leading-tight
            "
          >
            From Multimedia
            <br />
            Production to
            <br />
            WordPress & SEO Support.
          </h2>
        </div>

        {/* RIGHT */}
        <div
          className="
            lg:mt-12

            space-y-8

            text-base
            lg:text-lg

            text-white/70

            leading-8
            lg:leading-10
          "
        >
          <p>
            I started my digital career in multimedia production,
            spending over six years supporting interactive
            installations, event technologies, and gaming
            experiences before transitioning into WordPress
            development and Technical SEO.
          </p>

          <p>
            Currently, I work at Jupitr Agency, 
            a Bali-based digital agency, 
            where I support WordPress website management and maintenance. 
            At the same time, I continue to deepen my technical SEO skills, 
            helping the team ensure websites are well-indexed, 
            highly visible, and running smoothly.
          </p>

          <p className="text-white/50">
            Based in Bali, Indonesia.
          </p>
        </div>
      </div>
    </section>
  );
}