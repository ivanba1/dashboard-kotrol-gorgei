import { Tag } from 'antd';

export default function GenderBadge({ gender }) {
  return gender === 'female'
    ? <Tag color="magenta">Женщина</Tag>
    : <Tag color="geekblue">Мужчина</Tag>;
}
