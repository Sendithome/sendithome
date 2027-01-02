// Amenity box & Global Membership pricing model
// First amenity box: US$150 — inclusive of Global Membership (12-month membership period).
// Each subsequent amenity box: US$150.
// Maximum of 4 amenity boxes per eligible traveller within a 12-month membership period.
// One amenity box per participating country, per visit, per eligible traveller.
// Premium Transit Protection of up to US$3,000 included with every eligible amenity box.
// Hotel Concierge & Amenity Service: US$25, billed separately to the guest's hotel account.
export const CHECKOUT_TOTAL = 150;
export const SUBSEQUENT_BOX_RATE = 150;
export const HOTEL_CONCIERGE_FEE = 25;
export const INSURANCE_COVERAGE = 3000;
export const MAX_BOXES_PER_MEMBERSHIP = 4;
export const BOXES_PER_COUNTRY_PER_VISIT = 1;
export const MEMBERSHIP_PERIOD_MONTHS = 12;
export const MEMBERSHIP_VALID_UNTIL = '12 months from activation';

// Legacy aliases (kept for any existing imports)
export const PLATFORM_FEE_TOTAL = CHECKOUT_TOTAL;
export const PLATFORM_FEE_ONLINE = CHECKOUT_TOTAL;
export const PLATFORM_FEE_HOTEL = HOTEL_CONCIERGE_FEE;

export function getShippingPrice() {
  return CHECKOUT_TOTAL;
}

export function getPricingTierLabel() {
  return 'All Countries';
}