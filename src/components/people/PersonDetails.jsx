import { Modal, Button, Avatar, Descriptions, Space, Typography } from 'antd';
import GenderBadge from './GenderBadge';

export default function PersonDetails({ person, onClose }) {
  return (
    <Modal
      open={!!person}
      onCancel={onClose}
      centered
      width={480}
      title={person?.fullName}
      footer={<Button type="primary" onClick={onClose}>Закрыть</Button>}
    >
      {person && (
        <Space direction="vertical" size={20} style={{ width: '100%' }}>
          <Space align="center" size={16}>
            <Avatar size={96} src={person.avatar} />
            <Space direction="vertical" size={4}>
              <GenderBadge gender={person.gender} />
              <Typography.Text>{person.age} лет</Typography.Text>
            </Space>
          </Space>
          <Descriptions column={1} size="small" bordered>
            <Descriptions.Item label="Email">{person.email}</Descriptions.Item>
            <Descriptions.Item label="Телефон">{person.phone}</Descriptions.Item>
            <Descriptions.Item label="Мобильный">{person.mobile}</Descriptions.Item>
            <Descriptions.Item label="Адрес">{person.address}</Descriptions.Item>
            <Descriptions.Item label="Регистрация">{person.registeredAt}</Descriptions.Item>
          </Descriptions>
        </Space>
      )}
    </Modal>
  );
}