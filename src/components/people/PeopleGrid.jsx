import { Row, Col } from 'antd';
import PersonCard from './PersonCard';

export default function PeopleGrid({ items, onSelect }) {
  return (
    <Row gutter={[16, 16]}>
      {items.map((p) => (
        <Col key={p.id} xs={24} sm={12} md={8} xl={6}>
          <PersonCard person={p} onOpen={onSelect} />
        </Col>
      ))}
    </Row>
  );
}
