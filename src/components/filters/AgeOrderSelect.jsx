import { Select } from 'antd';

const OPTIONS = [
  { value: 'none', label: 'Возраст: без сортировки' },
  { value: 'asc', label: 'Возраст: по возрастанию' },
  { value: 'desc', label: 'Возраст: по убыванию' },
];

export default function AgeOrderSelect({ value, onChange }) {
  return <Select style={{ width: 210 }} value={value} onChange={onChange} options={OPTIONS} />;
}
