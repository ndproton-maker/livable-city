'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { City, SortField, SortOrder, REGIONS, FilterOptions } from '@/types/city';
import { fetchCities } from '@/lib/api';

export default function Home() {
  const [cities, setCities] = useState<City[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<FilterOptions>({
    search: '',
    region: 'All',
    minQualityOfLife: 0,
    maxCostOfLiving: 0,
  });
  const [sortField, setSortField] = useState<SortField>('quality_of_life_index');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  useEffect(() => {
    loadCities();
  }, []);

  async function loadCities() {
    setLoading(true);
    const data = await fetchCities(filters, sortField, sortOrder);
    setCities(data);
    setLoading(false);
  }

  function handleSearch(e: React.ChangeEvent<HTMLInputElement>) {
    setFilters(prev => ({ ...prev, search: e.target.value }));
  }

  function handleRegionChange(e: React.ChangeEvent<HTMLSelectElement>) {
    setFilters(prev => ({ ...prev, region: e.target.value }));
  }

  function handleSort(field: SortField) {
    if (field === sortField) {
      setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  }

  const filteredCities = useMemo(() => {
    let result = [...cities];
    
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(city => 
        city.name.toLowerCase().includes(searchLower) ||
        city.country.toLowerCase().includes(searchLower)
      );
    }

    if (filters.region && filters.region !== 'All') {
      result = result.filter(city => {
        const regionMap: Record<string, string> = {
          'United States': 'North America', 'Canada': 'North America', 'Mexico': 'North America',
          'United Kingdom': 'Europe', 'Germany': 'Europe', 'France': 'Europe', 'Spain': 'Europe',
          'Italy': 'Europe', 'Netherlands': 'Europe', 'Belgium': 'Europe', 'Austria': 'Europe',
          'Switzerland': 'Europe', 'Sweden': 'Europe', 'Norway': 'Europe', 'Denmark': 'Europe',
          'Finland': 'Europe', 'Ireland': 'Europe', 'Portugal': 'Europe', 'Greece': 'Europe',
          'Czech Republic': 'Europe', 'Poland': 'Europe', 'Hungary': 'Europe', 'Romania': 'Europe',
          'Iceland': 'Europe', 'Slovenia': 'Europe',
          'Japan': 'Asia', 'South Korea': 'Asia', 'China': 'Asia', 'India': 'Asia', 'Thailand': 'Asia',
          'Singapore': 'Asia', 'Hong Kong': 'Asia', 'Taiwan': 'Asia', 'Malaysia': 'Asia',
          'Indonesia': 'Asia', 'Philippines': 'Asia', 'Vietnam': 'Asia',
          'Australia': 'Oceania', 'New Zealand': 'Oceania',
          'Brazil': 'South America', 'Argentina': 'South America', 'Chile': 'South America',
          'Colombia': 'South America', 'Peru': 'South America',
          'Egypt': 'Africa', 'South Africa': 'Africa', 'Nigeria': 'Africa', 'Kenya': 'Africa', 'Morocco': 'Africa',
        };
        return regionMap[city.country] === filters.region;
      });
    }

    if (filters.minQualityOfLife > 0) {
      result = result.filter(city => (city.quality_of_life_index || 0) >= filters.minQualityOfLife);
    }

    if (filters.maxCostOfLiving > 0) {
      result = result.filter(city => (city.cost_of_living_index || 999) <= filters.maxCostOfLiving);
    }

    result.sort((a, b) => {
      let aVal: number | string | null = a[sortField];
      let bVal: number | string | null = b[sortField];
      if (aVal === null) aVal = 0;
      if (bVal === null) bVal = 0;
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortOrder === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }
      return sortOrder === 'asc' ? Number(aVal) - Number(bVal) : Number(bVal) - Number(aVal);
    });

    return result;
  }, [cities, filters, sortField, sortOrder]);

  function SortIcon({ field }: { field: SortField }) {
    if (sortField !== field) return <span className="text-slate-400 ml-1">↕</span>;
    return <span className="ml-1">{sortOrder === 'asc' ? '↑' : '↓'}</span>;
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">World&apos;s Most Livable Cities</h1>
        <p className="text-slate-600">Discover the best cities to live based on quality of life, safety, cost of living, and more.</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Search</label>
            <input
              type="text"
              placeholder="Search city or country..."
              value={filters.search}
              onChange={handleSearch}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Region</label>
            <select
              value={filters.region}
              onChange={handleRegionChange}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-500"
            >
              {REGIONS.map(region => (
                <option key={region} value={region}>{region}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Min Quality of Life</label>
            <input
              type="number"
              min="0"
              max="300"
              value={filters.minQualityOfLife}
              onChange={e => setFilters(prev => ({ ...prev, minQualityOfLife: Number(e.target.value) }))}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Max Cost of Living</label>
            <input
              type="number"
              min="0"
              max="200"
              value={filters.maxCostOfLiving}
              onChange={e => setFilters(prev => ({ ...prev, maxCostOfLiving: Number(e.target.value) }))}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-500"
            />
          </div>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-slate-900"></div>
          <p className="mt-2 text-slate-600">Loading cities...</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full bg-white rounded-lg shadow-sm border border-slate-200">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="text-left py-3 px-4 font-semibold text-slate-700">#</th>
                <th className="text-left py-3 px-4 font-semibold text-slate-700 cursor-pointer hover:bg-slate-100" onClick={() => handleSort('name')}>
                  City <SortIcon field="name" />
                </th>
                <th className="text-left py-3 px-4 font-semibold text-slate-700 cursor-pointer hover:bg-slate-100" onClick={() => handleSort('country')}>
                  Country <SortIcon field="country" />
                </th>
                <th className="text-right py-3 px-4 font-semibold text-slate-700 cursor-pointer hover:bg-slate-100" onClick={() => handleSort('quality_of_life_index')}>
                  Quality of Life <SortIcon field="quality_of_life_index" />
                </th>
                <th className="text-right py-3 px-4 font-semibold text-slate-700 cursor-pointer hover:bg-slate-100" onClick={() => handleSort('cost_of_living_index')}>
                  Cost of Living <SortIcon field="cost_of_living_index" />
                </th>
                <th className="text-right py-3 px-4 font-semibold text-slate-700 cursor-pointer hover:bg-slate-100" onClick={() => handleSort('safety_index')}>
                  Safety <SortIcon field="safety_index" />
                </th>
                <th className="text-right py-3 px-4 font-semibold text-slate-700 cursor-pointer hover:bg-slate-100" onClick={() => handleSort('health_care_index')}>
                  Health Care <SortIcon field="health_care_index" />
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredCities.map((city, index) => (
                <tr key={city.id} className="border-b border-slate-100 hover:bg-slate-50 transition">
                  <td className="py-3 px-4 text-slate-600 font-medium">{index + 1}</td>
                  <td className="py-3 px-4">
                    <Link href={`/city/${encodeURIComponent(city.name)}`} className="font-medium text-slate-900 hover:text-slate-700 hover:underline">
                      {city.name}
                    </Link>
                  </td>
                  <td className="py-3 px-4 text-slate-600">{city.country}</td>
                  <td className="py-3 px-4 text-right font-medium">
                    <span className={getScoreClass(city.quality_of_life_index)}>
                      {city.quality_of_life_index?.toFixed(1) || 'N/A'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right text-slate-600">{city.cost_of_living_index?.toFixed(1) || 'N/A'}</td>
                  <td className="py-3 px-4 text-right text-slate-600">{city.safety_index?.toFixed(1) || 'N/A'}</td>
                  <td className="py-3 px-4 text-right text-slate-600">{city.health_care_index?.toFixed(1) || 'N/A'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!loading && filteredCities.length === 0 && (
        <div className="text-center py-12 text-slate-500">
          No cities found matching your criteria.
        </div>
      )}
    </div>
  );
}

function getScoreClass(score: number | null | undefined): string {
  if (score === null || score === undefined) return 'text-slate-400';
  if (score >= 200) return 'text-green-600';
  if (score >= 150) return 'text-emerald-600';
  if (score >= 100) return 'text-amber-600';
  return 'text-red-500';
}
