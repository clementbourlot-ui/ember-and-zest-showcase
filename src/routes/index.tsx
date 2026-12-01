import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CartDrawer } from "@/components/CartDrawer";
import { FlavorSection } from "@/components/FlavorSection";
import { IngredientsSection } from "@/components/IngredientsSection";
import { Navbar } from "@/components/Navbar";
import { ProductShowcase } from "@/components/ProductShowcase";
import { ScrollStorySections } from "@/components/ScrollStorySections";
import {
  SAUCES,
  TRILOGY_BUNDLE_PRICE_CENTS,
  type CartItem,
  type SauceId,
  type SauceProduct,
} from "@/data/sauces";
import { SauceStage } from "@/scene/SauceStage";

const CART_STORAGE_KEY = "braise-cart-v1";
const THEME_STORAGE_KEY = "braise-theme-v1";
type ThemeMode = "dark" | "light";

export const Route = createFileRoute("/")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "BRAISE — Condiments Gastronomiques Relevés | Expérience 3D" },
      {
        name: "description",
        content:
          "Découvrez BRAISE en 3D interactive : condiments gastronomiques relevés, huiles infusées à 180°C, piments fumés au chêne et épices torréfiées.",
      },
      { property: "og:title", content: "BRAISE — Condiments Gastronomiques Relevés" },
      {
        property: "og:description",
        content:
          "Condiments gastronomiques relevés en bocal 3D interactif : habanero fumé, ail noir confit et poivre du Sichuan.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BraiseHomepage,
});

function BraiseHomepage() {
  const [activeSauceId, setActiveSauceId] = useState<SauceId>("originale");
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [storageReady, setStorageReady] = useState(false);

  const scrollProgressRef = useRef(0);
  const stageZoneRef = useRef<HTMLDivElement>(null);

  const activeSauce = useMemo<SauceProduct>(() => {
    return SAUCES.find((s) => s.id === activeSauceId) ?? SAUCES[0]!;
  }, [activeSauceId]);

  // Restore cart & theme preference from localStorage after mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[];
        if (Array.isArray(parsed)) setCartItems(parsed);
      }
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme === "light" || savedTheme === "dark") {
        setTheme(savedTheme);
      }
    } catch {
      // ignore corrupted storage
    }
    setStorageReady(true);
  }, []);

  // Apply theme class on root <html> and persist preference
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
    if (!storageReady) return;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore quota errors
    }
  }, [theme, storageReady]);

  useEffect(() => {
    if (!storageReady) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore quota errors
    }
  }, [cartItems, storageReady]);

  // Wire GSAP ScrollTrigger choreography for the 3D jar + editorial story reveals
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const zone = stageZoneRef.current;
    if (!zone) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: zone,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.6,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });

      gsap.utils.toArray<HTMLElement>(".story-card").forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 48 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 82%",
              end: "top 45%",
              scrub: 0.5,
            },
          },
        );
      });
    }, zone);

    return () => ctx.revert();
  }, []);

  const handleAddItem = useCallback((item: Omit<CartItem, "quantity">) => {
    setOrderConfirmed(false);
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setCartOpen(true);
  }, []);

  const handleAddSauce = useCallback(
    (sauce: SauceProduct) => {
      handleAddItem({
        id: sauce.id,
        name: sauce.name,
        subtitle: `${sauce.code} · ${sauce.weightGrams}g`,
        priceCents: sauce.priceCents,
      });
    },
    [handleAddItem],
  );

  const handleAddTrilogy = useCallback(() => {
    handleAddItem({
      id: "trilogie",
      name: "COFFRET TRILOGIE BRAISE",
      subtitle: "3 × 210g + Cuillère acier brossé",
      priceCents: TRILOGY_BUNDLE_PRICE_CENTS,
    });
  }, [handleAddItem]);

  const handleUpdateQty = useCallback((id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const handleRemove = useCallback((id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handlePreview3D = useCallback((id: SauceId) => {
    setActiveSauceId(id);
    const target = document.getElementById("saveurs");
    target?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const handleCheckoutDemo = useCallback(() => {
    setCartItems([]);
    setOrderConfirmed(true);
  }, []);

  const handleToggleTheme = useCallback((isDark: boolean) => {
    setTheme(isDark ? "dark" : "light");
  }, []);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  );

  return (
    <div className="bg-volcanic-texture relative min-h-screen text-foreground transition-colors duration-300">
      {/* Subtle tactile grain overlay across the full experience */}
      <div className="grain-overlay pointer-events-none fixed inset-0 z-30" aria-hidden="true" />

      <Navbar
        cartCount={cartCount}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenCart={() => setCartOpen(true)}
      />

      {/* Fixed 3D photorealistic sauce jar stage reacting continuously to scroll & active flavor */}
      <SauceStage
        sauce={activeSauce}
        theme={theme}
        scrollProgressRef={scrollProgressRef}
        onSelectSauceId={setActiveSauceId}
      />

      <main>
        {/* Scroll-choreographed 3D showcase zone: Hero + Storytelling + Interactive Flavors */}
        <div ref={stageZoneRef} className="relative">
          <ScrollStorySections activeSauce={activeSauce} onSelectSauce={setActiveSauceId} />
          <FlavorSection
            activeSauce={activeSauce}
            onSelectSauce={setActiveSauceId}
            onAddToCart={handleAddSauce}
          />
        </div>

        {/* Full-bleed textured editorial bands sitting cleanly above the fixed 3D stage */}
        <IngredientsSection />
        <ProductShowcase
          activeSauceId={activeSauceId}
          onPreview3D={handlePreview3D}
          onAddSauce={handleAddSauce}
          onAddTrilogy={handleAddTrilogy}
        />
      </main>

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        orderConfirmed={orderConfirmed}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onCheckoutDemo={handleCheckoutDemo}
      />
    </div>
  );
}
