import { Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

export default function QueryField({ value, onChange, onSubmit }) {
  return (
    <Input
      allowClear style={{ width: 260 }} prefix={<SearchOutlined />}
      placeholder="Поиск по имени или email..."
      value={value} onChange={(e) => onChange(e.target.value)} onPressEnter={onSubmit}
    />
  );
}
