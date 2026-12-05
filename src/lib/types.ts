export const PRODUCT_STATUSES = [
  "AVAILABLE",
  "COMING_SOON",
  "ARCHIVED",
] as const;
export type ProductStatus = (typeof PRODUCT_STATUSES)[number];

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  status: ProductStatus;
  url: string | null;
  imageUrl: string | null;
  sortOrder: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export const PROMOTION_PLACEMENTS = ["BANNER", "POPUP"] as const;
export type PromotionPlacement = (typeof PROMOTION_PLACEMENTS)[number];

export interface Promotion {
  id: string;
  placement: PromotionPlacement;
  title: string;
  body: string;
  ctaLabel: string | null;
  ctaUrl: string | null;
  imageUrl: string | null;
  isActive: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface PageContent {
  pageKey: string;
  title: string;
  metaDescription: string;
  heading: string;
  intro: string;
  updatedAt: string;
}
