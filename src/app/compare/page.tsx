'use client';

import { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { City } from '@/types/city';
import { fetchCities, fetchCityByName } from '@/lib/api';

const METRICS = [
  { key: 'quality_of_life_index', label: 'Quality of Life', higher: true },
  { key: 'purchasing_power_index', label: 'Purchasing Power', higher: true },
  { key: 'safety_index', label: 'Safety', higher: true },
  { key: 'health_care_index', label: 'Health Care', higher: true },
  { key: 'cost_of_living_index', label: 'Cost of Living', higher: false },
  { key: 'property_price_to_income_ratio', label: 'Property Price / Income', higher: false },
  { key: 'traffic_commute_time_index', label: 'Commute Time', higher: false },
  { key: 'pollution_index', label: 'Pollution', higher: false },
  { key: 'climate_index', label: 'Climate', higher: true },
];

export default function ComparePage({ searchParams }: { searchParams: { cities?: string } }) {
  const params = use(searchParams);
  const [cities, setCities] = useState<City[]>([]);
  const [allCities, setAllCities] = useState<City[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCities();
  }, []);

  async function loadCities() {
    const all = await fetchCities();
    setAllCities(all);

    const cityNames = params.cities?.split(',') || [];
    const selectedCities: City[] = [];
    
    for (const name of cityNames) {
      const city = await fetchCityByName(name.trim());
      if (city) selectedCities.push(city);
    }

    setCities(selectedCities);
    setLoading(false);
  }

  async function addCity(name: string) {
    if (cities.length >= 4) return;
    const city = await fetchCityByName(name);
    if (city && !cities.find(c => c.id === city.id)) {
      setCities([...cities, city]);
      updateUrl([...cities, city]);
    }
  }

  function removeCity(id: number) {
    const newCities = cities.filter(c => c.id !== id);
    setCities(newCities);
    updateUrl(newCities);
  }

  function updateUrl(selectedCities: City[]) {
    const url = new URL(window.location.href);
    if (selectedCities.length > 0) {
      url.searchParams.set('cities', selectedCities.map(c => c.name).join(','));
    } else {
      url.searchParams.delete('cities');
    }
    window.history.pushState({}, '', url);
  }

  function getBestValue(metric: typeof METRICS[0]): string {
    if (cities.length === 0) return '';
    const values = cities.map(c => c[metric.key as keyof City] as number || 0);
    const best = metric.higher ? Math.max(...values) : Math.min(...values);
    return best.toFixed(1);
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Compare Cities</h1>
        <p className="text-slate-600">Compare livability metrics across multiple cities side by side.</p>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-slate-700 mb-2">Add a city to compare</label>
        <select
          onChange={(e) => {
            if (e.target.value) {
              addCity(e.target.value);
              e.target.value = '';
            }
          }}
          className="w-full max-w-md px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-500"
          defaultValue=""
        >
          <option value="">Select a city...</option>
          {allCities
            .filter(c => !cities.find(uc => uc.id === c.id))
            .map(city => (
              <option key={city.id} value={city.name}>
                {city.name}, {city.country}
              </option>
            ))}
        </select>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-slate-900"></div>
        </div>
      ) : cities.length === 0 ? (
        <div className="text-center py-12 text-slate-500">
          <p className="mb-4">No cities selected for comparison.</p>
          <Link href="/" className="text-slate-900 hover:underline">Browse rankings</Link>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full bg-white rounded-lg shadow-sm border border-slate-200">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="text-left py-4 px-4 font-semibold text-slate-700 w-48">Metric</th>
                {cities.map(city => (
                  <th key={city.id} className="text-center py-4 px-4 font-semibold text-slate-700 min-w-40">
                    <div className="flex flex-col items-center">
                      <Link href={`/city/${encodeURIComponent(city.name)}`} className="hover:underline">
                        {city.name}
                      </Link>
                      <span className="text-sm font-normal text-slate-500">{city.country}</span>
                      <button
                        onClick={() => removeCity(city.id)}
                        className="text-xs text-red-500 hover:text-red-700 mt-1"
                      >
                        Remove
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {METRICS.map(metric => {
                const bestValue = getBestValue(metric);
                return (
                  <tr key={metric.key} className="border-b border-slate-100">
                    <td className="py-3 px-4 text-slate-700 font-medium">{metric.label}</td>
                    {cities.map(city => {
                      const value = city[metric.key as keyof City] as number | null;
                      const isBest = value?.toFixed(1) === bestValue && cities.length > 1;
                      return (
                        <td key={city.id} className={`py-3 px-4 text-center ${isBest ? 'bg-green-50' : ''}`}>
                          <span className={isBest ? 'font-bold text-green-700' : ''}>
                            {value?.toFixed(1) || 'N/A'}
                          </span>
                          {isBest && <span className="ml-1 text-green-600">✓</span>}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {cities.length > 0 && (
        <div className="mt-8 p-4 bg-slate-50 rounded-lg">
          <h3 className="font-semibold text-slate-700 mb-2">How to read this table:</h3>
          <ul className="text-sm text-slate-600 space-y-1">
            <li>• ✓ indicates the best value in each row</li>
            <li>• Higher is better for: Quality of Life, Purchasing Power, Safety, Health Care, Climate</li>
            <li>• Lower is better for: Cost of Living, Property Price/Income, Commute Time, Pollution</li>
          </ul>
        </div>
      )}
    </div>
  );
}
