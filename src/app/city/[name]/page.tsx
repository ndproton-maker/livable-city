import { notFound } from 'next/navigation';
import Link from 'next/link';
import { City } from '@/types/city';
import { fetchCityByName, fetchCities, getCityRank } from '@/lib/api';

interface Props {
  params: { name: string };
}

export async function generateMetadata({ params }: Props) {
  const cityName = decodeURIComponent(params.name);
  const city = await fetchCityByName(cityName);
  
  if (!city) {
    return { title: 'City Not Found' };
  }
  
  return {
    title: `${city.name}, ${city.country} - Livability Index`,
    description: `Explore livability metrics for ${city.name}, ${city.country}. Quality of Life: ${city.quality_of_life_index?.toFixed(1)}, Cost of Living: ${city.cost_of_living_index?.toFixed(1)}`,
  };
}

export default async function CityPage({ params }: Props) {
  const cityName = decodeURIComponent(params.name);
  const city = await fetchCityByName(cityName);
  
  if (!city) {
    notFound();
  }

  const allCities = await fetchCities();
  const rank = getCityRank(city, allCities);

  const metrics = [
    { label: 'Quality of Life', value: city.quality_of_life_index, higher: true, icon: '⭐' },
    { label: 'Purchasing Power', value: city.purchasing_power_index, higher: true, icon: '💰' },
    { label: 'Safety', value: city.safety_index, higher: true, icon: '🛡️' },
    { label: 'Health Care', value: city.health_care_index, higher: true, icon: '🏥' },
    { label: 'Cost of Living', value: city.cost_of_living_index, higher: false, icon: '💵' },
    { label: 'Property Price to Income', value: city.property_price_to_income_ratio, higher: false, icon: '🏠' },
    { label: 'Traffic Commute Time', value: city.traffic_commute_time_index, higher: false, icon: '🚗' },
    { label: 'Pollution', value: city.pollution_index, higher: false, icon: '🌫️' },
    { label: 'Climate', value: city.climate_index, higher: true, icon: '☀️' },
  ];

  return (
    <div>
      <nav className="mb-6">
        <Link href="/" className="text-slate-600 hover:text-slate-900 transition flex items-center gap-2">
          ← Back to Rankings
        </Link>
      </nav>

      <div className="mb-8">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold text-slate-900">{city.name}</h1>
            <p className="text-xl text-slate-600 mt-1">{city.country}</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-slate-500">Global Rank</div>
            <div className="text-4xl font-bold text-slate-900">#{rank}</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="md:col-span-2">
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
            <h2 className="text-xl font-semibold mb-6">Livability Metrics</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {metrics.map((metric) => (
                <div key={metric.label} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{metric.icon}</span>
                    <span className="text-slate-700">{metric.label}</span>
                  </div>
                  <div className="text-right">
                    <span className={`text-xl font-bold ${getMetricClass(metric.value, metric.higher)}`}>
                      {metric.value?.toFixed(1) || 'N/A'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
            <h2 className="text-xl font-semibold mb-4">Overall Score</h2>
            <div className="text-center">
              <div className="relative w-40 h-40 mx-auto mb-4">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#e2e8f0" strokeWidth="10" />
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke={getOverallColor(city.quality_of_life_index)}
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={`${(city.quality_of_life_index || 0) * 2.83} 283`}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-3xl font-bold text-slate-900">
                    {city.quality_of_life_index?.toFixed(0) || 'N/A'}
                  </span>
                </div>
              </div>
              <p className="text-slate-600 text-sm">out of 300</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 mt-6">
            <h2 className="text-xl font-semibold mb-4">Compare</h2>
            <p className="text-slate-600 text-sm mb-4">See how {city.name} compares to other cities</p>
            <Link
              href={`/compare?cities=${encodeURIComponent(city.name)}`}
              className="block w-full text-center bg-slate-900 text-white py-2 px-4 rounded-md hover:bg-slate-800 transition"
            >
              Compare Cities
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function getMetricClass(value: number | null | undefined, higherIsBetter: boolean): string {
  if (value === null || value === undefined) return 'text-slate-400';
  
  if (higherIsBetter) {
    if (value >= 200) return 'text-green-600';
    if (value >= 150) return 'text-emerald-600';
    if (value >= 100) return 'text-amber-600';
    return 'text-red-500';
  } else {
    if (value >= 200) return 'text-red-500';
    if (value >= 150) return 'text-amber-600';
    if (value >= 100) return 'text-emerald-600';
    return 'text-green-600';
  }
}

function getOverallColor(score: number | null | undefined): string {
  if (score === null || score === undefined) return '#94a3b8';
  if (score >= 200) return '#16a34a';
  if (score >= 150) return '#059669';
  if (score >= 100) return '#d97706';
  return '#dc2626';
}
