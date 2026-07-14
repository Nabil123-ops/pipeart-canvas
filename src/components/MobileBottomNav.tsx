import { Link, useRouterState } from "@tanstack/react-router";
import { Home, ShoppingBag, ShoppingCart, Phone } from "lucide-react";
import { useCart } from "@/lib/cart";

const items = [
  { to: "/", label: "Home", icon: Home, match: (p: string) => p === "/" },
  { to: "/shop", label: "Shop", icon: ShoppingBag, match: (p: string) => p.startsWith("/shop") || p.startsWith("/product") || p.startsWith("/category") },
  { to: "/cart", label: "Bag", icon: ShoppingCart, match: (p: string) => p.startsWith("/cart") || p.startsWith("/checkout") },
  { to: "/contact", label: "Contact", icon: Phone, match: (p: string) => p.startsWith("/contact") },
] as const;

export function MobileBottomNav() {
  const { count } = useCart();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const activeIndex = items.findIndex((i) => i.match(pathname));

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-40 md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      {/* Ambient gold halo */}
      <div
        className="pointer-events-none absolute -top-6 left-1/2 h-12 w-3/4 -translate-x-1/2 rounded-full opacity-60 blur-2xl"
        style={{ background: "radial-gradient(closest-side, oklch(0.82 0.13 85 / 0.35), transparent 70%)" }}
      />
      {/* Dock */}
      <div className="mx-3 mb-2 overflow-hidden rounded-2xl border border-gold/25 bg-black/85 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.9)] backdrop-blur-2xl">
        <div className="gold-line h-px" />
        <ul className="relative grid grid-cols-4">
          {/* Animated active indicator */}
          {activeIndex >= 0 && (
            <span
              aria-hidden
              className="pointer-events-none absolute top-1 h-[calc(100%-8px)] rounded-xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                width: `calc(25% - 8px)`,
                left: `calc(${activeIndex * 25}% + 4px)`,
                background: "linear-gradient(180deg, oklch(0.82 0.13 85 / 0.18), oklch(0.82 0.13 85 / 0.05))",
                boxShadow: "inset 0 0 0 1px oklch(0.82 0.13 85 / 0.35)",
              }}
            />
          )}
          {items.map(({ to, label, icon: Icon, match }) => {
            const active = match(pathname);
            const isCart = to === "/cart";
            return (
              <li key={to} className="flex">
                <Link
                  to={to}
                  className={`group relative z-10 flex flex-1 flex-col items-center justify-center gap-1 py-2.5 text-[10px] uppercase tracking-[0.28em] transition-all duration-300 active:scale-95 ${
                    active ? "text-gold" : "text-muted-foreground"
                  }`}
                >
                  <span className="relative flex h-6 w-6 items-center justify-center">
                    <Icon
                      size={active ? 22 : 20}
                      strokeWidth={active ? 1.75 : 1.4}
                      className="transition-all duration-300"
                    />
                    {isCart && count > 0 && (
                      <span className="absolute -right-2.5 -top-2 flex h-4 min-w-4 animate-scale-in items-center justify-center rounded-full bg-gold px-1 text-[9px] font-semibold text-background shadow-[0_0_10px_oklch(0.82_0.13_85/0.6)]">
                        {count}
                      </span>
                    )}
                  </span>
                  <span className={`transition-opacity duration-300 ${active ? "opacity-100" : "opacity-70"}`}>{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
