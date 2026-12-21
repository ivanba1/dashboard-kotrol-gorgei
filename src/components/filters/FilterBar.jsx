import { Button, Space } from 'antd';
import { ClearOutlined, ReloadOutlined } from '@ant-design/icons';
import QueryField from './QueryField';
import GenderSelect from './GenderSelect';
import CountrySelect from './CountrySelect';
import AgeOrderSelect from './AgeOrderSelect';

export default function FilterBar({ draft, onDraftChange, countries, onSubmit, onClear, onRefresh, extra }) {
  const bind = (key) => (value) => onDraftChange({ ...draft, [key]: value });

  return (
    <Space wrap size={[12, 12]}>
      <QueryField value={draft.text} onChange={bind('text')} onSubmit={onSubmit} />
      <GenderSelect value={draft.gender} onChange={bind('gender')} />
      <CountrySelect value={draft.country} onChange={bind('country')} countries={countries} />
      <AgeOrderSelect value={draft.ageOrder} onChange={bind('ageOrder')} />
      <Button type="primary" onClick={onSubmit}>Применить</Button>
      <Button icon={<ClearOutlined />} onClick={onClear}>Сбросить</Button>
      <Button icon={<ReloadOutlined />} onClick={onRefresh} title="Обновить данные" />
      {extra}
    </Space>
  );
}
