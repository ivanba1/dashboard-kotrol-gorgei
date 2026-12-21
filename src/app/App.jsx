import { useMemo, useState } from 'react';
import { Empty, Spin } from 'antd';
import {usePeople, useStoredState, DEFAULT_QUERY, applyQuery, uniqueCountries,AppHeader, FilterBar, ErrorBanner, Pager, ViewToggle, PeopleGrid, PeopleTable, PersonDetails,} from '../imports';

export default function App() {
  const { people, loading, error, refresh } = usePeople()
  const [draft, setDraft] = useState(DEFAULT_QUERY)
  const [query, setQuery] = useState(DEFAULT_QUERY)
  const [paging, setPaging] = useState({ page: 1, size: 12 })
  const [viewMode, setViewMode] = useStoredState('people:view', 'cards')
  const [active, setActive] = useState(null)

  const countries = useMemo(() => uniqueCountries(people), [people])
  const visible = useMemo(() => applyQuery(people, query), [people, query])
  const pageItems = visible.slice((paging.page - 1) * paging.size, paging.page * paging.size)

  const submit = () => { setQuery(draft); setPaging((p) => ({ ...p, page: 1 })); }
  const clear = () => { setDraft(DEFAULT_QUERY); setQuery(DEFAULT_QUERY); setPaging((p) => ({ ...p, page: 1 })); }

  return (
    <>
      <AppHeader total={visible.length} />
      <main className="page">
        <div className="toolbar">
          <FilterBar
            draft={draft} onDraftChange={setDraft} countries={countries}
            onSubmit={submit} onClear={clear} onRefresh={refresh}
            extra={<ViewToggle value={viewMode} onChange={setViewMode} />}
          />
        </div>

        {error && <ErrorBanner message={error} onRetry={refresh} />}

        <Spin spinning={loading}>
          {!loading && !error && visible.length === 0 && <Empty description="Ничего не найдено" />}
          {viewMode === 'cards'
            ? <PeopleGrid items={pageItems} onSelect={setActive} />
            : <PeopleTable items={pageItems} loading={loading} onSelect={setActive} />}
        </Spin>

        <Pager
          page={paging.page} size={paging.size} total={visible.length}
          onChange={(page, size) => setPaging({ page, size })}
        />
        <PersonDetails person={active} onClose={() => setActive(null)} />
      </main>
    </>
  )
}
