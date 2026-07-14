import { Link, useRouterState } from "@tanstack/react-router";
import { Home, ShoppingBag, ShoppingCart, Phone } from "lucide-react";
import { useCart } from "@/lib/cart";

const items = [
  { to: "/", label: "Home", icon: Home, match: (p: string) => p === "/" },
  { to: "/shop", label: "Shop", icon: ShoppingBag, match: (p: string) => p.startsWith("/shop") || p.startsWith("/product") || p.startsWith("/category") },
  { to: "/cart", label: "Cart", icon: ShoppingCart, match: (p: string) => p.startsWith("/cart") || p.startsWith("/checkout") },
  { to: "/contact", label: "Contact", icon: Phone, match: (p: string) => p.startsWith("/contact") },
] as const;

export function MobileBottomNav() {
  const { count } = useCart();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border/80 bg-background/95 backdrop-blur-xl md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="gold-line h-px" />
      <ul className="mx-auto grid max-w-md grid-cols-4">
        {items.map(({ to, label, icon: Icon, match }) => {
          const active = match(pathname);
          const isCart = to === "/cart";
          return (
            <li key={to} className="flex">
              <Link
                to={to}
                className={`relative flex flex-1 flex-col items-center justify-center gap-1 py-2.5 text-[10px] uppercase tracking-[0.28em] transition-colors ${
                  active ? "text-gold" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span className="relative">
                  <Icon size={20} strokeWidth={1.5} />
                  {isCart && count > 0 && (
                    <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center bg-gold px-1 text-[9px] font-semibold text-background">
                      {count}
                    </span>
                  )}
                </span>
                <span>{label}</span>
                {active && <span className="absolute inset-x-6 top-0 h-px bg-gold" />}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
