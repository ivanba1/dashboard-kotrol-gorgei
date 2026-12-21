export const DEFAULT_QUERY = { text: '', gender: 'any', country: 'any', ageOrder: 'none' };

export function applyQuery(people, query) {
  const text = query.text.trim().toLowerCase();
  const result = people.filter((p) =>
    (!text || p.fullName.toLowerCase().includes(text) || p.email.toLowerCase().includes(text)) &&
    (query.gender === 'any' || p.gender === query.gender) &&
    (query.country === 'any' || p.country === query.country)
  );
  if (query.ageOrder === 'asc') return [...result].sort((a, b) => a.age - b.age);
  if (query.ageOrder === 'desc') return [...result].sort((a, b) => b.age - a.age);
  return result;
}

export const uniqueCountries = (people) => [...new Set(people.map((p) => p.country))].sort();
