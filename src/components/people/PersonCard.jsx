import { Card, Avatar, Space, Typography } from 'antd';
import GenderBadge from './GenderBadge';

const { Text } = Typography;

export default function PersonCard({ person, onOpen }) {
  return (
    <Card hoverable className="person-card" onClick={() => onOpen(person)}>
      <Space direction="vertical" align="center" size={6} style={{ width: '100%' }}>
        <Avatar size={96} src={person.avatar} />
        <Text strong>{person.fullName}</Text>
        <Space><GenderBadge gender={person.gender} /><Text>{person.age} лет</Text></Space>
        <Text type="secondary">{person.country}, {person.region}</Text>
        <Text type="secondary" style={{ fontSize: 12 }}>{person.email}</Text>
      </Space>
    </Card>
  );
}
