export type CategoryId =
  | 'all'
  | 'gaming'
  | 'organization'
  | 'decor'
  | 'gifts'
  | 'toys';

export type SortOrder = 'default' | 'price-asc' | 'price-desc';

export interface ProductColor {
  id: string;
  name: string;
  hex: string;
  shadeHex: string;
}

export type StudioIllustrationId =
  | 'ps5-slim-stand'
  | 'headphone-stand'
  | 'marker-stand'
  | 'phone-dock'
  | 'cosmetics-organizer'
  | 'cable-holder'
  | 'decor-figurine'
  | 'name-plaque'
  | 'articulated-dragon'
  | 'scandi-fox';

export interface Product {
  id: string;
  name: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  price: number;
  shortDescription: string;
  fullDescription: string;
  dimensions: string;
  material: string;
  printTime: string;
  image?: string;
  illustrationId?: StudioIllustrationId;
  colors: ProductColor[];
  tag?: string;
}

export interface CartItem {
  productId: string;
  colorId: string;
  colorName: string;
  colorHex: string;
  quantity: number;
}

export interface DemoReview {
  id: string;
  authorName: string;
  city: string;
  productName: string;
  productId: string;
  image: string;
  text: string;
  dateLabel: string;
}
