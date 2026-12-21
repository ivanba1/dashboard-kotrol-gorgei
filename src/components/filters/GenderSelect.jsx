import { Select } from 'antd';

const OPTIONS = [
  { value: 'any', label: 'Пол: любой' },
  { value: 'male', label: 'Мужчина' },
  { value: 'female', label: 'Женщина' },
];

export default function GenderSelect({ value, onChange }) {
  return <Select style={{ width: 150 }} value={value} onChange={onChange} options={OPTIONS} />;
}
