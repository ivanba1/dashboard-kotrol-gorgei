import { Pagination } from 'antd';

export default function Pager({ page, size, total, onChange }) {
  return (
    <Pagination
      style={{ marginTop: 24, textAlign: 'center' }}
      current={page} pageSize={size} total={total}
      pageSizeOptions={[6, 12, 24]} showSizeChanger
      showTotal={(t) => `Всего: ${t}`}
      onChange={onChange}
    />
  );
}
