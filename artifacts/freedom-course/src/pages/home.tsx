import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Play, Check, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const DM_SLIDES = [
  {
    images: ["/dm-sewp-1.jpg"],
    quote: "You have truly made me a free man.",
    handle: "@sewp.010",
  },
  {
    images: ["/dm-sewp-2.jpg"],
    quote: "Trying to articulate the love I feel for you is like trying to count the stars.",
    handle: "@sewp.010",
  },
  {
    images: ["/dm-sj.png"],
    quote: "Thank u Roger, because of you I've started to embrace myself more. Thank u so much.",
    handle: "@starscouldvomit",
  },
  {
    images: ["/dm-mina.png"],
    quote: "You're my inspiration to be more free, and I've been trying to ignore those feelings.",
    handle: "@mushrooomina",
  },
  {
    images: ["/dm-vervants.png"],
    quote: "I just wanted to give this message as thanks for this past year, indirectly helping me become who I am right now. I have goals and I know I can achieve them.",
    handle: "@vervants",
  },
];

function DmCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 4000, stopOnInteraction: true }),
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    return () => { emblaApi.off("select", onSelect); };
  }, [emblaApi]);

  return (
    <section className="py-32 px-6 bg-neutral-950">
      <div className="max-w-2xl mx-auto">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-3xl md:text-5xl font-bold mb-4 tracking-tight text-center"
        >
          What People Are Saying
        </motion.h2>
        <p className="text-white/30 text-sm text-center mb-14 uppercase tracking-widest">Real DMs</p>

        <div className="relative">
          <div className="overflow-hidden rounded-2xl" ref={emblaRef}>
            <div className="flex">
              {DM_SLIDES.map((slide, i) => (
                <div key={i} className="flex-[0_0_100%] min-w-0">
                  <div className="bg-black border border-neutral-800 rounded-2xl p-6 mx-1">
                    <div className={`grid gap-3 mb-6 ${slide.images.length === 1 ? "grid-cols-1" : "grid-cols-2"}`}>
                      {slide.images.map((src, j) => (
                        <img key={j} src={src} alt={`DM from ${slide.handle}`} className="rounded-xl w-full object-cover object-center max-h-80" />
                      ))}
                    </div>
                    <p className="text-white/70 text-base italic leading-relaxed mb-3">"{slide.quote}"</p>
                    <p className="text-white/40 text-sm">{slide.handle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {DM_SLIDES.length > 1 && (
            <>
              <button
                onClick={scrollPrev}
                className="absolute left-[-20px] top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-white" />
              </button>
              <button
                onClick={scrollNext}
                className="absolute right-[-20px] top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-white" />
              </button>
            </>
          )}
        </div>

        {DM_SLIDES.length > 1 && (
          <div className="flex justify-center gap-2 mt-6">
            {DM_SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => emblaApi?.scrollTo(i)}
                className={`w-1.5 h-1.5 rounded-full transition-all ${i === selectedIndex ? "bg-white w-4" : "bg-white/20"}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4">
        <span className="text-white/50 text-xs tracking-widest uppercase">Life Maxxing</span>
        <a href="/login" className="text-white text-sm font-medium bg-white/10 hover:bg-white/20 border border-white/20 rounded-full px-5 py-2 transition-colors">
          Sign In
        </a>
      </nav>
      {/* SECTION 1 — Hero */}
      <section className="isolate relative min-h-[100dvh] flex flex-col items-center justify-center px-6 py-24 text-center overflow-hidden">
        {/* COLLAGE BACKGROUND
             - Add images/videos as tiles below. Minimum 6 to fill the grid nicely.
             - type: "image" for photos, type: "video" for .mp4 clips
             - When only 1 tile exists it renders full-bleed; once you add more it becomes a mosaic grid.
        */}
        {(() => {
          const tiles: { type: "image" | "video"; src: string }[] = [
            { type: "video", src: "/collage-2.mp4" },
            { type: "video", src: "/collage-3.mp4" },
            { type: "video", src: "/collage-4.mp4" },
            { type: "video", src: "/collage-5.mp4" },
            { type: "video", src: "/collage-6.mp4" },
            { type: "video", src: "/collage-7.mp4" },
            { type: "video", src: "/collage-9.mp4" },
          ];
          const isSingle = tiles.length === 1;
          return (
            <div className="absolute inset-0 -z-10">
              {isSingle ? (
                // Full-bleed single image/video
                tiles[0].type === "video" ? (
                  <video
                    src={tiles[0].src}
                    autoPlay muted loop playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src={tiles[0].src}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                )
              ) : (
                // Mosaic grid for multiple tiles
                <div className="grid grid-cols-3 md:grid-cols-4 h-full w-full">
                  {Array.from({ length: 12 }).map((_, i) => {
                    const tile = tiles[i % tiles.length];
                    return (
                      <div key={i} className="relative overflow-hidden">
                        {tile.type === "video" ? (
                          <video
                            src={tile.src}
                            autoPlay muted loop playsInline
                            className="absolute inset-0 w-full h-full object-cover"
                          />
                        ) : (
                          <img
                            src={tile.src}
                            alt=""
                            className="absolute inset-0 w-full h-full object-cover"
                            style={{ objectPosition: `${(i * 17) % 100}% ${(i * 31) % 100}%` }}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
              {/* Dark overlay for text legibility */}
              <div className="absolute inset-0 bg-black/40" />
              {/* Vignette edges */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_60%,_black_100%)]" />
            </div>
          );
        })()}
        
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="relative max-w-4xl mx-auto space-y-8 z-10 px-4 py-8 rounded-2xl"
          style={{ background: "rgba(0,0,0,0.35)", backdropFilter: "blur(2px)" }}
        >
          <motion.h1
            variants={fadeUp}
            className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[1] text-white"
            style={{ textShadow: "0 2px 20px rgba(0,0,0,0.8)" }}
          >
            LIFE MAXXING
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-xl md:text-2xl text-white/80 font-light tracking-wide"
            style={{ textShadow: "0 1px 12px rgba(0,0,0,0.9)" }}
          >
            9 Principles That Will Transform Your Life
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex flex-col items-center gap-1 text-white/60 text-base md:text-lg"
            style={{ textShadow: "0 1px 12px rgba(0,0,0,0.9)" }}
          >
            <span>Master your mind.</span>
            <span>Build your body.</span>
            <span>Enjoy your life.</span>
          </motion.div>

          {/* Social proof stats */}
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-6 md:gap-10 pt-2">
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-bold text-white">50M+</p>
              <p className="text-xs text-white/50 uppercase tracking-widest mt-1">Views</p>
            </div>
            <div className="w-px h-10 bg-white/10" />
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-bold text-white">130K+</p>
              <p className="text-xs text-white/50 uppercase tracking-widest mt-1">Followers</p>
            </div>
            <div className="hidden sm:block w-px h-10 bg-white/10" />
            <div className="hidden sm:block text-center">
              <p className="text-base font-bold text-white">TikTok · Instagram · YouTube</p>
              <p className="text-xs text-white/50 uppercase tracking-widest mt-1">Platforms</p>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg font-medium bg-white text-black hover:bg-neutral-200 rounded-full" asChild>
              <a href="https://buy.stripe.com/8x200jbY87yjbfjfL3aVa00" target="_blank" rel="noopener noreferrer">Start Life Maxxing — $39 AUD</a>
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-lg font-medium border-white/60 text-white hover:bg-white/10 rounded-full" asChild>
              <a href="#trailer">Watch Trailer</a>
            </Button>
          </motion.div>

          <motion.p variants={fadeUp} className="text-sm text-white/70 pt-2">
            Founding Member Pricing. Lifetime Access. <br className="sm:hidden" /> Price increases to $99 upon launch.
          </motion.p>
        </motion.div>
      </section>

      {/* SECTION 2 — Trailer */}
      <section id="trailer" className="py-24 px-6 bg-neutral-950">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="max-w-5xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center tracking-tight">Watch The Trailer</h2>
          <div className="relative aspect-video bg-black border border-neutral-800 rounded-2xl overflow-hidden group cursor-pointer flex items-center justify-center">
            {/* Optional: <video autoPlay muted loop className="absolute inset-0 w-full h-full object-cover opacity-50" /> */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="relative z-10 w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Play className="w-8 h-8 text-white ml-1" />
            </div>
          </div>
        </motion.div>
      </section>

      {/* SECTION 3 — My Story */}
      <section className="py-32 px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="max-w-3xl mx-auto space-y-12"
        >
          <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-bold tracking-tighter">
            Two Years Ago I Was Terrified.
          </motion.h2>

          {/* Before videos — shy era */}
          <motion.div variants={fadeUp} className="grid grid-cols-2 gap-3">
            {/* Left — image */}
            <div className="relative aspect-[9/16] rounded-xl overflow-hidden border border-neutral-800">
              <img
                src="/shy-before.png"
                alt="Before — shy era"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 text-xs text-white/60 font-medium tracking-widest uppercase">Before</div>
            </div>
            {/* Right — video */}
            <div className="relative aspect-[9/16] rounded-xl overflow-hidden border border-neutral-800">
              <video
                src="/shy-2.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <div className="space-y-8 text-xl md:text-2xl text-neutral-400 leading-relaxed font-light">
            <motion.p variants={fadeUp}>
              Two years ago I was <span className="font-bold text-red-500">scared</span> of public transport because there were too many people. I was <span className="font-bold text-red-500">scared</span> to sit next to girls. <span className="font-bold text-red-500">Scared</span> to start conversations. <span className="font-bold text-red-500">Scared</span> of judgement. <span className="font-bold text-red-500">Scared</span> of embarrassing myself.
            </motion.p>
            {/* Roger story video */}
            <motion.div variants={fadeUp} className="rounded-2xl overflow-hidden border border-neutral-800 aspect-video w-full">
              <video
                src="/roger-story.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.p variants={fadeUp} className="text-white">
              Today I create content in public viewed by millions, talk to strangers, approach uncomfortable situations, and live with a level of freedom I never thought was possible.
            </motion.p>
            <motion.p variants={fadeUp}>
              This course breaks down the exact process that helped me transform.
            </motion.p>
          </div>
        </motion.div>
      </section>

      {/* SECTION 4 — After This Course */}
      <section className="py-32 px-6 bg-neutral-950">
        <div className="max-w-2xl mx-auto">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-3xl md:text-5xl font-bold mb-16 tracking-tight text-center"
          >
            After This Course You Will…
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="flex flex-col"
          >
            {[
              "Care less about what people think",
              "Become your own source of validation",
              "Stop overthinking every interaction",
              "Build habits that compound for life",
              "Feel happier day to day",
              "Develop a stronger mindset",
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="flex items-center gap-6 py-5 border-b border-white/8 group"
              >
                <span className="text-white/25 text-sm font-mono shrink-0 w-5 text-right tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-xl md:text-2xl font-medium text-white flex-1">{item}</span>
                <Check className="w-5 h-5 text-white/20 shrink-0" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SECTION 5 — Teachers */}
      <section className="py-32 px-6 bg-black">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-16"
          >
            <p className="text-xs tracking-[0.3em] uppercase text-neutral-500 mb-4">Your Teachers</p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Who's Teaching You</h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              {
                handle: "@roger.rari",
                name: "Roger Rari",
                url: "https://www.instagram.com/roger.rari/?hl=en",
                bio: "Creator of Life Maxxing. 50M+ views. Helping people live without fear.",
                initials: "RR",
                gradient: "from-neutral-700 to-neutral-900",
                photo: "/roger-rari-pfp.jpg",
              },
              {
                handle: "@tevonisfree",
                name: "Tevon",
                url: "https://www.instagram.com/tevonisfree/",
                bio: "Freedom coach and content creator helping people break out of their comfort zone.",
                initials: "T",
                gradient: "from-neutral-600 to-neutral-800",
                photo: "/tevon-pfp.jpg",
              },
              {
                handle: "@joyboyjayme",
                name: "Jayme",
                url: "https://www.instagram.com/joyboyjayme/",
                bio: "Spreading joy and teaching the art of living fully in the present moment.",
                initials: "J",
                gradient: "from-neutral-700 to-neutral-900",
              },
            ].map((teacher, i) => (
              <motion.a
                key={i}
                variants={fadeUp}
                href={teacher.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center text-center gap-5 p-8 rounded-2xl bg-neutral-950 border border-neutral-900 hover:border-neutral-700 transition-colors"
              >
                <div className="w-20 h-20 rounded-full border border-white/10 overflow-hidden shrink-0">
                  {teacher.photo ? (
                    <img src={teacher.photo} alt={teacher.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className={`w-full h-full bg-gradient-to-br ${teacher.gradient} flex items-center justify-center`}>
                      <span className="text-white text-xl font-bold">{teacher.initials}</span>
                    </div>
                  )}
                </div>
                <div>
                  <p className="font-semibold text-white text-lg mb-1">{teacher.name}</p>
                  <p className="text-neutral-500 text-sm mb-4">{teacher.handle}</p>
                  <p className="text-neutral-400 text-sm leading-relaxed">{teacher.bio}</p>
                </div>
                <div className="flex items-center gap-1.5 text-neutral-500 group-hover:text-white text-xs transition-colors mt-auto">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                  Follow on Instagram
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SECTION 6 — The Philosophy */}
      <section className="py-32 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-16"
          >
            <p className="text-xs tracking-[0.3em] uppercase text-neutral-500 mb-4">What's Inside</p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">The Philosophy</h2>
            <p className="text-neutral-400 text-lg max-w-xl mx-auto leading-relaxed">
              Over 4 hours of premium cinematic lessons built around nine timeless principles.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12"
          >
            {[
              "Self-belief",
              "Confidence",
              "Discipline",
              "Gratitude",
              "Physical health",
              "Mental resilience",
              "Emotional freedom",
              "Strong relationships",
              "A meaningful life",
            ].map((trait, i) => (
              <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-neutral-950 border border-neutral-900">
                <span className="text-neutral-600 text-xs font-mono">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-white/70 text-sm">{trait}</span>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center space-y-3"
          >
            <p className="text-neutral-500 text-sm">The principles remain hidden until you begin the course.</p>
            <p className="text-neutral-600 text-sm">The journey is designed to unfold one principle at a time.</p>
          </motion.div>
        </div>
      </section>

      {/* CASE STUDY — Jayden */}
      <section className="py-32 px-6 bg-black">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
          className="max-w-5xl mx-auto"
        >
          <motion.p variants={fadeUp} className="text-xs tracking-[0.3em] uppercase text-neutral-500 mb-6 text-center">Real Result</motion.p>
          <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold tracking-tighter text-center mb-16">
            We Met A Random Fan In Melbourne.<br className="hidden md:block" /> He Was Terrified.
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* Photo */}
            <motion.div variants={fadeUp} className="relative rounded-2xl overflow-hidden border border-neutral-800">
              <img
                src="/case-study-jayden.png"
                alt="Jayden — fan transformation"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/90 to-transparent">
                <p className="text-white font-medium">@jaydendesilva</p>
                <p className="text-neutral-400 text-sm">Random fan. Melbourne. One night.</p>
              </div>
            </motion.div>

            {/* Story text */}
            <motion.div variants={fadeUp} className="space-y-6 text-lg text-neutral-400 leading-relaxed">
              <p className="text-white text-xl md:text-2xl font-light leading-relaxed">
                "He was scared. Anxious. The kind of guy who blends into the background and hopes no one notices him."
              </p>
              <p>
                We brought Jayden along for the night — a complete stranger who'd followed us online. We took him through our stunts, pushed him into situations that terrified him, and watched something shift.
              </p>
              <p>
                By the end of the night he was a different person. Not because he got lucky — because he got exposure.
              </p>
              <p className="text-white">
                I can't do that with every person who finds me online. That's exactly why I built this course.
              </p>
              <p className="text-neutral-600 text-base">
                The course is that night, bottled. The process, the framework, the reps — available to you whenever you're ready.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* SECTION 6 — Testimonials */}
      <DmCarousel />

      {/* SECTION 7 — FAQ */}
      <section className="py-32 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.h2 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-3xl md:text-5xl font-bold mb-16 tracking-tight text-center"
          >
            Frequently Asked Questions
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <Accordion type="single" collapsible className="w-full space-y-4">
              {[
                { q: "When does the course launch?", a: "Life Maxxing is launching very soon. Pre-order now to lock in the founding member price of $39 AUD before it increases to $99." },
                { q: "Is this for beginners?", a: "Yes — Life Maxxing was built for anyone who wants to live a happier, healthier and more meaningful life. Whether you're starting from zero or pushing past a wall, the principles apply to everyone." },
                { q: "Will I get future updates?", a: "Absolutely. Founding members get lifetime access and all future updates included at no extra cost." }
              ].map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border-neutral-800 bg-neutral-950 px-6 rounded-xl">
                  <AccordionTrigger className="text-left text-lg font-medium py-6 hover:no-underline [&[data-state=open]>svg]:rotate-180">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-neutral-400 text-base leading-relaxed pb-6">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* SECTION 8 — Guarantee / Delivery Video */}
      <section className="py-24 px-6 bg-black">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="max-w-2xl mx-auto text-center space-y-8"
        >
          <div className="space-y-3">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter">My Personal Guarantee</h2>
            <p className="text-neutral-400 text-lg max-w-xl mx-auto">If you go through the entire course — complete every video and all the homework assignments and still feel it wasn't worth it, reach out within 30 days for a full refund. No questions asked.</p>
          </div>
          <p className="text-neutral-600 text-sm">— Roger Rari</p>
        </motion.div>
      </section>

      {/* SECTION 8 — Pricing */}
      <section className="py-32 px-6 bg-neutral-950">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="max-w-xl mx-auto"
        >
          <div className="bg-black border border-neutral-800 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neutral-800 via-white to-neutral-800 opacity-20" />
            
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Founding Member Pricing</h2>
            <div className="flex items-baseline justify-center gap-2 mb-2">
              <span className="text-6xl md:text-7xl font-bold tracking-tighter">$39</span>
              <span className="text-xl text-neutral-500 font-medium">AUD</span>
            </div>
            <p className="text-neutral-400 mb-10">One-time payment. Lifetime access.</p>

            <ul className="space-y-4 mb-8 text-left max-w-sm mx-auto">
              {[
                "Lifetime Access To All 9 Principles",
                "Future Updates Included",
                "Founding Member Pricing",
                "Price Increases To $99 After Launch"
              ].map((feature, i) => (
                <li key={i} className="flex items-center gap-4 text-neutral-300">
                  <Check className="w-5 h-5 text-white shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="mb-10 rounded-2xl border border-white/10 bg-white/5 p-5 text-left max-w-sm mx-auto">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-semibold tracking-widest uppercase text-white/40">Bonus</span>
                <span className="text-xs bg-white text-black font-semibold rounded-full px-2 py-0.5">Free</span>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shrink-0 flex items-center justify-center text-xl">🧘</div>
                <div>
                  <p className="font-semibold text-white text-sm mb-1">Mindfulness App Access</p>
                  <p className="text-neutral-400 text-xs leading-relaxed">Course buyers get free access to the companion iOS mindfulness app — the daily tool to keep your mind sharp while you do the work.</p>
                  <p className="text-white/30 text-xs mt-2">iOS only</p>
                </div>
              </div>
            </div>

            <Button size="lg" className="w-full h-16 text-xl font-medium bg-white text-black hover:bg-neutral-200 rounded-full" asChild>
              <a href="https://buy.stripe.com/8x200jbY87yjbfjfL3aVa00" target="_blank" rel="noopener noreferrer">Start Life Maxxing</a>
            </Button>
          </div>
        </motion.div>
      </section>

      {/* SECTION 9 — Final CTA */}
      <section className="py-40 px-6 text-center">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="max-w-4xl mx-auto space-y-12"
        >
          <div className="space-y-4">
            <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-bold tracking-tighter">
              This Isn't A Course About Confidence.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-2xl md:text-4xl font-light text-neutral-500">
              It's About Freedom.
            </motion.p>
          </div>
          
          <motion.div variants={fadeUp}>
            <Button size="lg" className="h-16 px-10 text-xl font-medium bg-white text-black hover:bg-neutral-200 rounded-full" asChild>
              <a href="https://buy.stripe.com/8x200jbY87yjbfjfL3aVa00" target="_blank" rel="noopener noreferrer">Start Life Maxxing</a>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 border-t border-neutral-900 text-center text-neutral-600">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-medium text-neutral-400">Roger Rari — Life Maxxing</p>
          <a
            href="https://www.instagram.com/roger.rari/?hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-400 hover:text-white transition-colors duration-200 text-sm"
          >
            @roger.rari
          </a>
          <p className="text-sm">© {new Date().getFullYear()} All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}