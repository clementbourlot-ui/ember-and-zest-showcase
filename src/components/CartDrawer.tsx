import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import {
  calculateCartSummary,
  formatEuro,
  FREE_SHIPPING_THRESHOLD_CENTS,
  type CartItem,
} from "@/data/sauces";

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  orderConfirmed: boolean;
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onCheckoutDemo: () => void;
}

export function CartDrawer({
  open,
  items,
  orderConfirmed,
  onClose,
  onUpdateQty,
  onRemove,
  onCheckoutDemo,
}: CartDrawerProps) {
  const summary = calculateCartSummary(items);
  const progressPct = Math.min(
    100,
    Math.round((summary.subtotalCents / FREE_SHIPPING_THRESHOLD_CENTS) * 100),
  );

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-obsidian/80 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            aria-label="Votre panier"
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-border bg-card shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="size-4 text-primary" />
                <h2 className="font-[var(--font-display)] text-lg font-extrabold tracking-wide uppercase">
                  Panier ({summary.itemCount})
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer le panier"
                className="cursor-pointer rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Free shipping progress bar */}
            <div className="border-b border-border bg-obsidian/50 px-6 py-3.5">
              <p className="mb-2 text-xs text-muted-foreground">
                {summary.hasFreeShipping ? (
                  <span className="font-semibold text-primary">
                    Livraison offerte débloquée sur cette commande.
                  </span>
                ) : (
                  <>
                    Plus que{" "}
                    <strong className="text-foreground">
                      {formatEuro(summary.remainingForFreeShippingCents)}
                    </strong>{" "}
                    pour la livraison offerte.
                  </>
                )}
              </p>
              <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
                <div
                  className="bg-ember-gradient h-full rounded-full transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Items list */}
            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-6">
              {orderConfirmed ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <CheckCircle2 className="mb-4 size-12 text-primary" />
                  <h3 className="font-[var(--font-display)] text-xl font-extrabold text-foreground">
                    Commande simulée enregistrée
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                    Ce panier fonctionne en mode démonstration locale. Activez un paiement en ligne
                    pour encaisser de vraies commandes.
                  </p>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <p className="text-sm text-muted-foreground">Votre panier est vide.</p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-4 cursor-pointer rounded-full border border-border px-5 py-2 text-xs font-semibold tracking-[0.14em] uppercase hover:border-primary hover:text-primary"
                  >
                    Explorer la collection
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-4 rounded-xl border border-border bg-obsidian/70 p-4"
                  >
                    <div className="min-w-0">
                      <h3 className="font-[var(--font-display)] text-sm font-extrabold text-foreground">
                        {item.name}
                      </h3>
                      <p className="mt-0.5 text-xs text-muted-foreground">{item.subtitle}</p>
                      <p className="mt-2 text-sm font-bold text-primary">
                        {formatEuro(item.priceCents * item.quantity)}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        aria-label={`Retirer ${item.name}`}
                        className="cursor-pointer text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                      <div className="flex items-center gap-2 rounded-full border border-border bg-secondary px-2 py-1">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label="Diminuer la quantité"
                          className="cursor-pointer p-0.5 text-foreground hover:text-primary"
                        >
                          <Minus className="size-3" />
                        </button>
                        <span className="min-w-4 text-center text-xs font-bold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label="Augmenter la quantité"
                          className="cursor-pointer p-0.5 text-foreground hover:text-primary"
                        >
                          <Plus className="size-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && !orderConfirmed && (
              <div className="border-t border-border bg-obsidian/80 px-6 py-5">
                <div className="mb-4 flex items-baseline justify-between">
                  <span className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                    Sous-total
                  </span>
                  <span className="text-poster text-3xl text-foreground">
                    {formatEuro(summary.subtotalCents)}
                  </span>
                </div>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={onCheckoutDemo}
                  className="bg-ember-gradient w-full cursor-pointer rounded-full py-3.5 text-xs font-bold tracking-[0.18em] text-primary-foreground uppercase"
                >
                  Valider la commande (démo)
                </motion.button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}