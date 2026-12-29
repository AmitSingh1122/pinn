export interface DetectedLocationResult {
  pincode: string | null;
  city?: string;
  locality?: string;
  district?: string;
  state?: string;
  country?: string;
  countryCode?: string;
  source: 'gps' | 'ip' | 'none';
  latitude?: number;
  longitude?: number;
  accuracy?: number;
  error?: string;
  permissionDenied?: boolean;
  isOutsideIndia?: boolean;
}

const INDIAN_PIN_REGEX = /\b([1-9][0-9]{5})\b/;

function extractIndianPincode(raw?: string | null): string | null {
  if (!raw) return null;
  const cleaned = raw.replace(/\s+/g, '');
  if (/^[1-9][0-9]{5}$/.test(cleaned)) {
    return cleaned;
  }
  const match = raw.match(INDIAN_PIN_REGEX);
  return match ? match[1] : null;
}

async function fetchWithTimeout(url: string, timeoutMs = 6000): Promise<Response> {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { signal: controller.signal });
  } finally {
    clearTimeout(id);
  }
}

interface BigDataCloudResponse {
  latitude?: number;
  longitude?: number;
  countryCode?: string;
  countryName?: string;
  principalSubdivision?: string;
  city?: string;
  locality?: string;
  postcode?: string;
  localityInfo?: {
    administrative?: Array<{ name?: string; adminLevel?: number }>;
    informative?: Array<{ name?: string }>;
  };
}

interface NominatimResponse {
  address?: {
    postcode?: string;
    suburb?: string;
    neighbourhood?: string;
    village?: string;
    town?: string;
    city?: string;
    county?: string;
    state_district?: string;
    state?: string;
    country?: string;
    country_code?: string;
  };
  display_name?: string;
}

interface IpApiResponse {
  postal?: string;
  city?: string;
  region?: string;
  country_name?: string;
  country_code?: string;
  latitude?: number;
  longitude?: number;
}

/**
 * Reverse geocodes GPS latitude & longitude using free CORS-enabled services
 * (BigDataCloud + OpenStreetMap Nominatim fallback) to obtain an exact 6-digit Indian PIN code.
 */
export async function reverseGeocodeCoords(
  lat: number,
  lon: number,
  accuracy?: number
): Promise<DetectedLocationResult> {
  let bestPartial: DetectedLocationResult | null = null;

  // 1. Try OpenStreetMap Nominatim first for exact street-level Indian postcode accuracy
  try {
    const nomRes = await fetchWithTimeout(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}&zoom=18&addressdetails=1&accept-language=en`,
      6500
    );
    if (nomRes.ok) {
      const data: NominatimResponse = await nomRes.json();
      const addr = data.address || {};
      const countryCode = addr.country_code?.toUpperCase();
      const pin = extractIndianPincode(addr.postcode);
      const locality =
        addr.neighbourhood || addr.suburb || addr.village || addr.town || addr.city;
      const district = addr.state_district || addr.county || addr.city;

      if (countryCode && countryCode !== 'IN') {
        return {
          pincode: null,
          city: addr.city || addr.town || addr.village,
          locality,
          district,
          state: addr.state,
          country: addr.country,
          countryCode,
          source: 'gps',
          latitude: lat,
          longitude: lon,
          accuracy,
          isOutsideIndia: true,
        };
      }

      if (pin) {
        return {
          pincode: pin,
          city: addr.city || addr.town || addr.village,
          locality,
          district,
          state: addr.state,
          country: addr.country || 'India',
          countryCode: countryCode || 'IN',
          source: 'gps',
          latitude: lat,
          longitude: lon,
          accuracy,
        };
      }

      bestPartial = {
        pincode: null,
        city: addr.city || addr.town || addr.village,
        locality,
        district,
        state: addr.state,
        country: addr.country || 'India',
        countryCode: countryCode || 'IN',
        source: 'gps',
        latitude: lat,
        longitude: lon,
        accuracy,
      };
    }
  } catch {
    // Fallback to BigDataCloud
  }

  // 2. Try BigDataCloud client-side reverse geocode
  try {
    const bdcRes = await fetchWithTimeout(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lon)}&localityLanguage=en`,
      6000
    );
    if (bdcRes.ok) {
      const data: BigDataCloudResponse = await bdcRes.json();
      const countryCode = data.countryCode?.toUpperCase();
      const pin = extractIndianPincode(data.postcode);
      const districtAdmin = data.localityInfo?.administrative?.find(
        (a) => a.adminLevel === 5 || a.adminLevel === 6
      )?.name;

      if (countryCode && countryCode !== 'IN') {
        return {
          pincode: null,
          city: data.city,
          locality: data.locality,
          district: districtAdmin || data.city,
          state: data.principalSubdivision,
          country: data.countryName,
          countryCode,
          source: 'gps',
          latitude: lat,
          longitude: lon,
          accuracy,
          isOutsideIndia: true,
        };
      }

      if (pin) {
        return {
          pincode: pin,
          city: data.city || bestPartial?.city,
          locality: data.locality || bestPartial?.locality,
          district: districtAdmin || data.city || bestPartial?.district,
          state: data.principalSubdivision || bestPartial?.state,
          country: data.countryName || 'India',
          countryCode: countryCode || 'IN',
          source: 'gps',
          latitude: lat,
          longitude: lon,
          accuracy,
        };
      }

      if (!bestPartial) {
        bestPartial = {
          pincode: null,
          city: data.city,
          locality: data.locality,
          district: districtAdmin || data.city,
          state: data.principalSubdivision,
          country: data.countryName || 'India',
          countryCode: countryCode || 'IN',
          source: 'gps',
          latitude: lat,
          longitude: lon,
          accuracy,
        };
      }
    }
  } catch {
    // Both failed
  }

  return (
    bestPartial || {
      pincode: null,
      source: 'gps',
      latitude: lat,
      longitude: lon,
      accuracy,
      error: 'Unable to determine PIN code from GPS coordinates.',
    }
  );
}

/**
 * Fallback approximate location detection via IP address (no GPS permission required).
 */
export async function detectLocationByIp(): Promise<DetectedLocationResult> {
  // 1. Try BigDataCloud IP geolocation
  try {
    const res = await fetchWithTimeout(
      'https://api.bigdatacloud.net/data/reverse-geocode-client?localityLanguage=en',
      5000
    );
    if (res.ok) {
      const data: BigDataCloudResponse = await res.json();
      const countryCode = data.countryCode?.toUpperCase();
      const pin = extractIndianPincode(data.postcode);
      const districtAdmin = data.localityInfo?.administrative?.find(
        (a) => a.adminLevel === 5 || a.adminLevel === 6
      )?.name;

      if (countryCode && countryCode !== 'IN') {
        return {
          pincode: null,
          city: data.city,
          locality: data.locality,
          district: districtAdmin || data.city,
          state: data.principalSubdivision,
          country: data.countryName,
          countryCode,
          source: 'ip',
          latitude: data.latitude,
          longitude: data.longitude,
          isOutsideIndia: true,
        };
      }

      if (pin || data.city || data.locality) {
        return {
          pincode: pin,
          city: data.city,
          locality: data.locality,
          district: districtAdmin || data.city,
          state: data.principalSubdivision,
          country: data.countryName || 'India',
          countryCode: countryCode || 'IN',
          source: 'ip',
          latitude: data.latitude,
          longitude: data.longitude,
        };
      }
    }
  } catch {
    // Try secondary IP API
  }

  // 2. Try ipapi.co fallback
  try {
    const res = await fetchWithTimeout('https://ipapi.co/json/', 5000);
    if (res.ok) {
      const data: IpApiResponse = await res.json();
      const countryCode = data.country_code?.toUpperCase();
      const pin = extractIndianPincode(data.postal);

      if (countryCode && countryCode !== 'IN') {
        return {
          pincode: null,
          city: data.city,
          state: data.region,
          country: data.country_name,
          countryCode,
          source: 'ip',
          latitude: data.latitude,
          longitude: data.longitude,
          isOutsideIndia: true,
        };
      }

      return {
        pincode: pin,
        city: data.city,
        district: data.city,
        state: data.region,
        country: data.country_name || 'India',
        countryCode: countryCode || 'IN',
        source: 'ip',
        latitude: data.latitude,
        longitude: data.longitude,
      };
    }
  } catch {
    // IP lookup failed
  }

  return {
    pincode: null,
    source: 'none',
    error: 'Could not detect location automatically.',
  };
}

/**
 * Checks current geolocation permission state if supported by the browser.
 */
export async function getGeolocationPermissionState(): Promise<'granted' | 'denied' | 'prompt' | 'unknown'> {
  if (typeof navigator === 'undefined' || !navigator.geolocation) {
    return 'unknown';
  }
  try {
    if (navigator.permissions && navigator.permissions.query) {
      const status = await navigator.permissions.query({ name: 'geolocation' as PermissionName });
      return status.state;
    }
  } catch {
    // Some mobile browsers (e.g. older Safari) don't support permissions.query for geolocation
  }
  return 'unknown';
}

/**
 * Requests browser GPS coordinates and resolves to an Indian PIN code.
 */
export function getGpsCoordinates(options?: {
  highAccuracy?: boolean;
  timeoutMs?: number;
}): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      reject(new Error('Geolocation not supported'));
      return;
    }
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: options?.highAccuracy ?? true,
      timeout: options?.timeoutMs ?? 10000,
      maximumAge: 60000,
    });
  });
}

/**
 * Detects user location using browser GPS first (exact mobile location).
 */
export async function detectLocationByGps(): Promise<DetectedLocationResult> {
  try {
    const position = await getGpsCoordinates({ highAccuracy: true, timeoutMs: 10000 });
    return await reverseGeocodeCoords(
      position.coords.latitude,
      position.coords.longitude,
      position.coords.accuracy
    );
  } catch (err) {
    const geoErr = err as GeolocationPositionError | undefined;
    const permissionDenied = geoErr?.code === 1;
    let errorMsg = 'Unable to get GPS location.';
    if (geoErr?.code === 1) {
      errorMsg = 'Location permission denied.';
    } else if (geoErr?.code === 2) {
      errorMsg = 'GPS location unavailable.';
    } else if (geoErr?.code === 3) {
      errorMsg = 'Location request timed out.';
    }
    return {
      pincode: null,
      source: 'none',
      permissionDenied,
      error: errorMsg,
    };
  }
}
