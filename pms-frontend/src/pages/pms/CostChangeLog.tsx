import { Table, Form, Select, Card, Row, Col, Button, Tag, Checkbox, Tooltip } from 'antd'
import { DownloadOutlined, ReloadOutlined } from '@ant-design/icons'
import { costChangeLogs, type CostChangeLogRow, customerOptions, PROJECT_FILTER_OPTIONS, PLATFORM_OPTIONS } from '../../data/mock'
import { fmtAmount, fmtPeriod, fmtDateTime } from '../../utils/format'
import { useState, useMemo } from 'react'
import type { ColumnsType } from 'antd/es/table'

const STATUS_OPTIONS = [
  { value: 'changed', label: '有变动' },
  { value: 'abnormal', label: '异常' },
]

const COST_MONTH_OPTIONS = [
  { value: '202601', label: '2026-01' },
  { value: '202512', label: '2025-12' },
]

export default function CostChangeLog() {
  const [filters, setFilters] = useState<{ costMonth?: string; platform?: string; customer?: string; project?: string; status?: string; latestOnly?: boolean }>({})

  const filteredData = useMemo(() => {
    let data = costChangeLogs
    if (filters.costMonth) data = data.filter((r) => r.costMonth === filters.costMonth)
    if (filters.platform) data = data.filter((r) => r.platform === filters.platform)
    if (filters.customer) data = data.filter((r) => r.customer === filters.customer)
    if (filters.project) data = data.filter((r) => r.project === filters.project)
    if (filters.status) data = data.filter((r) => r.status === filters.status)
    if (filters.latestOnly) {
      const latestByKey = new Map<string, CostChangeLogRow>()
      for (const r of data) {
        const key = `${r.costMonth}|${r.project}|${r.platform}|${r.customer}|${r.product}`
        const existing = latestByKey.get(key)
        if (!existing || r.createdAt > existing.createdAt) latestByKey.set(key, r)
      }
      data = Array.from(latestByKey.values()).sort((a, b) => a.createdAt.localeCompare(b.createdAt))
    }
    return data
  }, [filters])

  const columns: ColumnsType<CostChangeLogRow> = [
    { title: '创建时间', dataIndex: 'createdAt', key: 'createdAt', width: 165, render: (v) => fmtDateTime(v) },
    {
      title: <Tooltip title="账单成本产生的月份">成本发生月份</Tooltip>,
      dataIndex: 'costMonth',
      key: 'costMonth',
      width: 120,
      render: (v) => fmtPeriod(v),
    },
    { title: '应入库存周期', dataIndex: 'expectedArchiveCycle', key: 'expectedArchiveCycle', width: 120, render: (v) => fmtPeriod(v) },
    { title: '实入库存周期', dataIndex: 'actualArchiveCycle', key: 'actualArchiveCycle', width: 120, render: (v) => fmtPeriod(v) },
    { title: '项目', dataIndex: 'project', key: 'project', width: 110 },
    { title: '客户', dataIndex: 'customer', key: 'customer', width: 120 },
    { title: '产品', dataIndex: 'product', key: 'product', width: 180 },
    { title: '平台', dataIndex: 'platform', key: 'platform', width: 95 },
    { title: '项目状态', dataIndex: 'projectStatus', key: 'projectStatus', width: 95, render: (v) => v === 'closed' ? '已关闭' : '未关闭' },
    { title: '入账时系统记录的平台成本', dataIndex: 'systemRecorded', key: 'systemRecorded', width: 180, render: (v) => fmtAmount(v) },
    { title: '平台推送的累计成本', dataIndex: 'platformPushed', key: 'platformPushed', width: 150, render: (v) => v != null ? fmtAmount(v) : '-' },
    {
      title: '差额',
      dataIndex: 'diff',
      key: 'diff',
      width: 120,
      render: (v, r) => {
        if (r.status === 'abnormal') return <Tag color="orange">异常</Tag>
        if (v == null) return '-'
        const color = v > 0 ? '#cf1322' : v < 0 ? '#389e0d' : undefined
        return <span style={{ color }}>{(v >= 0 ? '+' : '') + fmtAmount(v)}</span>
      },
    },
    { title: '状态', dataIndex: 'status', key: 'status', width: 90, render: (v) => <Tag color={v === 'abnormal' ? 'orange' : 'blue'}>{v === 'abnormal' ? '异常' : '有变动'}</Tag> },
    { title: '异常说明', dataIndex: 'abnormalReason', key: 'abnormalReason', width: 180, render: (v) => v || '-' },
  ]

  return (
    <div>
      <h2 style={{ marginBottom: 16 }}>成本变更日志</h2>
      <Card size="small" style={{ marginBottom: 16 }}>
        <p style={{ marginBottom: 12, color: '#666' }}>
          <strong>统计逻辑：</strong>平台推送的累计成本 − 入账时系统记录的平台成本；差额=0 表示无变动不记录，差额≠0 则新增一条成本变更日志。
          <br />
          <strong>异常说明：</strong>入账成本有记录、后续推送无记录时，若项目已关闭表示无变动；若项目未关闭需提示异常，业务平台排查未推送原因。
          <br />
          <strong>周期说明：</strong>成本发生月份（账单成本产生的月份）；应入库存周期=成本发生月份+1；实入库存周期=成本发生月份+2。
        </p>
        <Row gutter={[16, 12]} align="middle">
          <Col>
            <Checkbox checked={!!filters.latestOnly} onChange={(e) => setFilters((f) => ({ ...f, latestOnly: e.target.checked || undefined }))}>
              仅查看同周期最新记录
            </Checkbox>
          </Col>
          <Col><Form.Item label="成本发生月份" style={{ marginBottom: 0 }}><Select style={{ width: 120 }} allowClear placeholder="全部" options={COST_MONTH_OPTIONS} value={filters.costMonth} onChange={(v) => setFilters((f) => ({ ...f, costMonth: v ?? undefined }))} /></Form.Item></Col>
          <Col><Form.Item label="平台" style={{ marginBottom: 0 }}><Select style={{ width: 120 }} allowClear placeholder="全部" options={PLATFORM_OPTIONS} value={filters.platform} onChange={(v) => setFilters((f) => ({ ...f, platform: v ?? undefined }))} /></Form.Item></Col>
          <Col><Form.Item label="客户" style={{ marginBottom: 0 }}><Select style={{ width: 140 }} allowClear placeholder="全部" options={customerOptions} value={filters.customer} onChange={(v) => setFilters((f) => ({ ...f, customer: v ?? undefined }))} /></Form.Item></Col>
          <Col><Form.Item label="项目" style={{ marginBottom: 0 }}><Select style={{ width: 130 }} allowClear placeholder="全部" options={PROJECT_FILTER_OPTIONS} value={filters.project} onChange={(v) => setFilters((f) => ({ ...f, project: v ?? undefined }))} /></Form.Item></Col>
          <Col><Form.Item label="状态" style={{ marginBottom: 0 }}><Select style={{ width: 100 }} allowClear placeholder="全部" options={STATUS_OPTIONS} value={filters.status} onChange={(v) => setFilters((f) => ({ ...f, status: v ?? undefined }))} /></Form.Item></Col>
          <Col><Button icon={<ReloadOutlined />} onClick={() => setFilters({})}>刷新</Button></Col>
          <Col><Button type="primary" icon={<DownloadOutlined />} onClick={() => console.log('Export cost change log')}>导出</Button></Col>
        </Row>
      </Card>
      <Table
        columns={columns}
        dataSource={filteredData}
        rowKey="id"
        scroll={{ x: 1600 }}
        pagination={{ pageSize: 10, showSizeChanger: true }}
      />
    </div>
  )
}
