import { Card, Table, Input, Row, Col, Button, DatePicker } from 'antd'
import { DownloadOutlined, ReloadOutlined, SearchOutlined } from '@ant-design/icons'
import { snapshotData, type SnapshotRow } from '../../data/mock'
import { fmtAmount, fmtDate } from '../../utils/format'
import { useState, useMemo } from 'react'
import type { ColumnsType } from 'antd/es/table'
import dayjs from 'dayjs'

export default function Snapshot() {
  const [projectFilter, setProjectFilter] = useState('')
  const [productFilter, setProductFilter] = useState('')
  const [snapshotMonth, setSnapshotMonth] = useState(dayjs('2026-02'))

  const filteredData = useMemo(() => {
    let data = snapshotData.filter((r) => r.snapshotMonth.startsWith(snapshotMonth.format('YYYY-MM')))
    if (projectFilter) data = data.filter((r) => r.project.includes(projectFilter))
    if (productFilter) data = data.filter((r) => r.product.includes(productFilter))
    return data
  }, [snapshotMonth, projectFilter, productFilter])

  const columns: ColumnsType<SnapshotRow> = [
    { title: '项目', dataIndex: 'project', key: 'project', width: 110 },
    { title: '产品', dataIndex: 'product', key: 'product', width: 200, ellipsis: true },
    { title: '期初金额', dataIndex: 'openingBalance', key: 'openingBalance', width: 120, render: (v) => fmtAmount(v) },
    { title: '平台成本金额', dataIndex: 'platformCost', key: 'platformCost', width: 120, render: (v) => fmtAmount(v) },
    { title: '平台结余金额', dataIndex: 'platformBalance', key: 'platformBalance', width: 120, render: (v) => fmtAmount(v) },
    { title: '请购成本', dataIndex: 'purchaseCost', key: 'purchaseCost', width: 100, render: (v) => fmtAmount(v) },
    { title: '线下转入金额', dataIndex: 'offlineIn', key: 'offlineIn', width: 120, render: (v) => fmtAmount(v) },
    { title: '线下转出金额', dataIndex: 'offlineOut', key: 'offlineOut', width: 120, render: (v) => fmtAmount(v) },
    { title: '总库存金额', dataIndex: 'totalAmount', key: 'totalAmount', width: 120, render: (v) => fmtAmount(v) },
    { title: '快照月份', dataIndex: 'snapshotMonth', key: 'snapshotMonth', width: 110, render: (v) => fmtDate(v) },
  ]

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h2 style={{ margin: 0 }}>库存每月快照</h2>
      </div>
      <Card
        title="库存月快照表"
        size="small"
        style={{ marginBottom: 16 }}
        extra={
          <span>
            <Button icon={<DownloadOutlined />} onClick={() => console.log('Export snapshot')} style={{ marginRight: 8 }}>导出</Button>
            <Button icon={<ReloadOutlined />} onClick={() => { setProjectFilter(''); setProductFilter('') }}>刷新</Button>
          </span>
        }
      >
        <Row gutter={[16, 12]} align="middle" style={{ marginBottom: 16 }}>
          <Col>
            <span style={{ marginRight: 8 }}>项目:</span>
            <Input placeholder="搜索项目" prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />} style={{ width: 180 }} value={projectFilter} onChange={(e) => setProjectFilter(e.target.value)} allowClear />
          </Col>
          <Col>
            <span style={{ marginRight: 8 }}>产品:</span>
            <Input placeholder="搜索产品" prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />} style={{ width: 200 }} value={productFilter} onChange={(e) => setProductFilter(e.target.value)} allowClear />
          </Col>
          <Col>
            <span style={{ marginRight: 8 }}>快照月份（格式: YYYY-MM-01）:</span>
            <DatePicker value={snapshotMonth} onChange={(d) => d && setSnapshotMonth(d)} picker="month" format="YYYY-MM" allowClear={false} />
          </Col>
        </Row>
        <Table columns={columns} dataSource={filteredData} rowKey="id" pagination={{ pageSize: 10, showSizeChanger: true }} scroll={{ x: 1200 }} />
      </Card>
    </div>
  )
}
