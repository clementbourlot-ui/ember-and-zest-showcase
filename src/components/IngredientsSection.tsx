import { motion } from "framer-motion";
import { INGREDIENTS } from "@/data/sauces";

export function IngredientsSection() {
  return (
    <section
      id="ingredients"
      className="bg-basalt-band relative z-20 border-y border-border px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.26em] text-primary uppercase">
              Matière première · Traçabilité totale
            </p>
            <h2 className="text-poster text-5xl text-foreground sm:text-7xl">
              DES INGRÉDIENTS <span className="text-primary">BRUTS</span>, SANS COMPROMIS.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Aucun extrait de capsaïcine, aucun sucre raffiné ni conservateur. Seuls le feu doux,
            des épices entières concassées minute et une huile pressée à froid.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {INGREDIENTS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="group overflow-hidden rounded-2xl border border-border bg-obsidian"
            >
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  width={1024}
                  height={1024}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
                <span className="text-poster absolute top-4 left-4 text-5xl text-primary/90">
                  {item.number}
                </span>
                <span className="glass-obsidian absolute right-4 bottom-4 rounded-full px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-foreground uppercase">
                  {item.process}
                </span>
              </div>

              <div className="p-6">
                <p className="mb-1.5 text-[11px] font-semibold tracking-[0.2em] text-primary uppercase">
                  {item.origin}
                </p>
                <h3 className="mb-3 font-[var(--font-display)] text-xl font-extrabold text-foreground">
                  {item.name}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}