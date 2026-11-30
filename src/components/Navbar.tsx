import { motion } from "framer-motion";
import { Flame, ShoppingBag } from "lucide-react";

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 py-4 md:px-8">
      <nav className="glass-obsidian mx-auto flex max-w-7xl items-center justify-between rounded-full px-5 py-3">
        <a href="#top" className="flex items-center gap-2.5 text-foreground">
          <span className="bg-ember-gradient flex size-8 items-center justify-center rounded-full text-primary-foreground">
            <Flame className="size-4" />
          </span>
          <span className="font-[var(--font-display)] text-lg font-extrabold tracking-[0.18em]">
            BRAISE
          </span>
        </a>

        <div className="hidden items-center gap-8 text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase md:flex">
          <a href="#histoire" className="transition-colors hover:text-primary">
            Histoire
          </a>
          <a href="#saveurs" className="transition-colors hover:text-primary">
            Saveurs
          </a>
          <a href="#ingredients" className="transition-colors hover:text-primary">
            Ingrédients
          </a>
          <a href="#collection" className="transition-colors hover:text-primary">
            Collection
          </a>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={onOpenCart}
          aria-label="Ouvrir le panier"
          className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-primary px-4 py-2 text-xs font-bold tracking-[0.14em] text-primary-foreground uppercase transition-opacity hover:opacity-90"
        >
          <ShoppingBag className="size-3.5" />
          <span>Panier</span>
          <span className="flex min-w-5 items-center justify-center rounded-full bg-obsidian px-1.5 py-0.5 text-[11px] font-bold text-primary">
            {cartCount}
          </span>
        </motion.button>
      </nav>
    </header>
  );
}