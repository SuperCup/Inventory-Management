import { Table, Form, Select, Input, Card, Descriptions, Button } from 'antd'
import { useSearchParams } from 'react-router-dom'
import { eventTrace, EVENT_CODES, PLATFORM_OPTIONS, PROJECT_FILTER_OPTIONS } from '../../data/mock'
import { fmtAmount, fmtDateTime } from '../../utils/format'
import { useState, useMemo } from 'react'
import type { ColumnsType } from 'antd/es/table'

// 备注中高亮项目号(SG-26xxxx)与活动ID(act_xxx)
function RemarkWithHighlight({ text }: { text: string }) {
  const parts = text.split(/(SG-\d+|act_\w+)/g)
  return (
    <span>
      {parts.map((p, i) =>
        /^SG-\d+$|^act_\w+$/.test(p) ? (
          <span key={i} style={{ color: '#1890ff', fontWeight: 500 }}>{p}</span>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </span>
  )
}

export default function EventTrace() {
  const [params] = useSearchParams()
  const traceIdFilter = params.get('traceId') || undefined
  const [selected, setSelected] = useState<(typeof eventTrace)[0] | null>(null)
  const [filters, setFilters] = useState<{ platform?: string; sourceProject?: string; targetProject?: string }>({})

  const filteredData = useMemo(() => {
    let data = eventTrace
    if (traceIdFilter) data = data.filter((e) => e.traceId === traceIdFilter)
    if (filters.platform) data = data.filter((e) => e.platform === filters.platform)
    if (filters.sourceProject) data = data.filter((e) => e.sourceProject === filters.sourceProject)
    if (filters.targetProject) data = data.filter((e) => e.targetProject === filters.targetProject)
    return data
  }, [traceIdFilter, filters.platform, filters.sourceProject, filters.targetProject])

  const columns: ColumnsType<(typeof eventTrace)[0]> = [
    { title: 'Trace ID', dataIndex: 'traceId', key: 'traceId', width: 90, ellipsis: true },
    { title: '事件类型', dataIndex: 'eventCode', key: 'eventCode', width: 140, render: (c) => EVENT_CODES[c as keyof typeof EVENT_CODES] || c },
    { title: '操作时间', dataIndex: 'eventTime', key: 'eventTime', width: 165, render: (v) => fmtDateTime(v) },
    { title: '操作人', dataIndex: 'operatorName', key: 'operatorName', width: 75 },
    { title: '活动ID', dataIndex: 'activityId', key: 'activityId', width: 90, render: (v) => <span style={{ color: '#1890ff', fontWeight: 500 }}>{v}</span> },
    { title: '平台', dataIndex: 'platform', key: 'platform', width: 85 },
    { title: '源项目', dataIndex: 'sourceProject', key: 'sourceProject', width: 100, render: (v) => v ? <span style={{ color: '#1890ff', fontWeight: 500 }}>{v}</span> : '无' },
    { title: '变更后项目', dataIndex: 'targetProject', key: 'targetProject', width: 110, render: (v) => v ? <span style={{ color: '#1890ff', fontWeight: 500 }}>{v}</span> : '无' },
    { title: '变动金额', dataIndex: 'changeAmount', key: 'changeAmount', width: 120, render: (v) => {
      if (v == null) return '-'
      const n = Number(v)
      const s = (n >= 0 ? '+' : '') + fmtAmount(n)
      if (n > 0) return <span style={{ color: '#cf1322' }}>{s}</span>
      return <span style={{ color: '#389e0d' }}>{s}</span>
    }},
    { title: '备注', dataIndex: 'remark', key: 'remark', ellipsis: true, render: (v) => <RemarkWithHighlight text={v} /> },
    { title: '操作', key: 'action', width: 70, render: (_, r) => <a onClick={() => setSelected(r)}>详情</a> },
  ]

  return (
    <div>
      <h2 style={{ marginBottom: 16 }}>修改记录</h2>
      <Card size="small" style={{ marginBottom: 16 }}>
        新建活动、绑定项目、修改活动关键基本信息（id等）、活动绑定项目变更等操作会在该页面记录，以便追溯项目对应的账单变更来源；
      </Card>
      <Form layout="inline" style={{ marginBottom: 16 }}>
        <Form.Item name="platform" label="平台">
          <Select
            style={{ width: 115 }}
            allowClear
            placeholder="全部"
            options={[...PLATFORM_OPTIONS]}
            onChange={(v) => setFilters((f) => ({ ...f, platform: v ?? undefined }))}
          />
        </Form.Item>
        <Form.Item name="sourceProject" label="源项目">
          <Select
            style={{ width: 130 }}
            allowClear
            placeholder="全部"
            options={[...PROJECT_FILTER_OPTIONS]}
            onChange={(v) => setFilters((f) => ({ ...f, sourceProject: v ?? undefined }))}
          />
        </Form.Item>
        <Form.Item name="targetProject" label="变更后项目">
          <Select
            style={{ width: 130 }}
            allowClear
            placeholder="全部"
            options={[...PROJECT_FILTER_OPTIONS]}
            onChange={(v) => setFilters((f) => ({ ...f, targetProject: v ?? undefined }))}
          />
        </Form.Item>
        <Form.Item name="eventCode" label="事件类型">
          <Select style={{ width: 170 }} allowClear placeholder="全部" options={Object.entries(EVENT_CODES).map(([k, v]) => ({ value: k, label: v }))} />
        </Form.Item>
        <Form.Item name="operator" label="操作人">
          <Input placeholder="操作人" style={{ width: 95 }} />
        </Form.Item>
        <Form.Item>
          <Button type="primary">查询</Button>
        </Form.Item>
      </Form>
      <Table
        columns={columns}
        dataSource={filteredData}
        rowKey="traceId"
        pagination={{ pageSize: 10 }}
        scroll={{ x: 1200 }}
      />

      {selected && (
        <Card title="详情" style={{ marginTop: 24 }} extra={<a onClick={() => setSelected(null)}>关闭</a>}>
          <Descriptions column={1} bordered size="small">
            <Descriptions.Item label="Trace ID">{selected.traceId}</Descriptions.Item>
            <Descriptions.Item label="事件类型">{EVENT_CODES[selected.eventCode as keyof typeof EVENT_CODES] || selected.eventCode}</Descriptions.Item>
            <Descriptions.Item label="操作时间">{fmtDateTime(selected.eventTime)}</Descriptions.Item>
            <Descriptions.Item label="操作人">{selected.operatorName}</Descriptions.Item>
            <Descriptions.Item label="活动ID"><span style={{ color: '#1890ff', fontWeight: 500 }}>{(selected as { activityId?: string }).activityId}</span></Descriptions.Item>
            <Descriptions.Item label="平台">{selected.platform}</Descriptions.Item>
            <Descriptions.Item label="源项目">{(selected as { sourceProject?: string | null }).sourceProject ? <span style={{ color: '#1890ff', fontWeight: 500 }}>{(selected as { sourceProject: string }).sourceProject}</span> : '无'}</Descriptions.Item>
            <Descriptions.Item label="变更后项目">{(selected as { targetProject?: string | null }).targetProject ? <span style={{ color: '#1890ff', fontWeight: 500 }}>{(selected as { targetProject: string }).targetProject}</span> : '无'}</Descriptions.Item>
            <Descriptions.Item label="变动金额">
              {(selected as { changeAmount?: number | null }).changeAmount != null ? (
                (() => {
                  const amt = (selected as { changeAmount: number }).changeAmount
                  const s = (amt >= 0 ? '+' : '') + fmtAmount(amt)
                  return amt > 0 ? <span style={{ color: '#cf1322' }}>{s}</span> : <span style={{ color: '#389e0d' }}>{s}</span>
                })()
              ) : '-'}
            </Descriptions.Item>
            <Descriptions.Item label="备注"><RemarkWithHighlight text={selected.remark} /></Descriptions.Item>
          </Descriptions>
        </Card>
      )}
    </div>
  )
}
