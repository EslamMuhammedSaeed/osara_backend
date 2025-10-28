import { cities } from "./consts";

/**
 * Get shipping fee for a specific city
 * @param cityName - City name in Arabic or English
 * @returns Shipping fee or default fee if city not found
 */
export function getShippingFee(cityName: string): number {
  const DEFAULT_SHIPPING_FEE = 60; // Default fee if city not found

  // Normalize city name for comparison
  const normalizedCityName = cityName.trim().toLowerCase();

  // Find city by Arabic or English name
  const city = cities.find(
    (c) =>
      c.city_name_ar.toLowerCase() === normalizedCityName ||
      c.city_name_en.toLowerCase() === normalizedCityName
  );

  return city?.shippingFees ?? DEFAULT_SHIPPING_FEE;
}

/**
 * Get all cities with shipping fees
 */
export function getAllCitiesWithShippingFees() {
  return cities.map((city) => ({
    id: city.id,
    governorate_id: city.governorate_id,
    nameAr: city.city_name_ar,
    nameEn: city.city_name_en,
    shippingFee: city.shippingFees,
  }));
}
