import { PostOffice, ApiPincodeResponseItem } from '../types';
import { CURATED_POST_OFFICES } from '../data/curatedPincodes';

// In-memory cache
const memoryCache = new Map<string, PostOffice[]>();

/**
 * Searches by 6-digit PIN code
 */
export async function searchByPincode(pincode: string): Promise<{ data: PostOffice[]; source: 'api' | 'local' | 'cache'; message?: string }> {
  const cleanPin = pincode.trim();
  const cacheKey = `pin_${cleanPin}`;

  if (memoryCache.has(cacheKey)) {
    return { data: memoryCache.get(cacheKey)!, source: 'cache' };
  }

  // Check localStorage cache
  try {
    const localSaved = localStorage.getItem(`pincode_cache_${cleanPin}`);
    if (localSaved) {
      const parsed = JSON.parse(localSaved) as PostOffice[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        memoryCache.set(cacheKey, parsed);
        return { data: parsed, source: 'cache' };
      }
    }
  } catch (e) {
    console.warn('Local storage cache error', e);
  }

  // Fetch from official India Post API
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6500);

    const response = await fetch(`https://api.postalpincode.in/pincode/${cleanPin}`, {
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (response.ok) {
      const result: ApiPincodeResponseItem[] = await response.json();
      if (Array.isArray(result) && result[0]) {
        const item = result[0];
        if (item.Status === 'Success' && Array.isArray(item.PostOffice) && item.PostOffice.length > 0) {
          // Store in cache
          memoryCache.set(cacheKey, item.PostOffice);
          try {
            localStorage.setItem(`pincode_cache_${cleanPin}`, JSON.stringify(item.PostOffice));
          } catch {
            // Ignore quota errors
          }
          return { data: item.PostOffice, source: 'api' };
        } else if (item.Status === 'Error') {
          // Fallback to check if curated data has this
          const localMatches = CURATED_POST_OFFICES.filter((po) => po.Pincode === cleanPin);
          if (localMatches.length > 0) {
            return { data: localMatches, source: 'local' };
          }
          return { data: [], source: 'api', message: item.Message || 'No post offices found for this PIN code.' };
        }
      }
    }
  } catch (err) {
    console.warn('Postal API network error or timeout, checking local database:', err);
  }

  // Fallback to curated dataset
  const localMatches = CURATED_POST_OFFICES.filter((po) => po.Pincode === cleanPin);
  if (localMatches.length > 0) {
    return { data: localMatches, source: 'local' };
  }

  return {
    data: [],
    source: 'local',
    message: 'Could not fetch details. Please check the 6-digit PIN or verify internet connection.',
  };
}

/**
 * Searches by Post Office name, locality, city or branch
 */
export async function searchByOfficeName(nameQuery: string): Promise<{ data: PostOffice[]; source: 'api' | 'local' | 'cache'; message?: string }> {
  const query = nameQuery.trim().toLowerCase();
  const cacheKey = `office_${query}`;

  if (memoryCache.has(cacheKey)) {
    return { data: memoryCache.get(cacheKey)!, source: 'cache' };
  }

  // Pre-filter local curated post offices first to guarantee matches
  const localMatches = CURATED_POST_OFFICES.filter((po) => {
    return (
      po.Name.toLowerCase().includes(query) ||
      po.District.toLowerCase().includes(query) ||
      po.State.toLowerCase().includes(query) ||
      (po.Block && po.Block.toLowerCase().includes(query))
    );
  });

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6500);

    const response = await fetch(`https://api.postalpincode.in/postoffice/${encodeURIComponent(nameQuery.trim())}`, {
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (response.ok) {
      const result: ApiPincodeResponseItem[] = await response.json();
      if (Array.isArray(result) && result[0]) {
        const item = result[0];
        if (item.Status === 'Success' && Array.isArray(item.PostOffice) && item.PostOffice.length > 0) {
          // Merge with unique local matches if any
          const seen = new Set<string>();
          const combined: PostOffice[] = [];

          for (const po of item.PostOffice) {
            const key = `${po.Name}_${po.Pincode}`;
            if (!seen.has(key)) {
              seen.add(key);
              combined.push(po);
            }
          }

          for (const po of localMatches) {
            const key = `${po.Name}_${po.Pincode}`;
            if (!seen.has(key)) {
              seen.add(key);
              combined.push(po);
            }
          }

          memoryCache.set(cacheKey, combined);
          return { data: combined, source: 'api' };
        }
      }
    }
  } catch (err) {
    console.warn('Postal API office lookup error, using local fallback:', err);
  }

  if (localMatches.length > 0) {
    return { data: localMatches, source: 'local' };
  }

  return {
    data: [],
    source: 'local',
    message: `No post offices found matching "${nameQuery}". Try searching by nearby landmark, district or 6-digit PIN.`,
  };
}

/**
 * Fetches all post offices for a selected District with intelligent fallbacks
 */
export async function fetchOfficesByDistrict(
  districtName: string,
  stateName?: string
): Promise<{ data: PostOffice[]; source: 'api' | 'local' | 'cache'; message?: string }> {
  const cleanDistrict = districtName.replace(/\s*\([^)]*\)/g, '').trim();
  const cacheKey = `district_${cleanDistrict.toLowerCase()}`;

  if (memoryCache.has(cacheKey)) {
    return { data: memoryCache.get(cacheKey)!, source: 'cache' };
  }

  // Pre-filter curated database
  const localDistrictMatches = CURATED_POST_OFFICES.filter((po) => {
    const matchDist = po.District.toLowerCase().includes(cleanDistrict.toLowerCase()) ||
      cleanDistrict.toLowerCase().includes(po.District.toLowerCase());
    if (stateName) {
      return matchDist && po.State.toLowerCase() === stateName.toLowerCase();
    }
    return matchDist;
  });

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 7000);

    const response = await fetch(`https://api.postalpincode.in/postoffice/${encodeURIComponent(cleanDistrict)}`, {
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (response.ok) {
      const result: ApiPincodeResponseItem[] = await response.json();
      if (Array.isArray(result) && result[0]) {
        const item = result[0];
        if (item.Status === 'Success' && Array.isArray(item.PostOffice) && item.PostOffice.length > 0) {
          // If stateName is supplied, prioritize offices from that State
          let list = item.PostOffice;
          if (stateName) {
            const stateFiltered = list.filter((p) => p.State.toLowerCase() === stateName.toLowerCase());
            if (stateFiltered.length > 0) {
              list = stateFiltered;
            }
          }

          // Combine with local matches
          const seen = new Set<string>();
          const combined: PostOffice[] = [];
          for (const po of list) {
            const key = `${po.Name}_${po.Pincode}`;
            if (!seen.has(key)) {
              seen.add(key);
              combined.push(po);
            }
          }
          for (const po of localDistrictMatches) {
            const key = `${po.Name}_${po.Pincode}`;
            if (!seen.has(key)) {
              seen.add(key);
              combined.push(po);
            }
          }

          memoryCache.set(cacheKey, combined);
          return { data: combined, source: 'api' };
        }
      }
    }
  } catch (err) {
    console.warn('District fetch API error, checking local dataset:', err);
  }

  if (localDistrictMatches.length > 0) {
    memoryCache.set(cacheKey, localDistrictMatches);
    return { data: localDistrictMatches, source: 'local' };
  }

  return {
    data: [],
    source: 'local',
    message: `No post offices found for district "${districtName}".`,
  };
}

