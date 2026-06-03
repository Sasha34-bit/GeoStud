const parseNumber = (value: string | undefined) => {
  if (!value) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

const parseInteger = (value: string | undefined, fallback: number) => {
  const parsed = Number.parseInt(value ?? "", 10);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const DEFAULT_COLLEGE_LOCATION = {
  lat: 43.249076,
  lon: 76.862955,
};

export const COLLEGE_LOCATION = (() => {
  const lat = parseNumber(process.env.NEXT_PUBLIC_COLLEGE_LAT);
  const lon = parseNumber(process.env.NEXT_PUBLIC_COLLEGE_LON);

  if (lat == null || lon == null) {
    return DEFAULT_COLLEGE_LOCATION;
  }

  return { lat, lon };
})();

export const CLASS_START_HOUR = parseInteger(process.env.NEXT_PUBLIC_CLASS_START_HOUR, 8);
export const CLASS_START_MINUTE = parseInteger(process.env.NEXT_PUBLIC_CLASS_START_MINUTE, 0);
