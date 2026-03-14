export type Product = {
  id: string;
  slug: string;
  title: string;
  description?: string;
  priceMinor: number;
  categorySlug: string;
  inStock: boolean;
};
