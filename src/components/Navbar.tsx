import { motion } from "framer-motion";
import { Flame, Moon, ShoppingBag, Sun } from "lucide-react";
import { Switch } from "@/components/ui/switch";

interface NavbarProps {
  cartCount: number;
  theme: "dark" | "light";
  onToggleTheme: (isDark: boolean) => void;
  onOpenCart: () => void;
}

export function Navbar({ cartCount, theme, onToggleTheme, onOpenCart }: NavbarProps) {
  const isDark = theme === "dark";

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 py-3 sm:px-4 sm:py-4 md:px-8">
      <nav className="glass-obsidian mx-auto flex max-w-7xl items-center justify-between gap-2 rounded-full px-3.5 py-2.5 sm:px-5 sm:py-3">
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

        <div className="flex items-center gap-2 sm:gap-3">
          <label
            htmlFor="theme-mode-switch"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-secondary/75 px-2.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-foreground uppercase transition-colors hover:border-primary/50 sm:gap-2 sm:px-3"
          >
            <Sun
              className={`size-3.5 transition-colors ${isDark ? "text-muted-foreground" : "text-primary"}`}
              aria-hidden="true"
            />
            <Switch
              id="theme-mode-switch"
              checked={isDark}
              onCheckedChange={onToggleTheme}
              aria-label={isDark ? "Mode sombre activé, décocher pour le mode clair" : "Mode clair activé, cocher pour le mode sombre"}
            />
            <Moon
              className={`size-3.5 transition-colors ${isDark ? "text-primary" : "text-muted-foreground"}`}
              aria-hidden="true"
            />
            <span className="hidden sm:inline">{isDark ? "Sombre" : "Clair"}</span>
          </label>

          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onOpenCart}
            aria-label="Ouvrir le panier"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-3 py-2 text-xs font-bold tracking-[0.14em] text-primary-foreground uppercase transition-opacity hover:opacity-90 sm:gap-2.5 sm:px-4"
          >
            <ShoppingBag className="size-3.5" />
            <span className="hidden xs:inline sm:inline">Panier</span>
            <span className="flex min-w-5 items-center justify-center rounded-full bg-obsidian px-1.5 py-0.5 text-[11px] font-bold text-primary">
              {cartCount}
            </span>
          </motion.button>
        </div>
      </nav>
    </header>
  );
}