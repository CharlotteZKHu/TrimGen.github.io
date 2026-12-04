/** Countries served through authorized distributors (from the previous site). */
export const regions: { name: string; countries: string[] }[] = [
  { name: 'North America', countries: ['United States', 'Canada'] },
  { name: 'Asia', countries: ['China', 'Hong Kong', 'India', 'Japan', 'Korea', 'Macau', 'Singapore', 'Taiwan'] },
  {
    name: 'Europe',
    countries: ['Belgium', 'Bosnia and Herzegovina', 'Croatia', 'Czech Republic', 'France', 'Germany', 'Hungary', 'Italy', 'Luxembourg', 'Netherlands', 'Norway', 'Sweden'],
  },
  { name: 'Other regions', countries: ['Lebanon', 'Saudi Arabia', 'South Africa', 'Turkey'] },
];

export const countryCount = regions.reduce((n, r) => n + r.countries.length, 0);
