import { City, FilterOptions, SortField, SortOrder, COUNTRY_REGION_MAP } from '@/types/city';

const NUMBEO_API_KEY = process.env.NUMBEO_API_KEY;
const API_BASE_URL = 'https://www.numbeo.com/api';

const mockCities: City[] = [
  { id: 1, name: 'Zurich', country: 'Switzerland', quality_of_life_index: 238.7, purchasing_power_index: 166.5, safety_index: 82.8, health_care_index: 100.0, cost_of_living_index: 125.5, property_price_to_income_ratio: 8.3, traffic_commute_time_index: 25.4, pollution_index: 22.3, climate_index: 81.5 },
  { id: 2, name: 'The Hague', country: 'Netherlands', quality_of_life_index: 230.1, purchasing_power_index: 114.3, safety_index: 77.6, health_care_index: 95.8, cost_of_living_index: 83.9, property_price_to_income_ratio: 9.2, traffic_commute_time_index: 29.6, pollution_index: 23.8, climate_index: 90.0 },
  { id: 3, name: 'Copenhagen', country: 'Denmark', quality_of_life_index: 228.4, purchasing_power_index: 132.9, safety_index: 83.4, health_care_index: 95.7, cost_of_living_index: 98.2, property_price_to_income_ratio: 9.5, traffic_commute_time_index: 28.8, pollution_index: 21.6, climate_index: 82.2 },
  { id: 4, name: 'Geneva', country: 'Switzerland', quality_of_life_index: 224.7, purchasing_power_index: 162.7, safety_index: 82.0, health_care_index: 100.0, cost_of_living_index: 120.9, property_price_to_income_ratio: 9.1, traffic_commute_time_index: 24.1, pollution_index: 22.8, climate_index: 82.5 },
  { id: 5, name: 'Rotterdam', country: 'Netherlands', quality_of_life_index: 221.5, purchasing_power_index: 115.9, safety_index: 73.2, health_care_index: 91.3, cost_of_living_index: 82.6, property_price_to_income_ratio: 8.6, traffic_commute_time_index: 26.3, pollution_index: 27.1, climate_index: 89.5 },
  { id: 6, name: 'Reykjavik', country: 'Iceland', quality_of_life_index: 219.5, purchasing_power_index: 104.8, safety_index: 78.5, health_care_index: 95.3, cost_of_living_index: 102.5, property_price_to_income_ratio: 7.2, traffic_commute_time_index: 20.4, pollution_index: 15.2, climate_index: 71.0 },
  { id: 7, name: 'Munich', country: 'Germany', quality_of_life_index: 218.2, purchasing_power_index: 128.3, safety_index: 82.9, health_care_index: 95.5, cost_of_living_index: 88.4, property_price_to_income_ratio: 13.2, traffic_commute_time_index: 30.8, pollution_index: 28.4, climate_index: 77.0 },
  { id: 8, name: 'Vienna', country: 'Austria', quality_of_life_index: 216.4, purchasing_power_index: 107.7, safety_index: 83.7, health_care_index: 95.4, cost_of_living_index: 83.2, property_price_to_income_ratio: 11.8, traffic_commute_time_index: 26.5, pollution_index: 26.9, climate_index: 78.5 },
  { id: 9, name: 'Auckland', country: 'New Zealand', quality_of_life_index: 215.7, purchasing_power_index: 118.2, safety_index: 67.7, health_care_index: 93.4, cost_of_living_index: 87.6, property_price_to_income_ratio: 10.3, traffic_commute_time_index: 32.4, pollution_index: 21.8, climate_index: 95.5 },
  { id: 10, name: 'Ottawa', country: 'Canada', quality_of_life_index: 215.3, purchasing_power_index: 124.7, safety_index: 75.5, health_care_index: 92.8, cost_of_living_index: 74.5, property_price_to_income_ratio: 7.8, traffic_commute_time_index: 27.6, pollution_index: 21.5, climate_index: 60.5 },
  { id: 11, name: 'Edinburgh', country: 'United Kingdom', quality_of_life_index: 214.8, purchasing_power_index: 117.4, safety_index: 74.2, health_care_index: 93.6, cost_of_living_index: 92.7, property_price_to_income_ratio: 11.2, traffic_commute_time_index: 26.4, pollution_index: 28.7, climate_index: 75.0 },
  { id: 12, name: 'Melbourne', country: 'Australia', quality_of_life_index: 213.6, purchasing_power_index: 121.8, safety_index: 67.3, health_care_index: 91.2, cost_of_living_index: 86.9, property_price_to_income_ratio: 11.8, traffic_commute_time_index: 34.2, pollution_index: 23.5, climate_index: 94.0 },
  { id: 13, name: 'Sydney', country: 'Australia', quality_of_life_index: 212.7, purchasing_power_index: 125.3, safety_index: 65.8, health_care_index: 90.7, cost_of_living_index: 93.4, property_price_to_income_ratio: 13.5, traffic_commute_time_index: 36.8, pollution_index: 22.7, climate_index: 95.5 },
  { id: 14, name: 'Amsterdam', country: 'Netherlands', quality_of_life_index: 212.1, purchasing_power_index: 113.8, safety_index: 72.5, health_care_index: 90.8, cost_of_living_index: 91.8, property_price_to_income_ratio: 12.4, traffic_commute_time_index: 28.9, pollution_index: 27.3, climate_index: 88.0 },
  { id: 15, name: 'Stockholm', country: 'Sweden', quality_of_life_index: 210.4, purchasing_power_index: 118.6, safety_index: 74.7, health_care_index: 93.1, cost_of_living_index: 88.5, property_price_to_income_ratio: 11.6, traffic_commute_time_index: 29.7, pollution_index: 18.8, climate_index: 75.8 },
  { id: 16, name: 'San Francisco', country: 'United States', quality_of_life_index: 209.2, purchasing_power_index: 155.3, safety_index: 53.6, health_care_index: 92.7, cost_of_living_index: 107.4, property_price_to_income_ratio: 9.4, traffic_commute_time_index: 38.4, pollution_index: 34.2, climate_index: 95.5 },
  { id: 17, name: 'Boston', country: 'United States', quality_of_life_index: 208.5, purchasing_power_index: 143.2, safety_index: 64.8, health_care_index: 94.3, cost_of_living_index: 101.3, property_price_to_income_ratio: 10.2, traffic_commute_time_index: 33.6, pollution_index: 28.4, climate_index: 74.5 },
  { id: 18, name: 'Vancouver', country: 'Canada', quality_of_life_index: 207.4, purchasing_power_index: 116.9, safety_index: 68.4, health_care_index: 91.8, cost_of_living_index: 85.6, property_price_to_income_ratio: 11.8, traffic_commute_time_index: 31.2, pollution_index: 23.8, climate_index: 91.5 },
  { id: 19, name: 'Portland', country: 'United States', quality_of_life_index: 205.8, purchasing_power_index: 110.7, safety_index: 56.3, health_care_index: 88.5, cost_of_living_index: 87.2, property_price_to_income_ratio: 8.9, traffic_commute_time_index: 27.8, pollution_index: 31.5, climate_index: 90.0 },
  { id: 20, name: 'Minneapolis', country: 'United States', quality_of_life_index: 205.2, purchasing_power_index: 121.4, safety_index: 54.7, health_care_index: 91.2, cost_of_living_index: 80.4, property_price_to_income_ratio: 7.8, traffic_commute_time_index: 25.4, pollution_index: 26.8, climate_index: 58.5 },
  { id: 21, name: 'Oslo', country: 'Norway', quality_of_life_index: 204.8, purchasing_power_index: 121.3, safety_index: 78.6, health_care_index: 95.2, cost_of_living_index: 107.8, property_price_to_income_ratio: 10.4, traffic_commute_time_index: 27.5, pollution_index: 20.4, climate_index: 72.5 },
  { id: 22, name: 'Dublin', country: 'Ireland', quality_of_life_index: 204.3, purchasing_power_index: 115.8, safety_index: 60.8, health_care_index: 87.5, cost_of_living_index: 96.4, property_price_to_income_ratio: 10.8, traffic_commute_time_index: 32.4, pollution_index: 32.6, climate_index: 82.5 },
  { id: 23, name: 'Seattle', country: 'United States', quality_of_life_index: 203.7, purchasing_power_index: 134.8, safety_index: 55.4, health_care_index: 90.8, cost_of_living_index: 96.8, property_price_to_income_ratio: 10.1, traffic_commute_time_index: 33.2, pollution_index: 28.5, climate_index: 91.0 },
  { id: 24, name: 'Brussels', country: 'Belgium', quality_of_life_index: 203.2, purchasing_power_index: 115.7, safety_index: 63.4, health_care_index: 91.5, cost_of_living_index: 86.7, property_price_to_income_ratio: 9.8, traffic_commute_time_index: 29.8, pollution_index: 35.2, climate_index: 85.5 },
  { id: 25, name: 'Tokyo', country: 'Japan', quality_of_life_index: 202.8, purchasing_power_index: 109.4, safety_index: 89.4, health_care_index: 94.3, cost_of_living_index: 87.4, property_price_to_income_ratio: 15.2, traffic_commute_time_index: 42.8, pollution_index: 30.8, climate_index: 87.5 },
  { id: 26, name: 'Manchester', country: 'United Kingdom', quality_of_life_index: 201.4, purchasing_power_index: 112.3, safety_index: 56.8, health_care_index: 89.2, cost_of_living_index: 82.6, property_price_to_income_ratio: 9.4, traffic_commute_time_index: 27.4, pollution_index: 40.8, climate_index: 80.5 },
  { id: 27, name: 'Birmingham', country: 'United Kingdom', quality_of_life_index: 199.8, purchasing_power_index: 108.6, safety_index: 54.2, health_care_index: 87.8, cost_of_living_index: 79.4, property_price_to_income_ratio: 8.7, traffic_commute_time_index: 28.6, pollution_index: 42.4, climate_index: 79.5 },
  { id: 28, name: 'Berlin', country: 'Germany', quality_of_life_index: 199.5, purchasing_power_index: 117.4, safety_index: 62.4, health_care_index: 90.2, cost_of_living_index: 78.6, property_price_to_income_ratio: 10.5, traffic_commute_time_index: 29.4, pollution_index: 31.6, climate_index: 78.5 },
  { id: 29, name: 'Hamburg', country: 'Germany', quality_of_life_index: 198.7, purchasing_power_index: 114.5, safety_index: 64.8, health_care_index: 91.8, cost_of_living_index: 84.2, property_price_to_income_ratio: 11.2, traffic_commute_time_index: 28.8, pollution_index: 29.4, climate_index: 80.0 },
  { id: 30, name: 'Frankfurt', country: 'Germany', quality_of_life_index: 198.2, purchasing_power_index: 119.8, safety_index: 63.5, health_care_index: 90.5, cost_of_living_index: 86.8, property_price_to_income_ratio: 10.8, traffic_commute_time_index: 26.4, pollution_index: 32.8, climate_index: 76.5 },
  { id: 31, name: 'Toronto', country: 'Canada', quality_of_life_index: 197.8, purchasing_power_index: 119.4, safety_index: 62.8, health_care_index: 90.2, cost_of_living_index: 82.4, property_price_to_income_ratio: 11.5, traffic_commute_time_index: 33.8, pollution_index: 28.6, climate_index: 67.0 },
  { id: 32, name: 'Calgary', country: 'Canada', quality_of_life_index: 197.4, purchasing_power_index: 125.6, safety_index: 67.4, health_care_index: 92.4, cost_of_living_index: 76.8, property_price_to_income_ratio: 8.2, traffic_commute_time_index: 28.4, pollution_index: 22.4, climate_index: 55.5 },
  { id: 33, name: 'Lisbon', country: 'Portugal', quality_of_life_index: 196.8, purchasing_power_index: 88.4, safety_index: 74.2, health_care_index: 88.4, cost_of_living_index: 68.4, property_price_to_income_ratio: 9.6, traffic_commute_time_index: 25.8, pollution_index: 28.4, climate_index: 95.5 },
  { id: 34, name: 'Barcelona', country: 'Spain', quality_of_life_index: 195.4, purchasing_power_index: 102.6, safety_index: 64.8, health_care_index: 88.6, cost_of_living_index: 79.8, property_price_to_income_ratio: 10.2, traffic_commute_time_index: 28.6, pollution_index: 34.8, climate_index: 92.5 },
  { id: 35, name: 'Madrid', country: 'Spain', quality_of_life_index: 194.7, purchasing_power_index: 106.4, safety_index: 68.4, health_care_index: 89.4, cost_of_living_index: 76.4, property_price_to_income_ratio: 9.8, traffic_commute_time_index: 27.4, pollution_index: 32.4, climate_index: 90.5 },
  { id: 36, name: 'Taipei', country: 'Taiwan', quality_of_life_index: 194.2, purchasing_power_index: 88.6, safety_index: 84.6, health_care_index: 86.4, cost_of_living_index: 62.8, property_price_to_income_ratio: 15.8, traffic_commute_time_index: 31.8, pollution_index: 42.6, climate_index: 84.5 },
  { id: 37, name: 'Seoul', country: 'South Korea', quality_of_life_index: 193.8, purchasing_power_index: 102.4, safety_index: 74.8, health_care_index: 92.6, cost_of_living_index: 78.4, property_price_to_income_ratio: 16.4, traffic_commute_time_index: 38.6, pollution_index: 48.2, climate_index: 68.5 },
  { id: 38, name: 'Milan', country: 'Italy', quality_of_life_index: 193.2, purchasing_power_index: 104.6, safety_index: 62.4, health_care_index: 90.2, cost_of_living_index: 84.6, property_price_to_income_ratio: 11.8, traffic_commute_time_index: 34.8, pollution_index: 42.8, climate_index: 82.5 },
  { id: 39, name: 'Rome', country: 'Italy', quality_of_life_index: 192.4, purchasing_power_index: 98.4, safety_index: 58.6, health_care_index: 87.4, cost_of_living_index: 82.4, property_price_to_income_ratio: 12.2, traffic_commute_time_index: 38.4, pollution_index: 44.6, climate_index: 88.5 },
  { id: 40, name: 'Prague', country: 'Czech Republic', quality_of_life_index: 191.8, purchasing_power_index: 86.4, safety_index: 76.4, health_care_index: 88.6, cost_of_living_index: 64.8, property_price_to_income_ratio: 14.2, traffic_commute_time_index: 28.4, pollution_index: 32.4, climate_index: 76.5 },
  { id: 41, name: 'Paris', country: 'France', quality_of_life_index: 191.2, purchasing_power_index: 108.4, safety_index: 52.8, health_care_index: 88.4, cost_of_living_index: 96.4, property_price_to_income_ratio: 15.6, traffic_commute_time_index: 34.6, pollution_index: 38.8, climate_index: 82.5 },
  { id: 42, name: 'Lyon', country: 'France', quality_of_life_index: 190.4, purchasing_power_index: 102.6, safety_index: 58.4, health_care_index: 89.2, cost_of_living_index: 84.2, property_price_to_income_ratio: 11.4, traffic_commute_time_index: 28.6, pollution_index: 36.4, climate_index: 80.5 },
  { id: 43, name: 'Singapore', country: 'Singapore', quality_of_life_index: 189.6, purchasing_power_index: 114.8, safety_index: 86.4, health_care_index: 90.4, cost_of_living_index: 92.8, property_price_to_income_ratio: 16.8, traffic_commute_time_index: 36.4, pollution_index: 28.4, climate_index: 63.5 },
  { id: 44, name: 'Hong Kong', country: 'Hong Kong', quality_of_life_index: 188.4, purchasing_power_index: 106.2, safety_index: 82.4, health_care_index: 88.6, cost_of_living_index: 98.6, property_price_to_income_ratio: 24.6, traffic_commute_time_index: 42.8, pollution_index: 48.6, climate_index: 68.5 },
  { id: 45, name: 'Miami', country: 'United States', quality_of_life_index: 187.8, purchasing_power_index: 102.4, safety_index: 48.6, health_care_index: 86.4, cost_of_living_index: 88.6, property_price_to_income_ratio: 9.4, traffic_commute_time_index: 32.4, pollution_index: 32.8, climate_index: 86.5 },
  { id: 46, name: 'Los Angeles', country: 'United States', quality_of_life_index: 186.4, purchasing_power_index: 118.6, safety_index: 44.8, health_care_index: 88.4, cost_of_living_index: 98.4, property_price_to_income_ratio: 11.8, traffic_commute_time_index: 42.6, pollution_index: 44.8, climate_index: 92.5 },
  { id: 47, name: 'New York', country: 'United States', quality_of_life_index: 185.8, purchasing_power_index: 132.4, safety_index: 44.2, health_care_index: 90.6, cost_of_living_index: 112.4, property_price_to_income_ratio: 14.6, traffic_commute_time_index: 44.8, pollution_index: 38.4, climate_index: 74.5 },
  { id: 48, name: 'Chicago', country: 'United States', quality_of_life_index: 184.6, purchasing_power_index: 112.4, safety_index: 42.8, health_care_index: 88.4, cost_of_living_index: 84.6, property_price_to_income_ratio: 8.4, traffic_commute_time_index: 36.4, pollution_index: 36.8, climate_index: 58.5 },
  { id: 49, name: 'Washington DC', country: 'United States', quality_of_life_index: 184.2, purchasing_power_index: 126.8, safety_index: 42.6, health_care_index: 90.2, cost_of_living_index: 96.4, property_price_to_income_ratio: 10.2, traffic_commute_time_index: 34.8, pollution_index: 32.6, climate_index: 72.5 },
  { id: 50, name: 'Ljubljana', country: 'Slovenia', quality_of_life_index: 183.6, purchasing_power_index: 82.4, safety_index: 78.4, health_care_index: 88.2, cost_of_living_index: 64.2, property_price_to_income_ratio: 11.8, traffic_commute_time_index: 24.6, pollution_index: 26.4, climate_index: 78.5 },
];

function getRegion(country: string): string {
  return COUNTRY_REGION_MAP[country] || 'Other';
}

function filterCities(cities: City[], filters: FilterOptions): City[] {
  return cities.filter(city => {
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      const cityName = city.name.toLowerCase();
      const countryName = city.country.toLowerCase();
      if (!cityName.includes(searchLower) && !countryName.includes(searchLower)) {
        return false;
      }
    }

    if (filters.region && filters.region !== 'All') {
      if (getRegion(city.country) !== filters.region) {
        return false;
      }
    }

    if (filters.minQualityOfLife > 0 && (city.quality_of_life_index || 0) < filters.minQualityOfLife) {
      return false;
    }

    if (filters.maxCostOfLiving > 0 && (city.cost_of_living_index || 999) > filters.maxCostOfLiving) {
      return false;
    }

    return true;
  });
}

function sortCities(cities: City[], sortField: SortField, sortOrder: SortOrder): City[] {
  return [...cities].sort((a, b) => {
    let aValue: number | string | null = a[sortField];
    let bValue: number | string | null = b[sortField];

    if (aValue === null) aValue = 0;
    if (bValue === null) bValue = 0;

    if (typeof aValue === 'string' && typeof bValue === 'string') {
      return sortOrder === 'asc' 
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }

    const numA = Number(aValue);
    const numB = Number(bValue);
    return sortOrder === 'asc' ? numA - numB : numB - numA;
  });
}

export async function fetchCities(
  filters: FilterOptions = { search: '', region: 'All', minQualityOfLife: 0, maxCostOfLiving: 0 },
  sortField: SortField = 'quality_of_life_index',
  sortOrder: SortOrder = 'desc'
): Promise<City[]> {
  if (NUMBEO_API_KEY) {
    try {
      const response = await fetch(
        `${API_BASE_URL}/quality_of_life?api_key=${NUMBEO_API_KEY}`
      );
      if (response.ok) {
        const data = await response.json();
        return processApiResponse(data);
      }
    } catch (error) {
      console.error('Failed to fetch from Numbeo API:', error);
    }
  }

  let result = [...mockCities];
  result = filterCities(result, filters);
  result = sortCities(result, sortField, sortOrder);
  return result;
}

export async function fetchCityById(id: number): Promise<City | null> {
  if (NUMBEO_API_KEY) {
    try {
      const response = await fetch(
        `${API_BASE_URL}/quality_of_life?api_key=${NUMBEO_API_KEY}`
      );
      if (response.ok) {
        const data = await response.json();
        const cities = processApiResponse(data);
        return cities.find(c => c.id === id) || null;
      }
    } catch (error) {
      console.error('Failed to fetch from Numbeo API:', error);
    }
  }

  return mockCities.find(c => c.id === id) || null;
}

export async function fetchCityByName(name: string): Promise<City | null> {
  const normalizedName = name.toLowerCase().replace(/-/g, ' ');
  
  if (NUMBEO_API_KEY) {
    try {
      const response = await fetch(
        `${API_BASE_URL}/quality_of_life?api_key=${NUMBEO_API_KEY}`
      );
      if (response.ok) {
        const data = await response.json();
        const cities = processApiResponse(data);
        return cities.find(c => c.name.toLowerCase() === normalizedName) || null;
      }
    } catch (error) {
      console.error('Failed to fetch from Numbeo API:', error);
    }
  }

  return mockCities.find(c => c.name.toLowerCase() === normalizedName) || null;
}

function processApiResponse(data: any): City[] {
  if (!data.cities || !Array.isArray(data.cities)) {
    return mockCities;
  }

  return data.cities.map((city: any, index: number) => ({
    id: city.city_id || index + 1,
    name: city.name,
    country: city.country,
    quality_of_life_index: city.quality_of_life_index,
    purchasing_power_index: city.purchasing_power_index,
    safety_index: city.safety_index,
    health_care_index: city.health_care_index,
    cost_of_living_index: city.cost_of_living_index,
    property_price_to_income_ratio: city.property_price_to_income_ratio,
    traffic_commute_time_index: city.traffic_commute_time_index,
    pollution_index: city.pollution_index,
    climate_index: city.climate_index,
  }));
}

export function getCityRank(city: City, allCities: City[]): number {
  const sorted = [...allCities].sort((a, b) => 
    (b.quality_of_life_index || 0) - (a.quality_of_life_index || 0)
  );
  return sorted.findIndex(c => c.id === city.id) + 1;
}
