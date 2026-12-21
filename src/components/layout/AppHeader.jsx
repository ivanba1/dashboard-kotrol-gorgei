import { Badge } from 'antd';
import { TeamOutlined } from '@ant-design/icons';

export default function AppHeader({ total }) {
  return (
    <header className="app-header" style={{ height: 64 }}>
      <h1><TeamOutlined />Users</h1>
      <Badge count={`Найдено: ${total}`} color="#4f46e5" />
    </header>
  );
}
