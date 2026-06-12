import { Mail, MapPin } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="
        max-w-6xl
        mx-auto

        px-6
        lg:px-8

        pt-16
        pb-16
      "
    >
      <div
        className="
          relative
          overflow-hidden

          rounded-[32px]
          lg:rounded-[36px]

          border
          border-white/10

          bg-gradient-to-br
          from-white/[0.03]
          to-transparent

          p-8
          sm:p-10
          lg:p-14
        "
      >
        {/* Purple Glow */}
        <div
          className="
            absolute
            -right-32
            -top-32

            w-[350px]
            h-[350px]

            lg:w-[500px]
            lg:h-[500px]

            rounded-full
            bg-violet-500/20
            blur-[120px]
          "
        />

        <div className="relative z-10 grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">

          {/* LEFT */}
          <div>
            <p
              className="
                text-violet-400

                text-xs
                lg:text-sm

                tracking-[0.2em]
                mb-5
              "
            >
              LET&apos;S WORK TOGETHER
            </p>

            <h2
              className="
                text-4xl
                lg:text-[42px]

                font-bold
                leading-[1.15]
              "
            >
              Let&apos;s Build
              <br />
              something great.
            </h2>

            <a
              href="https://wa.me/6281299245048"
              target="_blank"
              rel="noopener noreferrer"
              className="
                mt-10

                inline-flex
                items-center
                justify-center

                w-full
                sm:w-auto

                px-8
                py-4

                rounded-2xl

                bg-violet-600
                hover:bg-violet-500

                transition

                text-base
                lg:text-lg

                font-medium
              "
            >
              Let&apos;s Talk →
            </a>
          </div>

          {/* RIGHT */}
          <div
            className="
              lg:border-l
              lg:border-white/10
              lg:pl-16

              space-y-8
            "
          >

            {/* Email */}
            <div className="flex items-start gap-4">
              <div className="mt-1 shrink-0">
                <Mail
                  size={24}
                  className="text-violet-400"
                />
              </div>

              <div>
                <p className="text-lg lg:text-xl font-medium mb-2">
                  Email
                </p>

                <a
                  href="mailto:triviandono@gmail.com"
                  className="
                    text-white/60
                    hover:text-violet-400
                    transition

                    text-sm
                    lg:text-base

                    break-all
                  "
                >
                  triviandono3088@gmail.com
                </a>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-start gap-4">
              <div className="mt-1 shrink-0">
                <MapPin
                  size={24}
                  className="text-violet-400"
                />
              </div>

              <div>
                <p className="text-lg lg:text-xl font-medium mb-2">
                  Location
                </p>

                <p className="text-white/60 text-sm lg:text-base">
                  Bali, Indonesia
                </p>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="flex items-start gap-4">
              <div className="mt-1 shrink-0">
                <FaWhatsapp
                  size={24}
                  className="text-violet-400"
                />
              </div>

              <div>
                <p className="text-lg lg:text-xl font-medium mb-2">
                  WhatsApp
                </p>

                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    text-white/60
                    hover:text-violet-400
                    transition

                    text-sm
                    lg:text-base
                  "
                >
                  +62 812-9924-5048
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}