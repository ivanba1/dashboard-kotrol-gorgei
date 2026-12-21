const API_VERSION = '1.4';
const SEED = 'my-people-100';
const COUNT = 100;
const NATIONALITIES = ['us', 'ca', 'de', 'gb', 'fr', 'es'];

export const PEOPLE_API_URL =
  `https://randomuser.me/api/${API_VERSION}/?results=${COUNT}` +
  `&seed=${SEED}&nat=${NATIONALITIES.join(',')}&exc=id,nat&noinfo`;

export const toPerson = (raw) => {
  const { location: loc } = raw;
  return {
    id: raw.login.uuid,
    fullName: `${raw.name.first} ${raw.name.last}`,
    gender: raw.gender,
    age: raw.dob.age,
    email: raw.email,
    phone: raw.phone,
    mobile: raw.cell,
    country: loc.country,
    region: loc.state,
    address: `${loc.street.number} ${loc.street.name}, ${loc.city}, ${loc.state}, ${loc.postcode}, ${loc.country}`,
    registeredAt: new Date(raw.registered.date).toLocaleDateString('ru-RU'),
    avatar: raw.picture.large,
  };
};

export async function loadPeople() {
  const response = await fetch(PEOPLE_API_URL);
  if (!response.ok) throw new Error(`Ошибка запроса: ${response.status}`);
  const data = await response.json();
  if (data.error) throw new Error(data.error);
  return data.results.map(toPerson);
}