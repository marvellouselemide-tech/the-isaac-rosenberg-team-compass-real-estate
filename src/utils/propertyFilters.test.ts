import test from 'node:test';
import assert from 'node:assert/strict';
import { DEMONSTRATION_PROPERTIES } from '../data/properties';
import {
  DEFAULT_PROPERTY_FILTERS,
  filterDemonstrationProperties,
} from './propertyFilters';

test('filterDemonstrationProperties returns all demonstration items with default filters', () => {
  const result = filterDemonstrationProperties(
    DEMONSTRATION_PROPERTIES,
    DEFAULT_PROPERTY_FILTERS
  );
  assert.equal(result.length, DEMONSTRATION_PROPERTIES.length);
});

test('filterDemonstrationProperties filters by location search and region', () => {
  const tribeca = filterDemonstrationProperties(DEMONSTRATION_PROPERTIES, {
    ...DEFAULT_PROPERTY_FILTERS,
    searchQuery: 'tribeca',
  });
  assert.equal(tribeca.length, 1);
  assert.equal(tribeca[0].id, 'demo-tribeca-03');

  const manhattan = filterDemonstrationProperties(DEMONSTRATION_PROPERTIES, {
    ...DEFAULT_PROPERTY_FILTERS,
    region: 'Manhattan',
  });
  assert.equal(manhattan.length, 3);
});

test('filterDemonstrationProperties filters by bedrooms, bathrooms, and price band', () => {
  const fivePlusBeds = filterDemonstrationProperties(DEMONSTRATION_PROPERTIES, {
    ...DEFAULT_PROPERTY_FILTERS,
    minBedrooms: 5,
    minBathrooms: 6,
  });
  assert.equal(fivePlusBeds.length, 2);

  const overTen = filterDemonstrationProperties(DEMONSTRATION_PROPERTIES, {
    ...DEFAULT_PROPERTY_FILTERS,
    priceBand: 'over-10m',
  });
  assert.equal(overTen.length, 2);
});
