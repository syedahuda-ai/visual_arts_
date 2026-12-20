import type { Product } from "@/lib/data";

export function formatPrice(product: Pick<Product, "price" | "currency">): string {
  if (product.price === null) return "Enquire";
  const value = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(product.price);
  const symbol = product.currency === "INR" ? "₹" : product.currency === "EUR" ? "€" : "$";
  return `${symbol}${value}`;
}

export function divideLabel(kind: string): string {
  switch (kind) {
    case "Original Artwork":
      return "Unique work";
    case "Limited Edition":
      return "Numbered edition";
    case "Wearable Art":
      return "Wearable edition";
    case "Functional Design":
      return "Made to order";
    default:
      return kind;
  }
}
