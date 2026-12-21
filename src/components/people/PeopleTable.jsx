import { Avatar, Table } from 'antd';
import GenderBadge from './GenderBadge';

const columns = [
  { title: '', dataIndex: 'avatar', width: 64, render: (src) => <Avatar src={src} /> },
  { title: 'Имя', dataIndex: 'fullName', sorter: (a, b) => a.fullName.localeCompare(b.fullName) },
  { title: 'Пол', dataIndex: 'gender', render: (g) => <GenderBadge gender={g} /> },
  { title: 'Возраст', dataIndex: 'age', sorter: (a, b) => a.age - b.age, width: 110 },
  { title: 'Страна', dataIndex: 'country' },
  { title: 'Регион', dataIndex: 'region' },
  { title: 'Email', dataIndex: 'email' },
  { title: 'Телефон', dataIndex: 'phone' },
];

export default function PeopleTable({ items, loading, onSelect }) {
  return (
    <Table
      rowKey="id" size="middle" columns={columns} dataSource={items}
      loading={false} pagination={false} scroll={{ x: 900 }}
      rowClassName="row-clickable"
      onRow={(record) => ({ onClick: () => onSelect(record) })}
    />
  );
}
