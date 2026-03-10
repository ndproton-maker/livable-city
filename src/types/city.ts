export interface City {
  id: number;
  name: string;
  country: string;
  quality_of_life_index: number | null;
  purchasing_power_index: number | null;
  safety_index: number | null;
  health_care_index: number | null;
  cost_of_living_index: number | null;
  property_price_to_income_ratio: number | null;
  traffic_commute_time_index: number | null;
  pollution_index: number | null;
  climate_index: number | null;
}

export interface CityRanking extends City {
  rank: number;
}

export type SortField = 
  | 'quality_of_life_index'
  | 'cost_of_living_index'
  | 'safety_index'
  | 'health_care_index'
  | 'pollution_index'
  | 'name'
  | 'country';

export type SortOrder = 'asc' | 'desc';

export interface FilterOptions {
  search: string;
  region: string;
  minQualityOfLife: number;
  maxCostOfLiving: number;
}

export const REGIONS = [
  'All',
  'Europe',
  'North America',
  'Asia',
  'Oceania',
  'South America',
  'Africa',
] as const;

export const COUNTRY_REGION_MAP: Record<string, string> = {
  'United States': 'North America',
  'Canada': 'North America',
  'Mexico': 'North America',
  'United Kingdom': 'Europe',
  'Germany': 'Europe',
  'France': 'Europe',
  'Spain': 'Europe',
  'Italy': 'Europe',
  'Netherlands': 'Europe',
  'Belgium': 'Europe',
  'Austria': 'Europe',
  'Switzerland': 'Europe',
  'Sweden': 'Europe',
  'Norway': 'Europe',
  'Denmark': 'Europe',
  'Finland': 'Europe',
  'Ireland': 'Europe',
  'Portugal': 'Europe',
  'Greece': 'Europe',
  'Czech Republic': 'Europe',
  'Poland': 'Europe',
  'Hungary': 'Europe',
  'Romania': 'Europe',
  'Ukraine': 'Europe',
  'Russia': 'Europe',
  'Turkey': 'Europe',
  'Japan': 'Asia',
  'South Korea': 'Asia',
  'China': 'Asia',
  'India': 'Asia',
  'Thailand': 'Asia',
  'Singapore': 'Asia',
  'Hong Kong': 'Asia',
  'Taiwan': 'Asia',
  'Malaysia': 'Asia',
  'Indonesia': 'Asia',
  'Philippines': 'Asia',
  'Vietnam': 'Asia',
  'Australia': 'Oceania',
  'New Zealand': 'Oceania',
  'Brazil': 'South America',
  'Argentina': 'South America',
  'Chile': 'South America',
  'Colombia': 'South America',
  'Peru': 'South America',
  'Egypt': 'Africa',
  'South Africa': 'Africa',
  'Nigeria': 'Africa',
  'Kenya': 'Africa',
  'Morocco': 'Africa',
};
