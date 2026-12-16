import propertiesRaw from '@/data/properties.json';
import type { Property, PropertyFilterState } from '@/types/property';

export function getAllProperties(): Property[] {
  return propertiesRaw as Property[];
}

export function getFeaturedProperties(): Property[] {
  return getAllProperties().filter((item) => item.featured);
}

export function getPropertyBySlug(slug: string): Property | undefined {
  return getAllProperties().find((item) => item.slug === slug);
}

export function getRelatedProperties(current: Property, limit = 3): Property[] {
  const others = getAllProperties().filter((item) => item.slug !== current.slug);
  const scored = others.sort((a, b) => {
    const scoreA =
      (a.category === current.category ? 2 : 0) +
      (a.propertyType === current.propertyType ? 1 : 0);
    const scoreB =
      (b.category === current.category ? 2 : 0) +
      (b.propertyType === current.propertyType ? 1 : 0);
    return scoreB - scoreA;
  });
  return scored.slice(0, limit);
}

export function getUniquePropertyFilters(properties: Property[]) {
  const categories = Array.from(new Set(properties.map((p) => p.category)));
  const locations = Array.from(new Set(properties.map((p) => p.location)));
  const propertyTypes = Array.from(new Set(properties.map((p) => p.propertyType)));
  const bedroomOptions = Array.from(new Set(properties.map((p) => p.bedrooms))).sort(
    (a, b) => a - b
  );
  return { categories, locations, propertyTypes, bedroomOptions };
}

export function filterProperties(
  properties: Property[],
  filters: PropertyFilterState
): Property[] {
  return properties.filter((property) => {
    if (filters.category && property.category !== filters.category) {
      return false;
    }
    if (filters.location && property.location !== filters.location) {
      return false;
    }
    if (filters.propertyType && property.propertyType !== filters.propertyType) {
      return false;
    }
    if (filters.minPrice) {
      const minVal = Number(filters.minPrice) * 10000000; // Crores to INR
      if (!Number.isNaN(minVal) && property.price < minVal) {
        return false;
      }
    }
    if (filters.maxPrice) {
      const maxVal = Number(filters.maxPrice) * 10000000; // Crores to INR
      if (!Number.isNaN(maxVal) && property.price > maxVal) {
        return false;
      }
    }
    if (filters.bedrooms) {
      const minBeds = Number(filters.bedrooms);
      if (!Number.isNaN(minBeds) && property.bedrooms < minBeds) {
        return false;
      }
    }
    return true;
  });
}
