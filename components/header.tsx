import Image from "next/image";

export default function Header() {
  return (
    <section
  id="top"
  className="max-w-6xl mx-auto px-6 lg:px-8 pt-[8rem] lg:pt-[10rem] pb-[4rem]"
>
      <div className="grid lg:grid-cols-[320px_1fr] gap-12 lg:gap-16 items-center">

        {/* FOTO */}
        <div className="flex justify-center lg:justify-start">

          <div className="relative">

            {/* Glow */}
            <div
              className="
                absolute
                inset-0

                w-[220px]
                h-[220px]

                sm:w-[280px]
                sm:h-[280px]

                lg:w-[320px]
                lg:h-[320px]

                bg-violet-500/20
                blur-[100px]
                rounded-full
              "
            />

            {/* Circle Frame */}
            <div
              className="
                relative

                w-[220px]
                h-[220px]

                sm:w-[280px]
                sm:h-[280px]

                lg:w-[320px]
                lg:h-[320px]

                rounded-full
                border
                border-violet-400/30
                overflow-hidden
                bg-white/[0.03]
              "
            >
              <Image
                src="/foto.webp"
                alt="Mossad Triviandono"
                fill
                priority
                sizes="(max-width:768px) 220px, (max-width:1024px) 280px, 320px"
                className="object-cover"
              />
            </div>

            {/* Green Dot */}
            <div
              className="
                absolute

                bottom-3
                right-3

                sm:bottom-4
                sm:right-4

                lg:bottom-5
                lg:right-5

                w-5
                h-5

                lg:w-7
                lg:h-7

                rounded-full
                bg-gradient-to-br
                from-emerald-300
                to-green-500

                border-2
                border-black

                shadow-[0_0_30px_rgba(34,197,94,0.9)]
              "
            />
          </div>

        </div>

        {/* CONTENT */}
        <div className="text-center lg:text-left">

          <p
            className="
              text-violet-400
              text-xs
              lg:text-sm

              tracking-[0.2em]
              mb-5
            "
          >
            HELLO, I&apos;M
          </p>

          <h1
            className="
              text-4xl
              sm:text-5xl
              lg:text-7xl

              font-bold
              leading-none
            "
          >
            Mossad
            <br className="lg:hidden" />
            <span className="hidden lg:inline"> </span>
            Triviandono
          </h1>

          <div className="mt-6">
            <p className="text-lg sm:text-xl lg:text-2xl font-semibold text-violet-300">
              Technical SEO & WordPress Support
            </p>

            <p className="text-lg sm:text-xl lg:text-2xl text-white/70 mt-1">
              with a WordPress Development Background
            </p>
          </div>

          <p
            className="
              mt-8
              max-w-2xl

              mx-auto
              lg:mx-0

              text-white/60
              text-base
              lg:text-lg

              leading-8
            "
          >
            Focused on supporting WordPress website management, 
            handling layout updates, maintenance, 
            and technical SEO checks.
          </p>

          <div
            className="
              flex
              justify-center
              lg:justify-start

              mt-10
            "
          >
            <a
              href="#contact"
              className="
                w-full
                sm:w-auto

                px-8
                py-3

                rounded-full

                bg-white
                text-black

                font-medium
                text-center

                hover:scale-105
                transition
              "
            >
              Let&apos;s Talk
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}