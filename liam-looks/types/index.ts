export type Product = {
  id: string;
  name: string;
  brand?: string;
  price?: number;
  currency?: string; // e.g. "EUR"
  retailer?: string;
  image: string; // URL
  imageCredit?: string;
  imageLicense?: string; // e.g., CC BY 4.0, Licensed via Shutterstock, etc.
  affiliateUrl: string; // raw outbound URL or already-affiliated
  tier: 'primary' | 'budget';
};

export type SourceRef = { title: string; url: string; attribution?: string; license?: string };

export type Look = {
  slug: string;
  title: string;
  era: string;
  persona: 'liam' | 'noel' | 'hybrid';
  coverImage: string; // Prefer licensed photo of the actual item or a neutral representative image
  description: string;
  items: Product[];
  sources?: SourceRef[]; // optional references showing the item/era context
};
