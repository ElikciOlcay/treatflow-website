import NotFoundView from "@/app/components/NotFoundView";

/** 404 innerhalb der Sprach-Route (z. B. /gibt-es-nicht oder unbekannter Artikel unter /en/blog). */
export default function MarketNotFound() {
  return <NotFoundView mode="segment" />;
}
