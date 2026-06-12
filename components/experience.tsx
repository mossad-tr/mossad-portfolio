"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

export default function Experience() {
  return (
    <section
      id="experience"
      className="max-w-6xl mx-auto px-6 lg:px-8 pt-[4rem] pb-[4rem]"
    >
      {/* Heading */}
      <div className="mb-16 lg:mb-24">
        <p className="text-violet-400 text-sm tracking-[0.2em] mb-4">
          EXPERIENCE
        </p>

        <h2 className="text-4xl lg:text-6xl font-bold">
          My Journey
        </h2>
      </div>

      {/* Desktop */}
      <div className="hidden lg:block relative">
        <div
          className="
          absolute
          top-5
          left-0
          right-0
          h-px
          bg-gradient-to-r
          from-white/5
          via-violet-500/20
          to-white/5
          "
        />

        <div className="grid grid-cols-3 gap-8 relative">

          {/* Item 1 */}
          <div className="transition-all duration-500 hover:-translate-y-2">
            <div className="w-5 h-5 rounded-full bg-white mb-8" />

            <div
              className="
              p-8
              rounded-[32px]
              border
              border-white/5
              bg-white/[0.02]
              backdrop-blur-sm
              min-h-[320px]
              "
            >
              <span className="inline-flex px-4 py-2 rounded-full border border-white/10 text-sm text-white/60 mb-8">
                2015 — 2022
              </span>

              <h3 className="text-2xl font-semibold mb-6">
                Multimedia Production
              </h3>

              <div className="space-y-3 text-white/60">
                <p>Interactive Installations</p>
                <p>Event Technology Support</p>
                <p>Digital Experiences</p>
              </div>

              <p className="mt-8 text-white/40 text-sm leading-7">
                Supported interactive installations, event technologies,
                and gaming experiences for over six years.
              </p>
            </div>
          </div>

          {/* Item 2 */}
          <div className="transition-all duration-500 hover:-translate-y-2">
            <div className="w-5 h-5 rounded-full bg-sky-400 mb-8" />

            <div
              className="
              p-8
              rounded-[32px]
              border
              border-sky-500/10
              bg-sky-500/[0.03]
              backdrop-blur-sm
              min-h-[320px]
              "
            >
              <span className="inline-flex px-4 py-2 rounded-full border border-sky-500/20 text-sky-300 text-sm mb-8">
                2025 — Present
              </span>

              <h3 className="text-2xl font-semibold mb-6">
                WordPress Developer
              </h3>

              <div className="space-y-3 text-white/60">
                <p>Elementor</p>
                <p>WPBakery</p>
                <p>Content Update</p>
              </div>

              <p className="mt-8 text-white/40 text-sm leading-7">
                Developed and maintained WordPress websites at Jupitragency. 
            Focused on building pages using Elementor and WPBakery, 
            while managing daily web content.
              </p>
            </div>
          </div>

          {/* Item 3 */}
          <div className="transition-all duration-500 hover:-translate-y-2">
            <div className="w-5 h-5 rounded-full bg-violet-400 mb-8" />

            <div
              className="
              p-8
              rounded-[32px]
              border
              border-violet-500/10
              bg-violet-500/[0.03]
              backdrop-blur-sm
              min-h-[320px]
              "
            >
              <span className="inline-flex px-4 py-2 rounded-full border border-violet-500/20 text-violet-300 text-sm mb-8">
                Present
              </span>

              <h3 className="text-2xl font-semibold mb-6">
                Technical SEO Support
              </h3>

              <div className="space-y-3 text-white/60">
                <p>Crawlability</p>
                <p>Indexing</p>
                <p>Performance Checks</p>
              </div>

              <p className="mt-8 text-white/40 text-sm leading-7">
                Working alongside the agency team to improve website search visibility, 
                indexing, and optimize on-page elements.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Mobile + Tablet */}
<div className="lg:hidden">
  <Swiper
    modules={[Pagination]}
    slidesPerView={1}
    spaceBetween={20}
    pagination={{
      clickable: true,
    }}
    className="pb-12"
  >
    {/* Slide 1 */}
    <SwiperSlide>
      <div className="px-1">
        <div
          className="
          p-8
          rounded-[32px]
          border
          border-white/5
          bg-white/[0.02]
          backdrop-blur-sm
          min-h-[320px]
          "
        >
          <span className="inline-flex px-4 py-2 rounded-full border border-white/10 text-sm text-white/60 mb-8">
            2015 — 2022
          </span>

          <h3 className="text-2xl font-semibold mb-6">
            Multimedia Production
          </h3>

          <div className="space-y-3 text-white/60">
            <p>Interactive Installations</p>
            <p>Event Technology Support</p>
            <p>Digital Experiences</p>
          </div>

          <p className="mt-8 text-white/40 text-sm leading-7">
            Supported interactive installations, event technologies,
            and gaming experiences for over six years.
          </p>
        </div>
      </div>
    </SwiperSlide>

    {/* Slide 2 */}
    <SwiperSlide>
      <div className="px-1">
        <div
          className="
          p-8
          rounded-[32px]
          border
          border-sky-500/10
          bg-sky-500/[0.03]
          backdrop-blur-sm
          min-h-[320px]
          "
        >
          <span className="inline-flex px-4 py-2 rounded-full border border-sky-500/20 text-sky-300 text-sm mb-8">
            2025 — Present
          </span>

          <h3 className="text-2xl font-semibold mb-6">
            WordPress Developer
          </h3>

          <div className="space-y-3 text-white/60">
            <p>Elementor</p>
            <p>WPBakery</p>
            <p>Content Update</p>
          </div>

          <p className="mt-8 text-white/40 text-sm leading-7">
            Developed and maintained WordPress websites at Jupitragency. 
            Focused on building pages using Elementor and WPBakery, 
            while managing daily web content.
          </p>
        </div>
      </div>
    </SwiperSlide>

    {/* Slide 3 */}
    <SwiperSlide>
      <div className="px-1">
        <div
          className="
          p-8
          rounded-[32px]
          border
          border-violet-500/10
          bg-violet-500/[0.03]
          backdrop-blur-sm
          min-h-[320px]
          "
        >
          <span className="inline-flex px-4 py-2 rounded-full border border-violet-500/20 text-violet-300 text-sm mb-8">
            Present
          </span>

          <h3 className="text-2xl font-semibold mb-6">
            Technical SEO Support
          </h3>

          <div className="space-y-3 text-white/60">
            <p>Crawlability</p>
            <p>Indexing</p>
            <p>Performance Checks</p>
          </div>

          <p className="mt-8 text-white/40 text-sm leading-7">
              Working alongside the agency team to improve website search visibility, 
              indexing, and optimize on-page elements.
          </p>
        </div>
      </div>
    </SwiperSlide>
  </Swiper>
</div>
    </section>
  );
}