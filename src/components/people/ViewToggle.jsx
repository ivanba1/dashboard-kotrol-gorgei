import { Segmented } from 'antd';
import { AppstoreOutlined, TableOutlined } from '@ant-design/icons';

const OPTIONS = [
  { value: 'cards', icon: <AppstoreOutlined />, label: 'Карточки' },
  { value: 'table', icon: <TableOutlined />, label: 'Таблица' },
];

export default function ViewToggle({ value, onChange }) {
  return <Segmented options={OPTIONS} value={value} onChange={onChange} />;
}
