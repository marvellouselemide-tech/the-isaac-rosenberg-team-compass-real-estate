import type { DemonstrationProperty } from '../data/properties';

export type PriceBand = 'all' | 'under-8m' | '8m-10m' | 'over-10m';

export interface PropertyFilterCriteria {
  searchQuery: string;
  region: 'all' | DemonstrationProperty['boroughOrRegion'];
  minBedrooms: number;
  minBathrooms: number;
  priceBand: PriceBand;
}

export const DEFAULT_PROPERTY_FILTERS: PropertyFilterCriteria = {
  searchQuery: '',
  region: 'all',
  minBedrooms: 0,
  minBathrooms: 0,
  priceBand: 'all',
};

export function matchesPriceBand(priceValue: number, band: PriceBand): boolean {
  switch (band) {
    case 'under-8m':
      return priceValue < 8_000_000;
    case '8m-10m':
      return priceValue >= 8_000_000 && priceValue <= 10_000_000;
    case 'over-10m':
      return priceValue > 10_000_000;
    case 'all':
    default:
      return true;
  }
}

export function filterDemonstrationProperties(
  properties: DemonstrationProperty[],
  criteria: PropertyFilterCriteria
): DemonstrationProperty[] {
  const query = criteria.searchQuery.trim().toLowerCase();

  return properties.filter((property) => {
    if (criteria.region !== 'all' && property.boroughOrRegion !== criteria.region) {
      return false;
    }

    if (property.bedrooms < criteria.minBedrooms) {
      return false;
    }

    if (property.bathrooms < criteria.minBathrooms) {
      return false;
    }

    if (!matchesPriceBand(property.priceValue, criteria.priceBand)) {
      return false;
    }

    if (query.length > 0) {
      const searchable = [
        property.title,
        property.location,
        property.boroughOrRegion,
        property.propertyType,
        property.summary,
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(query)) {
        return false;
      }
    }

    return true;
  });
}
