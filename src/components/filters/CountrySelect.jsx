import { Select } from 'antd';

export default function CountrySelect({ value, onChange, countries }) {
  const options = [{ value: 'any', label: 'Страна: любая' }, ...countries.map((c) => ({ value: c, label: c }))];
  return <Select showSearch style={{ width: 190 }} value={value} onChange={onChange} options={options} />;
}
