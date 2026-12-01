import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Flame } from "lucide-react";
import { SAUCES, STORY_BEATS, type SauceId, type SauceProduct } from "@/data/sauces";

interface ScrollStorySectionsProps {
  activeSauce: SauceProduct;
  onSelectSauce: (id: SauceId) => void;
}

export function ScrollStorySections({ activeSauce, onSelectSauce }: ScrollStorySectionsProps) {
  return (
    <>
      {/* HERO SECTION: Colossal typography layered behind the 3D jar, interactive controls above */}
      <section
        id="top"
        className="relative flex min-h-screen flex-col justify-between overflow-x-clip px-6 pt-24 pb-8 md:px-12"
      >
        {/* Background monumental poster text behind the 3D canvas (z-0) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 flex flex-col items-center justify-center pt-16 select-none"
        >
          <span className="text-poster text-[clamp(5.5rem,20vw,18rem)] text-foreground/8">
            BRAISE
          </span>
          <span className="text-poster text-outline-ember -mt-3 text-[clamp(3.6rem,12vw,11rem)] opacity-60">
            FEU LIQUIDE
          </span>
        </div>

        {/* Top foreground editorial header (z-20) */}
        <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-5 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl"
          >
            <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.24em] text-primary uppercase">
              <Flame className="size-3.5" />
              Atelier de condiments gastronomiques · Paris
            </p>
            <h1 className="text-poster text-5xl text-foreground sm:text-6xl md:text-7xl">
              L&apos;ART DU <span className="text-primary">FEU</span> EN BOCAL.
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xs space-y-4 md:text-right"
          >
            <p className="text-sm leading-relaxed text-muted-foreground">
              Des condiments relevés d&apos;inspiration chef : huiles infusées à 180°C, piments fumés
              au chêne et garniture croquante pour sublimer la table.
            </p>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="#collection"
                className="bg-ember-gradient inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold tracking-[0.16em] text-primary-foreground uppercase"
              >
                Commander
                <ArrowUpRight className="size-4" />
              </motion.a>
              <a
                href="#saveurs"
                className="glass-obsidian inline-flex items-center rounded-full px-5 py-3 text-xs font-semibold tracking-[0.16em] text-foreground uppercase transition-colors hover:border-primary/60 hover:text-primary"
              >
                Saveurs
              </a>
            </div>
          </motion.div>
        </div>

        {/* Center breathing zone dedicated to the photorealistic 3D jar */}
        <div className="h-[38vh] min-h-[260px] md:h-[46vh]" aria-hidden="true" />

        {/* Bottom HUD bar: live 3D jar edition selector + scroll prompt */}
        <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex flex-wrap items-center gap-2">
            {SAUCES.map((s) => {
              const active = s.id === activeSauce.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onSelectSauce(s.id)}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase transition-all ${
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-obsidian/70 text-muted-foreground hover:border-primary/50 hover:text-foreground"
                  }`}
                >
                  {s.code} · {s.name}
                </button>
              );
            })}
          </div>

          <a
            href="#histoire"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase transition-colors hover:text-primary"
          >
            <span>Faire défiler</span>
            <ArrowDown className="size-4 animate-bounce text-primary" />
          </a>
        </div>
      </section>

      {/* GSAP SCROLL-DRIVEN STORYTELLING CHAPTERS */}
      <section id="histoire" className="relative z-20 px-6 md:px-12">
        <div className="mx-auto max-w-7xl">
          {STORY_BEATS.map((beat) => {
            const isRight = beat.align === "right";
            return (
              <div
                key={beat.id}
                data-story-beat={beat.id}
                className={`flex min-h-[85vh] items-center py-20 ${
                  isRight ? "justify-end" : "justify-start"
                }`}
              >
                <div className="story-card glass-obsidian max-w-md rounded-2xl p-7 md:p-9">
                  <div className="mb-4 flex items-center justify-between border-b border-border pb-4">
                    <span className="text-xs font-semibold tracking-[0.24em] text-primary uppercase">
                      {beat.eyebrow}
                    </span>
                    <span className="text-poster text-3xl text-primary/80">{beat.chapter}</span>
                  </div>

                  <h2 className="text-poster mb-5 text-4xl text-foreground sm:text-5xl">
                    {beat.headline}
                  </h2>

                  <p className="mb-8 text-base leading-relaxed text-muted-foreground">
                    {beat.body}
                  </p>

                  <div className="flex items-baseline gap-4 border-t border-border pt-5">
                    <span className="text-poster text-4xl text-primary">{beat.metricValue}</span>
                    <span className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
                      {beat.metricLabel}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}