import { Table, Form, Select, DatePicker, Card, Row, Col, Button, Alert, Tooltip } from 'antd'
import { DownloadOutlined, ReloadOutlined } from '@ant-design/icons'
import { dynamicInventory, type InventoryRow, customerOptions, productOptions, PROJECT_FILTER_OPTIONS } from '../../data/mock'
import { fmtAmount } from '../../utils/format'
import { useState, useMemo } from 'react'
import type { ColumnsType } from 'antd/es/table'
import dayjs from 'dayjs'

export default function DynamicInventory() {
  const [cutoffDate, setCutoffDate] = useState(dayjs('2026-01-31'))
  const [filters, setFilters] = useState<{ customer?: string; project?: string; product?: string }>({})

  const filteredData = useMemo(() => {
    let data = dynamicInventory
    if (filters.customer) data = data.filter((r) => r.customer === filters.customer)
    if (filters.project) data = data.filter((r) => r.project === filters.project)
    if (filters.product) data = data.filter((r) => r.product === filters.product)
    return data
  }, [filters.customer, filters.project, filters.product])

  const billUpdateTo = cutoffDate.format('YYYY-MM-DD')

  const columns: ColumnsType<InventoryRow> = [
    { title: '项目', dataIndex: 'project', key: 'project', width: 110, fixed: 'left' as const },
    { title: '客户', dataIndex: 'customer', key: 'customer', width: 120 },
    { title: '产品', dataIndex: 'product', key: 'product', width: 160 },
    {
      title: `更新至：${billUpdateTo}`,
      key: 'billCost',
      children: [{ title: '账单类成本', dataIndex: 'billCost', key: 'billCost', width: 120, render: (v) => fmtAmount(v) }],
    },
    {
      title: `更新至：${billUpdateTo}`,
      key: 'realtime',
      children: [
        { title: '账单结算', dataIndex: 'billSettlement', key: 'billSettlement', width: 110, render: (v) => fmtAmount(v) },
        { title: '新增请款', dataIndex: 'newRequisition', key: 'newRequisition', width: 110, render: (v) => fmtAmount(v) },
        { title: '请款结算', dataIndex: 'requisitionSettlement', key: 'requisitionSettlement', width: 110, render: (v) => fmtAmount(v) },
        { title: '个偶成本', dataIndex: 'taxCost', key: 'taxCost', width: 100, render: (v) => fmtAmount(v) },
        { title: '个偶结算', dataIndex: 'taxSettlement', key: 'taxSettlement', width: 100, render: (v) => fmtAmount(v) },
        { title: '财务转入', dataIndex: 'financeIn', key: 'financeIn', width: 100, render: (v) => fmtAmount(v) },
        { title: '财务转出', dataIndex: 'financeOut', key: 'financeOut', width: 100, render: (v) => fmtAmount(v) },
        { title: '总库存金额', dataIndex: 'totalAmount', key: 'totalAmount', width: 120, render: (v) => fmtAmount(v), fixed: 'right' as const },
      ],
    },
  ]

  const handleRefresh = () => setFilters({})
  const handleExport = () => console.log('Export dynamic inventory')

  return (
    <div>
      <h2 style={{ marginBottom: 16 }}>动态库存</h2>
      <Card size="small" style={{ marginBottom: 16 }}>
        <Row gutter={[16, 12]} align="middle">
          <Col>
            <Form.Item
              label={
                <Tooltip title="截止历史某一日">
                  <span style={{ cursor: 'help' }}>日期</span>
                </Tooltip>
              }
              style={{ marginBottom: 0 }}
            >
              <DatePicker value={cutoffDate} onChange={(d) => d && setCutoffDate(d)} allowClear={false} />
            </Form.Item>
          </Col>
          <Col><Form.Item label="客户" style={{ marginBottom: 0 }}><Select style={{ width: 140 }} allowClear placeholder="全部" options={customerOptions} value={filters.customer} onChange={(v) => setFilters((f) => ({ ...f, customer: v ?? undefined }))} /></Form.Item></Col>
          <Col><Form.Item label="项目" style={{ marginBottom: 0 }}><Select style={{ width: 130 }} allowClear placeholder="全部" options={PROJECT_FILTER_OPTIONS} value={filters.project} onChange={(v) => setFilters((f) => ({ ...f, project: v ?? undefined }))} /></Form.Item></Col>
          <Col><Form.Item label="产品" style={{ marginBottom: 0 }}><Select style={{ width: 120 }} allowClear placeholder="全部" options={productOptions} value={filters.product} onChange={(v) => setFilters((f) => ({ ...f, product: v ?? undefined }))} /></Form.Item></Col>
          <Col><Button icon={<ReloadOutlined />} onClick={handleRefresh}>刷新</Button></Col>
          <Col><Button type="primary" icon={<DownloadOutlined />} onClick={handleExport}>导出</Button></Col>
        </Row>
      </Card>
      <Alert
        type="info"
        showIcon
        message="该模块为2025-12-01升级，支持查询该日期之后的库存变化情况；"
        style={{ marginBottom: 16 }}
      />
      <Table
        columns={columns}
        dataSource={filteredData}
        rowKey="id"
        scroll={{ x: 1200 }}
        pagination={{ pageSize: 10, showSizeChanger: true }}
      />
    </div>
  )
}
