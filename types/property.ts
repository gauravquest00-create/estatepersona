export interface PropertyImage {
  src: string;
  alt: string;
}

export interface PropertySpec {
  label: string;
  value: string;
}

export interface Property {
  id: string;
  slug: string;
  title: string;
  category: string;
  status: string;
  location: string;
  price: number;
  priceLabel: string;
  area: string;
  areaSqFt: number;
  bedrooms: number;
  bathrooms: number;
  propertyType: string;
  featured: boolean;
  demoLabel: string;
  aspectRatio: 'landscape' | 'portrait';
  images: PropertyImage[];
  shortDescription: string;
  description: string[];
  amenities: string[];
  specifications: PropertySpec[];
  locationHighlights: string[];
  seoTitle: string;
  seoDescription: string;
}

export interface SoldProperty {
  id: string;
  title: string;
  location: string;
  propertyType: string;
  category: string;
  transactionLabel: string;
  image: string;
  completionDate: string;
  area: string;
  description: string;
  demoLabel: string;
}

export interface PropertyFilterState {
  category: string;
  location: string;
  propertyType: string;
  minPrice: string;
  maxPrice: string;
  bedrooms: string;
}
