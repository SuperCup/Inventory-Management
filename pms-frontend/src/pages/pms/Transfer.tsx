import { Card, Table, Input, Row, Col, Button, DatePicker } from 'antd'
import { DownloadOutlined, ReloadOutlined, SearchOutlined, UploadOutlined } from '@ant-design/icons'
import { transferRecords, type TransferRow } from '../../data/mock'
import { fmtAmount, fmtDate } from '../../utils/format'
import { useState, useMemo } from 'react'
import type { ColumnsType } from 'antd/es/table'
import type { Dayjs } from 'dayjs'

export default function Transfer() {
  const [sourceProject, setSourceProject] = useState('')
  const [sourceProduct, setSourceProduct] = useState('')
  const [targetProject, setTargetProject] = useState('')
  const [targetProduct, setTargetProduct] = useState('')
  const [dateRange, setDateRange] = useState<[Dayjs | null, Dayjs | null]>([null, null])

  const filteredData = useMemo(() => {
    let data = [...transferRecords]
    if (sourceProject) data = data.filter((r) => r.sourceProject.includes(sourceProject))
    if (sourceProduct) data = data.filter((r) => r.sourceProduct.includes(sourceProduct))
    if (targetProject) data = data.filter((r) => r.targetProject.includes(targetProject))
    if (targetProduct) data = data.filter((r) => r.targetProduct.includes(targetProduct))
    if (dateRange[0]) data = data.filter((r) => r.transferDate >= dateRange[0]!.format('YYYY-MM-DD'))
    if (dateRange[1]) data = data.filter((r) => r.transferDate <= dateRange[1]!.format('YYYY-MM-DD'))
    return data
  }, [sourceProject, sourceProduct, targetProject, targetProduct, dateRange])

  const columns: ColumnsType<TransferRow> = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 60 },
    { title: '源项目', dataIndex: 'sourceProject', key: 'sourceProject', width: 100 },
    { title: '源产品', dataIndex: 'sourceProduct', key: 'sourceProduct', width: 140, ellipsis: true },
    { title: '目标项目', dataIndex: 'targetProject', key: 'targetProject', width: 100 },
    { title: '目标产品', dataIndex: 'targetProduct', key: 'targetProduct', width: 140, ellipsis: true },
    { title: '转移金额', dataIndex: 'amount', key: 'amount', width: 110, render: (v) => fmtAmount(v) },
    { title: '转移日期', dataIndex: 'transferDate', key: 'transferDate', width: 100, render: (v) => fmtDate(v) },
    { title: '转移描述', dataIndex: 'description', key: 'description', width: 220, ellipsis: true },
    { title: '支出主体', dataIndex: 'subject', key: 'subject', width: 100 },
    { title: '账户', dataIndex: 'account', key: 'account', width: 90 },
    { title: '创建人', dataIndex: 'creator', key: 'creator', width: 90 },
    { title: '导入时间', dataIndex: 'importTime', key: 'importTime', width: 100, render: (v) => fmtDate(v) },
  ]

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <h2 style={{ margin: '0 0 12px 0' }}>项目库存转移</h2>
        <ul style={{ margin: 0, paddingLeft: 20, color: 'rgba(0,0,0,0.65)', fontSize: 13 }}>
          <li>源项目/产品与目标项目/产品相同时，负数为扣减、正数为增加</li>
          <li>有一方不同时，仅可导入正数，库存从源转移到目标</li>
        </ul>
      </div>
      <Card title="项目库存转移表" size="small" style={{ marginBottom: 16 }}>
        <Row gutter={[16, 12]} align="middle" style={{ marginBottom: 16 }}>
          <Col>
            <span style={{ marginRight: 8 }}>源项目:</span>
            <Input placeholder="搜索" prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />} style={{ width: 150 }} value={sourceProject} onChange={(e) => setSourceProject(e.target.value)} allowClear />
          </Col>
          <Col>
            <span style={{ marginRight: 8 }}>源产品:</span>
            <Input placeholder="搜索" prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />} style={{ width: 150 }} value={sourceProduct} onChange={(e) => setSourceProduct(e.target.value)} allowClear />
          </Col>
          <Col>
            <span style={{ marginRight: 8 }}>目标项目:</span>
            <Input placeholder="搜索" prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />} style={{ width: 150 }} value={targetProject} onChange={(e) => setTargetProject(e.target.value)} allowClear />
          </Col>
          <Col>
            <span style={{ marginRight: 8 }}>目标产品:</span>
            <Input placeholder="搜索" prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />} style={{ width: 150 }} value={targetProduct} onChange={(e) => setTargetProduct(e.target.value)} allowClear />
          </Col>
          <Col>
            <span style={{ marginRight: 8 }}>转移日期 从:</span>
            <DatePicker value={dateRange[0]} onChange={(d) => setDateRange(([, e]) => [d, e])} format="YYYY-MM-DD" allowClear />
          </Col>
          <Col>
            <span style={{ marginRight: 8 }}>至:</span>
            <DatePicker value={dateRange[1]} onChange={(d) => setDateRange(([s]) => [s, d])} format="YYYY-MM-DD" allowClear />
          </Col>
          <Col>
            <Button type="primary" icon={<ReloadOutlined />} onClick={() => { setSourceProject(''); setSourceProduct(''); setTargetProject(''); setTargetProduct(''); setDateRange([null, null]) }} style={{ marginRight: 8 }}>刷新</Button>
            <Button icon={<DownloadOutlined />} onClick={() => console.log('Export transfer')} style={{ marginRight: 8 }}>导出</Button>
            <Button icon={<UploadOutlined />} onClick={() => console.log('Import transfer')}>导入</Button>
          </Col>
        </Row>
        <Table columns={columns} dataSource={filteredData} rowKey="id" pagination={{ pageSize: 10, showSizeChanger: true }} scroll={{ x: 1400 }} />
      </Card>
    </div>
  )
}
