import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useProduct } from "@/lib/queries";
import { ProductImage } from "@/components/ProductImage";
import { CinematicViewer } from "@/components/CinematicViewer";
import { useCart } from "@/lib/cart";
import { toast } from "sonner";
import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export const Route = createFileRoute("/product/$slug")({
  head: ({ params }) => {
    const name = params.slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    const url = `https://pipeart.shop/product/${params.slug}`;
    return {
      meta: [
        { title: `${name} — Handcrafted Pipe Art Lebanon | Pipeart.shop` },
        { name: "description", content: `${name} — luxury handcrafted pipe-art lighting from Pipeart Lebanon. Made in Beirut, shipped worldwide. Cash on delivery available.` },
        { property: "og:title", content: `${name} — Pipeart Lebanon` },
        { property: "og:description", content: `${name} — handcrafted in Lebanon by Pipeart.` },
        { property: "og:url", content: url },
        { property: "og:type", content: "product" },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useParams();
  const { data: p, isLoading } = useProduct(slug);
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const nav = useNavigate();

  const gallery = useMemo<string[]>(() => {
    if (!p) return [];
    const extra = ((p as unknown as { images?: string[] }).images ?? []).filter(Boolean);
    const all = [p.image_url, ...extra].filter((x): x is string => !!x);
    return Array.from(new Set(all));
  }, [p]);

  useEffect(() => { setActive(0); }, [slug]);

  if (isLoading) return <div className="p-20 text-center text-muted-foreground">Loading...</div>;
  if (!p) return <div className="p-20 text-center">Not found. <Link to="/shop" className="text-gold">Back to shop</Link></div>;

  const next = () => setActive((i) => (i + 1) % Math.max(gallery.length, 1));
  const prev = () => setActive((i) => (i - 1 + gallery.length) % Math.max(gallery.length, 1));
  const cover = gallery[active] ?? p.image_url;

  return (
    <>
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        {/* GALLERY */}
        <div className="animate-fade-up">
          <div className="group relative aspect-[4/5] overflow-hidden bg-secondary frame-luxe">
            <button
              type="button"
              onClick={() => setLightbox(true)}
              className="block h-full w-full cursor-zoom-in"
              aria-label="Open full-size image"
            >
              <ProductImage
                key={cover}
                src={cover}
                alt={p.name}
                priority
                className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105 animate-fade-in"
              />
            </button>
            {gallery.length > 1 && (
              <>
                <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 border border-gold/40 bg-background/60 p-2 text-gold opacity-0 backdrop-blur transition group-hover:opacity-100 hover:bg-gold hover:text-background">
                  <ChevronLeft size={18} />
                </button>
                <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 border border-gold/40 bg-background/60 p-2 text-gold opacity-0 backdrop-blur transition group-hover:opacity-100 hover:bg-gold hover:text-background">
                  <ChevronRight size={18} />
                </button>
                <div className="absolute bottom-3 right-3 border border-gold/40 bg-background/70 px-2 py-1 text-[10px] uppercase tracking-[0.3em] text-gold backdrop-blur">
                  {active + 1} / {gallery.length}
                </div>
              </>
            )}
          </div>

          {gallery.length > 1 && (
            <div className="mt-4 grid grid-cols-5 gap-3 sm:grid-cols-6">
              {gallery.map((src, i) => (
                <button
                  key={src}
                  onClick={() => setActive(i)}
                  className={`aspect-square overflow-hidden bg-secondary transition ${i === active ? "ring-2 ring-gold shadow-[0_0_20px_-6px_hsl(var(--gold)/0.6)]" : "opacity-70 hover:opacity-100"}`}
                  aria-label={`View photo ${i + 1}`}
                >
                  <ProductImage src={src} alt={`${p.name} — photo ${i + 1}`} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* DETAILS */}
        <div className="flex flex-col justify-center animate-fade-up" style={{ animationDelay: "120ms" }}>
          {p.categories && (
            <Link to="/category/$slug" params={{ slug: p.categories.slug }} className="text-[11px] uppercase tracking-[0.4em] text-gold story-link">
              {p.categories.name}
            </Link>
          )}
          <h1 className="mt-4 font-display text-5xl leading-tight">{p.name}</h1>
          <div className="mt-3 h-px w-16 bg-gold/60" />
          <p className="mt-5 font-display text-3xl text-gold">${Number(p.price).toFixed(2)}</p>
          {p.description && <p className="mt-8 text-sm leading-relaxed text-muted-foreground">{p.description}</p>}

          <div className="mt-10 flex items-center gap-4">
            <div className="flex items-center border border-border">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-3 text-lg hover:text-gold">−</button>
              <span className="w-10 text-center">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="px-4 py-3 text-lg hover:text-gold">+</button>
            </div>
            <button
              onClick={() => {
                add({ id: p.id, slug: p.slug, name: p.name, price: Number(p.price), image_url: p.image_url }, qty);
                toast.success(`Added ${p.name} to your bag`);
              }}
              disabled={!p.in_stock}
              className="flex-1 border border-gold bg-gold px-8 py-4 text-[11px] uppercase tracking-[0.35em] text-black transition hover:bg-transparent hover:text-gold disabled:opacity-50"
            >
              {p.in_stock ? "Add to Bag" : "Sold Out"}
            </button>
          </div>
          <button
            onClick={() => { add({ id: p.id, slug: p.slug, name: p.name, price: Number(p.price), image_url: p.image_url }, qty); nav({ to: "/checkout" }); }}
            className="mt-3 border border-border px-8 py-4 text-[11px] uppercase tracking-[0.35em] hover:border-gold hover:text-gold"
          >
            Buy Now — Cash on Delivery
          </button>

          <ul className="mt-10 grid gap-2 text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            <li>· Handcrafted in Beirut, Lebanon</li>
            <li>· Cash on delivery available</li>
            <li>· Ships worldwide on request</li>
          </ul>
        </div>
      </div>

      {/* CINEMATIC VIEWER */}
      {lightbox && gallery.length > 0 && (
        <CinematicViewer
          images={gallery}
          index={active}
          onIndexChange={setActive}
          title={p.name}
          onClose={() => setLightbox(false)}
        />
      )}
    </>
  );
}
