import { WorldCountry } from '../data/worldCountries';
import { WORLD_STATES_FALLBACK, StateOptionItem } from '../data/worldStatesFallback';

export interface GlobalPostalPlace {
  postalCode: string;
  placeName: string;
  city?: string;
  district?: string;
  state: string;
  country: string;
  countryCode: string;
  flag: string;
  latitude?: number;
  longitude?: number;
  source: 'zippopotam' | 'nominatim';
}

export interface GlobalPostalSearchResult {
  places: GlobalPostalPlace[];
  source: 'zippopotam' | 'nominatim' | 'cache' | 'none';
  message?: string;
}

const memoryCache = new Map<string, GlobalPostalPlace[]>();

async function fetchWithTimeout(url: string, timeoutMs = 7000): Promise<Response> {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { signal: controller.signal });
  } finally {
    clearTimeout(id);
  }
}

interface ZippopotamResponse {
  'post code'?: string;
  country?: string;
  'country abbreviation'?: string;
  places?: Array<{
    'place name'?: string;
    longitude?: string;
    latitude?: string;
    state?: string;
    'state abbreviation'?: string;
  }>;
}

interface NominatimSearchResultItem {
  display_name?: string;
  name?: string;
  lat?: string;
  lon?: string;
  address?: {
    postcode?: string;
    neighbourhood?: string;
    suburb?: string;
    village?: string;
    town?: string;
    city?: string;
    county?: string;
    state_district?: string;
    state?: string;
    province?: string;
    region?: string;
    country?: string;
    country_code?: string;
  };
}

/**
 * Normalizes a Nominatim result item into a clean GlobalPostalPlace.
 */
function normalizeNominatimItem(
  item: NominatimSearchResultItem,
  country: WorldCountry,
  fallbackPostal?: string
): GlobalPostalPlace {
  const addr = item.address || {};
  const placeName =
    item.name ||
    addr.neighbourhood ||
    addr.suburb ||
    addr.village ||
    addr.town ||
    addr.city ||
    (item.display_name ? item.display_name.split(',')[0].trim() : country.name);

  return {
    postalCode: addr.postcode || fallbackPostal || '',
    placeName,
    city: addr.city || addr.town || addr.village,
    district: addr.state_district || addr.county,
    state: addr.state || addr.province || addr.region || '',
    country: addr.country || country.name,
    countryCode: (addr.country_code || country.code).toUpperCase(),
    flag: country.flag,
    latitude: item.lat ? parseFloat(item.lat) : undefined,
    longitude: item.lon ? parseFloat(item.lon) : undefined,
    source: 'nominatim',
  };
}

/**
 * Searches global postal codes using Zippopotam.us (fast primary for 60+ countries)
 * with OpenStreetMap Nominatim fallback (covers virtually every country worldwide).
 */
export async function searchGlobalByPostalCode(
  country: WorldCountry,
  postalCode: string
): Promise<GlobalPostalSearchResult> {
  const cleanCode = postalCode.trim();
  if (!cleanCode) {
    return { places: [], source: 'none', message: 'Please enter a postal / ZIP code.' };
  }

  const cacheKey = `global_pin_${country.code}_${cleanCode.toLowerCase()}`;
  if (memoryCache.has(cacheKey)) {
    return { places: memoryCache.get(cacheKey)!, source: 'cache' };
  }

  // 1. Try Zippopotam.us if supported for this country
  if (country.supportsZippopotam) {
    try {
      const zipCodePath =
        country.code === 'CA' || country.code === 'GB'
          ? cleanCode.toUpperCase().split(/\s+/)[0]
          : cleanCode.toUpperCase();
      const res = await fetchWithTimeout(
        `https://api.zippopotam.us/${country.code.toLowerCase()}/${encodeURIComponent(zipCodePath)}`,
        6500
      );

      if (res.ok) {
        const data: ZippopotamResponse = await res.json();
        if (Array.isArray(data.places) && data.places.length > 0) {
          const places: GlobalPostalPlace[] = data.places.map((p) => ({
            postalCode: data['post code'] || cleanCode.toUpperCase(),
            placeName: p['place name'] || country.name,
            city: p['place name'],
            state: p.state || p['state abbreviation'] || '',
            country: data.country || country.name,
            countryCode: country.code,
            flag: country.flag,
            latitude: p.latitude ? parseFloat(p.latitude) : undefined,
            longitude: p.longitude ? parseFloat(p.longitude) : undefined,
            source: 'zippopotam',
          }));
          memoryCache.set(cacheKey, places);
          return { places, source: 'zippopotam' };
        }
      }
    } catch {
      // Fallback to Nominatim
    }
  }

  // 2. Fallback to OpenStreetMap Nominatim (universal worldwide coverage)
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&postalcode=${encodeURIComponent(
      cleanCode
    )}&countrycodes=${country.code.toLowerCase()}&addressdetails=1&limit=20&accept-language=en`;
    const res = await fetchWithTimeout(url, 7500);
    if (res.ok) {
      const items: NominatimSearchResultItem[] = await res.json();
      if (Array.isArray(items) && items.length > 0) {
        const places = items.map((item) =>
          normalizeNominatimItem(item, country, cleanCode.toUpperCase())
        );
        memoryCache.set(cacheKey, places);
        return { places, source: 'nominatim' };
      }
    }
  } catch {
    // Failed
  }

  return {
    places: [],
    source: 'none',
    message: `No places found for postal code "${cleanCode}" in ${country.name}. Try format: ${country.formatHint} or search by city name.`,
  };
}

/**
 * Searches any city, suburb, district, or area worldwide inside the chosen country
 * and returns matching postal / ZIP codes via OpenStreetMap Nominatim.
 */
export async function searchGlobalByPlace(
  country: WorldCountry,
  placeQuery: string
): Promise<GlobalPostalSearchResult> {
  const cleanQuery = placeQuery.trim();
  if (!cleanQuery) {
    return { places: [], source: 'none', message: 'Please enter a city or area name.' };
  }

  const cacheKey = `global_place_${country.code}_${cleanQuery.toLowerCase()}`;
  if (memoryCache.has(cacheKey)) {
    return { places: memoryCache.get(cacheKey)!, source: 'cache' };
  }

  try {
    const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(
      cleanQuery
    )}&countrycodes=${country.code.toLowerCase()}&addressdetails=1&limit=24&accept-language=en`;
    const res = await fetchWithTimeout(url, 8000);
    if (res.ok) {
      const items: NominatimSearchResultItem[] = await res.json();
      if (Array.isArray(items) && items.length > 0) {
        const seen = new Set<string>();
        const normalized: GlobalPostalPlace[] = [];

        for (const item of items) {
          const place = normalizeNominatimItem(item, country);
          const dedupKey = `${place.postalCode}_${place.placeName}_${place.state}`.toLowerCase();
          if (!seen.has(dedupKey)) {
            seen.add(dedupKey);
            normalized.push(place);
          }
        }

        // Prioritize results that actually include a postal code
        normalized.sort((a, b) => {
          const aHas = a.postalCode ? 1 : 0;
          const bHas = b.postalCode ? 1 : 0;
          return bHas - aHas;
        });

        memoryCache.set(cacheKey, normalized);
        return { places: normalized, source: 'nominatim' };
      }
    }
  } catch {
    // Network error
  }

  return {
    places: [],
    source: 'none',
    message: `No postal locations found for "${cleanQuery}" in ${country.name}. Try another city or nearby landmark.`,
  };
}

const statesCache = new Map<string, StateOptionItem[]>();
const citiesCache = new Map<string, string[]>();

const COUNTRIES_NOW_NAME_MAP: Record<string, string> = {
  US: 'United States',
  GB: 'United Kingdom',
  RU: 'Russia',
  KR: 'South Korea',
  CZ: 'Czech Republic',
  AE: 'United Arab Emirates',
  TR: 'Turkey',
  VN: 'Vietnam',
  TW: 'Taiwan',
};

function getCountriesNowName(country: WorldCountry): string {
  return COUNTRIES_NOW_NAME_MAP[country.code] || country.name;
}

/**
 * Fetches all States / Provinces / Regions for a country.
 * Uses free countriesnow.space API with curated fallback for reliability.
 */
export async function fetchStatesByCountry(
  country: WorldCountry
): Promise<{ states: StateOptionItem[]; source: 'api' | 'fallback' | 'cache' }> {
  if (statesCache.has(country.code)) {
    return { states: statesCache.get(country.code)!, source: 'cache' };
  }

  try {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), 7000);
    const res = await fetch('https://countriesnow.space/api/v0.1/countries/states', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ country: getCountriesNowName(country) }),
      signal: controller.signal,
    });
    clearTimeout(id);

    if (res.ok) {
      const json = (await res.json()) as {
        error?: boolean;
        data?: { states?: Array<{ name?: string; state_code?: string }> };
      };
      if (!json.error && Array.isArray(json.data?.states) && json.data!.states.length > 0) {
        const list: StateOptionItem[] = json.data!.states
          .filter((s) => Boolean(s.name?.trim()))
          .map((s) => ({
            name: s.name!.trim(),
            stateCode: s.state_code?.trim(),
          }))
          .sort((a, b) => a.name.localeCompare(b.name));
        if (list.length > 0) {
          statesCache.set(country.code, list);
          return { states: list, source: 'api' };
        }
      }
    }
  } catch {
    // Use curated fallback
  }

  const fallback = WORLD_STATES_FALLBACK[country.code] || [];
  if (fallback.length > 0) {
    statesCache.set(country.code, fallback);
    return { states: fallback, source: 'fallback' };
  }

  return { states: [], source: 'fallback' };
}

/**
 * Fetches Cities inside a selected State / Province of a country.
 */
export async function fetchCitiesByState(
  country: WorldCountry,
  stateName: string
): Promise<{ cities: string[]; source: 'api' | 'fallback' | 'cache' }> {
  const cleanState = stateName.trim();
  const cacheKey = `${country.code}__${cleanState.toLowerCase()}`;
  if (citiesCache.has(cacheKey)) {
    return { cities: citiesCache.get(cacheKey)!, source: 'cache' };
  }

  try {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), 7000);
    const res = await fetch('https://countriesnow.space/api/v0.1/countries/state/cities', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        country: getCountriesNowName(country),
        state: cleanState,
      }),
      signal: controller.signal,
    });
    clearTimeout(id);

    if (res.ok) {
      const json = (await res.json()) as { error?: boolean; data?: string[] };
      if (!json.error && Array.isArray(json.data) && json.data.length > 0) {
        const cleaned = Array.from(
          new Set(json.data.map((c) => c.trim()).filter(Boolean))
        ).sort((a, b) => a.localeCompare(b));
        if (cleaned.length > 0) {
          citiesCache.set(cacheKey, cleaned);
          return { cities: cleaned, source: 'api' };
        }
      }
    }
  } catch {
    // Use curated fallback
  }

  const fallbackState = (WORLD_STATES_FALLBACK[country.code] || []).find(
    (s) => s.name.toLowerCase() === cleanState.toLowerCase()
  );
  if (fallbackState?.cities && fallbackState.cities.length > 0) {
    citiesCache.set(cacheKey, fallbackState.cities);
    return { cities: fallbackState.cities, source: 'fallback' };
  }

  return { cities: [], source: 'fallback' };
}

/**
 * Searches postal/ZIP codes by selected Country + State + City.
 * Tries Zippopotam.us (returns all ZIPs for cities in US, etc.) and enriches/falls back
 * with OpenStreetMap Nominatim for universal country-wide coverage.
 */
export async function searchGlobalByStateCity(
  country: WorldCountry,
  stateName: string,
  cityName: string,
  stateCode?: string
): Promise<GlobalPostalSearchResult> {
  const cleanState = stateName.trim();
  const cleanCity = cityName.trim();
  const cacheKey = `global_sc_${country.code}_${cleanState.toLowerCase()}_${cleanCity.toLowerCase()}`;

  if (memoryCache.has(cacheKey)) {
    return { places: memoryCache.get(cacheKey)!, source: 'cache' };
  }

  const combined: GlobalPostalPlace[] = [];
  const seen = new Set<string>();

  const pushUnique = (place: GlobalPostalPlace) => {
    const key = `${place.postalCode}_${place.placeName}_${place.state}`.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      combined.push(place);
    }
  };

  // 1. Try Zippopotam city endpoint if stateCode is available (especially accurate & fast for US!)
  const zipStateCode =
    stateCode ||
    WORLD_STATES_FALLBACK[country.code]?.find(
      (s) => s.name.toLowerCase() === cleanState.toLowerCase()
    )?.stateCode;

  if (country.supportsZippopotam && zipStateCode && country.code === 'US') {
    try {
      const res = await fetchWithTimeout(
        `https://api.zippopotam.us/us/${encodeURIComponent(zipStateCode.toLowerCase())}/${encodeURIComponent(
          cleanCity.toLowerCase()
        )}`,
        6500
      );
      if (res.ok) {
        const data = (await res.json()) as {
          country?: string;
          state?: string;
          'place name'?: string;
          places?: Array<{
            'place name'?: string;
            'post code'?: string;
            latitude?: string;
            longitude?: string;
          }>;
        };
        if (Array.isArray(data.places) && data.places.length > 0) {
          for (const p of data.places) {
            pushUnique({
              postalCode: p['post code'] || '',
              placeName: p['place name'] || cleanCity,
              city: cleanCity,
              state: data.state || cleanState,
              country: data.country || country.name,
              countryCode: country.code,
              flag: country.flag,
              latitude: p.latitude ? parseFloat(p.latitude) : undefined,
              longitude: p.longitude ? parseFloat(p.longitude) : undefined,
              source: 'zippopotam',
            });
          }
        }
      }
    } catch {
      // Proceed to Nominatim
    }
  }

  // 2. Query OpenStreetMap Nominatim structured (city + state + country) if we need results
  if (combined.length === 0) {
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&city=${encodeURIComponent(
        cleanCity
      )}&state=${encodeURIComponent(cleanState)}&countrycodes=${country.code.toLowerCase()}&addressdetails=1&limit=25&accept-language=en`;
      const res = await fetchWithTimeout(url, 8000);
      if (res.ok) {
        const items: NominatimSearchResultItem[] = await res.json();
        if (Array.isArray(items) && items.length > 0) {
          for (const item of items) {
            pushUnique(normalizeNominatimItem(item, country));
          }
        }
      }
    } catch {
      // Proceed to fallback query
    }
  }

  // 3. Free-text fallback query if structured search returned nothing
  if (combined.length === 0) {
    const queryStr = [cleanCity, cleanState].filter(Boolean).join(', ');
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(
        queryStr
      )}&countrycodes=${country.code.toLowerCase()}&addressdetails=1&limit=20&accept-language=en`;
      const res = await fetchWithTimeout(url, 8000);
      if (res.ok) {
        const items: NominatimSearchResultItem[] = await res.json();
        if (Array.isArray(items) && items.length > 0) {
          for (const item of items) {
            pushUnique(normalizeNominatimItem(item, country));
          }
        }
      }
    } catch {
      // Nothing found
    }
  }

  if (combined.length > 0) {
    combined.sort((a, b) => (b.postalCode ? 1 : 0) - (a.postalCode ? 1 : 0));
    memoryCache.set(cacheKey, combined);
    const primarySource = combined[0].source;
    return { places: combined, source: primarySource };
  }

  return {
    places: [],
    source: 'none',
    message: `No postal codes found for ${cleanCity}, ${cleanState}, ${country.name}. Try typing the area name in the City/Area tab.`,
  };
}

