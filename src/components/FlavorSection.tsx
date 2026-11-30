import { motion, AnimatePresence } from "framer-motion";
import { Flame, Plus } from "lucide-react";
import { formatEuro, SAUCES, type SauceId, type SauceProduct } from "@/data/sauces";

interface FlavorSectionProps {
  activeSauce: SauceProduct;
  onSelectSauce: (id: SauceId) => void;
  onAddToCart: (sauce: SauceProduct) => void;
}

const PROFILE_LABELS: Array<{ key: keyof SauceProduct["profile"]; label: string }> = [
  { key: "piquant", label: "Intensité piment" },
  { key: "fume", label: "Fumé au chêne" },
  { key: "umami", label: "Profondeur umami" },
  { key: "croquant", label: "Croquant torréfié" },
];

export function FlavorSection({
  activeSauce,
  onSelectSauce,
  onAddToCart,
}: FlavorSectionProps) {
  return (
    <section id="saveurs" className="relative z-20 px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
        {/* Left interactive flavor deck */}
        <div className="lg:col-span-6">
          <p className="mb-3 text-xs font-semibold tracking-[0.26em] text-primary uppercase">
            Profils aromatiques en direct
          </p>
          <h2 className="text-poster mb-8 text-5xl text-foreground sm:text-7xl">
            TROIS <span className="text-primary">TEMPÉRAMENTS</span>
          </h2>

          <div className="mb-8 grid grid-cols-3 gap-2.5">
            {SAUCES.map((sauce) => {
              const isActive = sauce.id === activeSauce.id;
              return (
                <motion.button
                  key={sauce.id}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onSelectSauce(sauce.id)}
                  className={`cursor-pointer rounded-xl border p-3.5 text-left transition-all ${
                    isActive
                      ? "border-primary bg-primary/15 text-foreground"
                      : "border-border bg-obsidian/70 text-muted-foreground hover:border-primary/40"
                  }`}
                >
                  <span className="block text-[11px] font-bold tracking-[0.18em] text-primary">
                    {sauce.code}
                  </span>
                  <span className="mt-1 block font-[var(--font-display)] text-sm font-extrabold">
                    {sauce.name}
                  </span>
                  <span className="mt-1 block text-[11px] text-muted-foreground">
                    {sauce.scoville}
                  </span>
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSauce.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32 }}
              className="glass-obsidian rounded-2xl p-7"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-[var(--font-display)] text-2xl font-extrabold text-foreground">
                    {activeSauce.name}
                  </h3>
                  <p className="text-xs font-medium tracking-[0.14em] text-primary uppercase">
                    {activeSauce.subtitle}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-3 py-1 text-xs font-bold text-primary">
                  <Flame className="size-3.5" />
                  {activeSauce.scoville}
                </span>
              </div>

              <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                {activeSauce.tagline}
              </p>

              {/* Animated sensory meters */}
              <div className="mb-6 space-y-3.5">
                {PROFILE_LABELS.map(({ key, label }) => {
                  const val = activeSauce.profile[key];
                  return (
                    <div key={key}>
                      <div className="mb-1.5 flex justify-between text-xs font-medium">
                        <span className="text-muted-foreground">{label}</span>
                        <span className="font-bold text-foreground">{val}%</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${val}%` }}
                          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                          className="bg-ember-gradient h-full rounded-full"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="mb-6 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
                <strong className="text-foreground">Accords de table : </strong>
                {activeSauce.pairings}
              </p>

              <div className="flex items-center justify-between gap-4">
                <div>
                  <span className="text-poster text-3xl text-foreground">
                    {formatEuro(activeSauce.priceCents)}
                  </span>
                  <span className="ml-2 text-xs text-muted-foreground">
                    / {activeSauce.weightGrams}g
                  </span>
                </div>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onAddToCart(activeSauce)}
                  className="bg-ember-gradient inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-xs font-bold tracking-[0.16em] text-primary-foreground uppercase"
                >
                  <Plus className="size-4" />
                  Ajouter au panier
                </motion.button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right column intentionally frames the live 3D jar behind/alongside */}
        <div className="hidden min-h-[460px] flex-col items-end justify-end lg:col-span-6 lg:flex">
          <div className="glass-obsidian rounded-xl px-4 py-3 text-right">
            <p className="text-[11px] font-bold tracking-[0.2em] text-primary uppercase">
              Bocal 3D synchronisé
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Changez de recette pour observer la robe de l&apos;huile et l&apos;étiquette.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}