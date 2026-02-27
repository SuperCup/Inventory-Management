import { Table, Form, Select, InputNumber, Card, Row, Col, Button, Alert, Modal, DatePicker, message } from 'antd'
import { useNavigate } from 'react-router-dom'
import { DownloadOutlined, ReloadOutlined, SwapOutlined, FileTextOutlined, ApiOutlined, DollarOutlined } from '@ant-design/icons'
import { archivedInventory, type InventoryRow, customerOptions, productOptions, PROJECT_FILTER_OPTIONS } from '../../data/mock'
import { fmtAmount } from '../../utils/format'
import { useState, useMemo } from 'react'
import type { ColumnsType } from 'antd/es/table'
import dayjs, { type Dayjs } from 'dayjs'

const REMINDER_TEXT = '入账截止日期需要与财务线下导出账单日期一致，否则期间发生活动关联项目变更，会造成双方统计成本存在差异。'

export default function ArchivedInventory() {
  const navigate = useNavigate()
  const [cycle, setCycle] = useState('2026-02')
  const [filters, setFilters] = useState<{ customer?: string; project?: string; product?: string; amountMin?: number; amountMax?: number }>({})
  const [cutoffModal, setCutoffModal] = useState<'reminder' | 'date' | null>(null)
  const [cutoffDate, setCutoffDate] = useState<Dayjs | null>(null)

  const filteredData = useMemo(() => {
    let data = archivedInventory
    if (filters.customer) data = data.filter((r) => r.customer === filters.customer)
    if (filters.project) data = data.filter((r) => r.project === filters.project)
    if (filters.product) data = data.filter((r) => r.product === filters.product)
    if (filters.amountMin != null) data = data.filter((r) => r.totalAmount >= filters.amountMin!)
    if (filters.amountMax != null) data = data.filter((r) => r.totalAmount <= filters.amountMax!)
    return data
  }, [filters])

  const statRange = '统计范围：2026-01-01 至 2026-01-31'
  const periodHeaderStyle = { background: '#e6f7ff', fontWeight: 600, borderLeft: '4px solid #1890ff', borderRight: '2px solid #91d5ff', padding: '8px 12px' }
  const rangeHeaderStyle = { background: '#f6ffed', fontWeight: 600, borderLeft: '4px solid #52c41a', borderRight: '2px solid #b7eb8f', padding: '8px 12px' }

  const columns: ColumnsType<InventoryRow> = [
    { title: '项目', dataIndex: 'project', key: 'project', width: 110, fixed: 'left' as const },
    { title: '客户', dataIndex: 'customer', key: 'customer', width: 120 },
    { title: '产品', dataIndex: 'product', key: 'product', width: 160 },
    {
      title: '所属周期：2026-01',
      key: 'prevBalance',
      onHeaderCell: () => ({ style: periodHeaderStyle }),
      children: [{ title: '上期结余库存', dataIndex: 'prevBalance', key: 'prevBalance', width: 130, render: (v) => fmtAmount(v) }],
    },
    {
      title: statRange,
      key: 'statRange',
      onHeaderCell: () => ({ style: rangeHeaderStyle }),
      children: [
        { title: '本期新增账单类成本', dataIndex: 'billCost', key: 'billCost', width: 150, render: (v) => fmtAmount(v) },
        { title: '账单结算', dataIndex: 'billSettlement', key: 'billSettlement', width: 110, render: (v) => fmtAmount(v) },
        { title: '新增请款', dataIndex: 'newRequisition', key: 'newRequisition', width: 110, render: (v) => fmtAmount(v) },
        { title: '请款结算', dataIndex: 'requisitionSettlement', key: 'requisitionSettlement', width: 110, render: (v) => fmtAmount(v) },
        { title: '个偶成本', dataIndex: 'taxCost', key: 'taxCost', width: 100, render: (v) => fmtAmount(v) },
        { title: '个偶结算', dataIndex: 'taxSettlement', key: 'taxSettlement', width: 100, render: (v) => fmtAmount(v) },
      ],
    },
    { title: '财务转入', dataIndex: 'financeIn', key: 'financeIn', width: 100, render: (v) => fmtAmount(v) },
    { title: '财务转出', dataIndex: 'financeOut', key: 'financeOut', width: 100, render: (v) => fmtAmount(v) },
    { title: '总库存金额', dataIndex: 'totalAmount', key: 'totalAmount', width: 120, render: (v) => fmtAmount(v), fixed: 'right' as const },
  ]

  const handleRefresh = () => setFilters({})
  const handleExport = () => console.log('Export archived')
  const handleTransfer = () => navigate('/inventory/transfer')
  const handleArchiveCutoff = () => setCutoffModal('reminder')
  const handleCutoffConfirm = () => {
    setCutoffDate(dayjs())
    setCutoffModal('date')
  }
  const handleCutoffSubmit = () => {
    if (!cutoffDate) return
    const dateStr = cutoffDate.format('YYYY-MM-DD')
    message.success(`已设置 ${dateStr} 库存入账截止日期，每月设置一次，不可修改。`)
    setCutoffModal(null)
    setCutoffDate(null)
  }
  const handleCutoffCancel = () => {
    setCutoffModal(null)
    setCutoffDate(null)
  }
  const now = dayjs()
  const disabledCutoffDate = (d: Dayjs) => d.month() !== now.month() || d.year() !== now.year()
  const handleCostLog = () => navigate('/inventory/cost-change-log')
  const handleMapping = () => navigate('/config/mapping')
  const handleBusinessCost = () => navigate('/inventory/business-cost')

  return (
    <div>
      <h2 style={{ marginBottom: 16 }}>入账库存</h2>
      <Card size="small" style={{ marginBottom: 16 }}>
        <Row gutter={[16, 12]} align="middle">
          <Col><Form.Item label="库存周期" style={{ marginBottom: 0 }}><Select style={{ width: 120 }} value={cycle} onChange={setCycle} options={[{ value: '2025-12', label: '2025-12' }, { value: '2026-01', label: '2026-01' }, { value: '2026-02', label: '2026-02' }]} /></Form.Item></Col>
          <Col><Form.Item label="库存金额" style={{ marginBottom: 0 }}><InputNumber placeholder="最小(元)" style={{ width: 110 }} min={0} value={filters.amountMin} onChange={(v) => setFilters((f) => ({ ...f, amountMin: v ?? undefined }))} /></Form.Item></Col>
          <Col><Form.Item style={{ marginBottom: 0 }}><InputNumber placeholder="最大(元)" style={{ width: 110 }} min={0} value={filters.amountMax} onChange={(v) => setFilters((f) => ({ ...f, amountMax: v ?? undefined }))} /></Form.Item></Col>
          <Col><Form.Item label="客户" style={{ marginBottom: 0 }}><Select style={{ width: 140 }} allowClear placeholder="全部" options={customerOptions} value={filters.customer} onChange={(v) => setFilters((f) => ({ ...f, customer: v ?? undefined }))} /></Form.Item></Col>
          <Col><Form.Item label="项目" style={{ marginBottom: 0 }}><Select style={{ width: 130 }} allowClear placeholder="全部" options={PROJECT_FILTER_OPTIONS} value={filters.project} onChange={(v) => setFilters((f) => ({ ...f, project: v ?? undefined }))} /></Form.Item></Col>
          <Col><Form.Item label="产品" style={{ marginBottom: 0 }}><Select style={{ width: 120 }} allowClear placeholder="全部" options={productOptions} value={filters.product} onChange={(v) => setFilters((f) => ({ ...f, product: v ?? undefined }))} /></Form.Item></Col>
        </Row>
        <Row gutter={[8, 8]} style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid #f0f0f0' }}>
          <Col><Button icon={<ReloadOutlined />} onClick={handleRefresh}>刷新</Button></Col>
          <Col><Button type="primary" icon={<DownloadOutlined />} onClick={handleExport}>导出</Button></Col>
          <Col><Button icon={<SwapOutlined />} onClick={handleTransfer}>库存转移</Button></Col>
          <Col><Button onClick={handleArchiveCutoff}>入账截止</Button></Col>
          <Col><Button icon={<FileTextOutlined />} onClick={handleCostLog}>成本变更日志</Button></Col>
          <Col><Button icon={<ApiOutlined />} onClick={handleMapping}>项目产品配置</Button></Col>
          <Col><Button icon={<DollarOutlined />} onClick={handleBusinessCost}>业务成本</Button></Col>
        </Row>
      </Card>
      <Alert
        type="info"
        showIcon
        message='入账截止后，因活动关联项目变更导致业务平台推送的成本发生变动的，不再本期入账库存中体现，系统自动转入下一个库存周期，如需查看变更明细可到"成本变更日志"中核对。'
        style={{ marginBottom: 16 }}
      />
      <Table
        columns={columns}
        dataSource={filteredData}
        rowKey="id"
        scroll={{ x: 1400 }}
        pagination={{ pageSize: 10, showSizeChanger: true }}
      />

      <Modal
        title="入账截止"
        open={cutoffModal === 'reminder'}
        onOk={handleCutoffConfirm}
        onCancel={handleCutoffCancel}
        okText="确认"
        cancelText="取消"
      >
        <Alert type="warning" showIcon message={REMINDER_TEXT} style={{ marginTop: 8 }} />
      </Modal>

      <Modal
        title="选择入账截止日期"
        open={cutoffModal === 'date'}
        onOk={handleCutoffSubmit}
        onCancel={handleCutoffCancel}
        okText="提交"
        cancelText="取消"
        okButtonProps={{ disabled: !cutoffDate }}
      >
        <Form layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item label="截止日期（仅可选当月某一天）" required>
            <DatePicker
              value={cutoffDate}
              onChange={(d) => setCutoffDate(d ?? null)}
              disabledDate={disabledCutoffDate}
              style={{ width: '100%' }}
              allowClear={false}
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}
