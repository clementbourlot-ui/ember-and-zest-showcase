import { motion } from "framer-motion";
import { Eye, Flame, Plus, Sparkles } from "lucide-react";
import {
  formatEuro,
  SAUCES,
  TRILOGY_BUNDLE_PRICE_CENTS,
  type SauceId,
  type SauceProduct,
} from "@/data/sauces";

interface ProductShowcaseProps {
  activeSauceId: SauceId;
  onPreview3D: (id: SauceId) => void;
  onAddSauce: (sauce: SauceProduct) => void;
  onAddTrilogy: () => void;
}

export function ProductShowcase({
  activeSauceId,
  onPreview3D,
  onAddSauce,
  onAddTrilogy,
}: ProductShowcaseProps) {
  const combinedCents = SAUCES.reduce((acc, s) => acc + s.priceCents, 0);

  return (
    <section id="collection" className="bg-volcanic-texture relative z-20 px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.26em] text-primary uppercase">
              Boutique · Petits lots numérotés
            </p>
            <h2 className="text-poster text-5xl text-foreground sm:text-7xl">
              LA <span className="text-primary">COLLECTION</span> BRAISE
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">
            Expédition sous 24h en étui antichoc. Livraison offerte dès 40 € d&apos;achat.
          </p>
        </div>

        {/* 3 Signature Jars */}
        <div className="mb-10 grid gap-6 lg:grid-cols-3">
          {SAUCES.map((sauce) => {
            const isSelected = sauce.id === activeSauceId;
            return (
              <motion.article
                key={sauce.id}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className={`flex flex-col justify-between rounded-2xl border p-7 transition-colors ${
                  isSelected
                    ? "border-primary bg-card"
                    : "border-border bg-obsidian/90 hover:border-primary/50"
                }`}
              >
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <span className="text-xs font-bold tracking-[0.22em] text-primary uppercase">
                      {sauce.code} · {sauce.weightGrams}G
                    </span>
                    <div className="flex items-center gap-0.5" aria-label={`Intensité ${sauce.heatLevel} sur 5`}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Flame
                          key={i}
                          className={`size-3.5 ${
                            i < sauce.heatLevel ? "text-primary" : "text-muted-foreground/30"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Signature swatch strip evoking the condiment oil & heat */}
                  <div
                    className="mb-6 h-1.5 w-full rounded-full"
                    style={{
                      background: `linear-gradient(90deg, ${sauce.visuals.sauceDeepColor}, ${sauce.visuals.oilColor}, ${sauce.visuals.accentHex})`,
                    }}
                  />

                  <h3 className="font-[var(--font-display)] text-2xl font-extrabold text-foreground">
                    {sauce.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold tracking-[0.12em] text-primary uppercase">
                    {sauce.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {sauce.tagline}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {sauce.notes.map((note) => (
                      <span
                        key={note}
                        className="rounded-full border border-border bg-secondary px-3 py-1 text-[11px] font-medium text-foreground/85"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 border-t border-border pt-5">
                  <div className="mb-4 flex items-baseline justify-between">
                    <span className="text-poster text-4xl text-foreground">
                      {formatEuro(sauce.priceCents)}
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground">
                      {sauce.scoville}
                    </span>
                  </div>

                  <div className="flex gap-2.5">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => onAddSauce(sauce)}
                      className="bg-ember-gradient flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-3 text-xs font-bold tracking-[0.14em] text-primary-foreground uppercase"
                    >
                      <Plus className="size-4" />
                      Ajouter
                    </motion.button>
                    <button
                      type="button"
                      onClick={() => onPreview3D(sauce.id)}
                      title="Inspecter ce bocal en 3D"
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-secondary px-4 py-3 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      <Eye className="size-3.5" />
                      3D
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Featured Coffret Trilogie Banner */}
        <div className="relative overflow-hidden rounded-3xl border border-primary/40 bg-basalt p-8 md:p-12">
          <div className="grid items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-8">
              <p className="mb-2 inline-flex items-center gap-2 text-xs font-bold tracking-[0.24em] text-primary uppercase">
                <Sparkles className="size-3.5" />
                Coffret dégustation · Livraison offerte incluse
              </p>
              <h3 className="text-poster text-4xl text-foreground sm:text-6xl">
                LA TRILOGIE COMPLÈTE <span className="text-primary">3 × 210G</span>
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Réunissez Braise Originale, Noir d&apos;Umami et Agrume Ardent dans notre coffret
                noir embossé avec cuillère de service en acier brossé.
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 md:col-span-4 md:items-end">
              <div className="flex items-baseline gap-3">
                <span className="text-base text-muted-foreground line-through">
                  {formatEuro(combinedCents)}
                </span>
                <span className="text-poster text-5xl text-primary">
                  {formatEuro(TRILOGY_BUNDLE_PRICE_CENTS)}
                </span>
              </div>
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={onAddTrilogy}
                className="bg-ember-gradient inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3.5 text-xs font-bold tracking-[0.16em] text-primary-foreground uppercase"
              >
                <Plus className="size-4" />
                Ajouter le coffret
              </motion.button>
            </div>
          </div>
        </div>

        {/* Monumental Editorial Footer */}
        <footer className="mt-24 border-t border-border pt-14">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <span className="text-poster text-[clamp(4rem,15vw,12rem)] text-foreground/90">
              BRAISE<span className="text-primary">.</span>
            </span>
            <div className="space-y-1 text-xs text-muted-foreground md:text-right">
              <p className="font-semibold tracking-[0.2em] text-foreground uppercase">
                Atelier Parisien · Petits lots artisanaux
              </p>
              <p>© {new Date().getFullYear()} BRAISE — Tous droits réservés.</p>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}