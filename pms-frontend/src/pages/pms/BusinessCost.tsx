import { Card, Table, Tabs, Input, Row, Col, Button, Checkbox } from 'antd'
import { DownloadOutlined, ReloadOutlined, SearchOutlined } from '@ant-design/icons'
import { platformCostDetail, type PlatformCostRow, nonProjectCostDetail, type NonProjectCostRow } from '../../data/mock'
import { fmtAmount, fmtPeriod, fmtDate } from '../../utils/format'
import { useState, useMemo } from 'react'
import type { ColumnsType } from 'antd/es/table'

export default function BusinessCost() {
  const [activeTab, setActiveTab] = useState('platform')
  const [statYearMonth, setStatYearMonth] = useState('2026-01')
  const [platformFilter, setPlatformFilter] = useState('')
  const [projectFilter, setProjectFilter] = useState('')
  const [productFilter, setProductFilter] = useState('')
  const [latestOnly, setLatestOnly] = useState(false)

  const filteredData = useMemo(() => {
    let data = platformCostDetail
    if (statYearMonth) {
      const statVal = statYearMonth.replace(/-/g, '')
      data = data.filter((r) => r.statYearMonth === statVal || fmtPeriod(r.statYearMonth) === statYearMonth)
    }
    if (platformFilter) data = data.filter((r) => r.platform.includes(platformFilter))
    if (projectFilter) data = data.filter((r) => r.project.includes(projectFilter))
    if (productFilter) data = data.filter((r) => r.product.includes(productFilter))
    if (latestOnly) {
      const latestByKey = new Map<string, PlatformCostRow>()
      for (const r of data) {
        const key = `${r.statYearMonth}|${r.platform}|${r.project}|${r.product}|${r.subject}`
        const existing = latestByKey.get(key)
        if (!existing || r.createdAt > existing.createdAt) latestByKey.set(key, r)
      }
      data = Array.from(latestByKey.values())
    }
    return data
  }, [statYearMonth, platformFilter, projectFilter, productFilter, latestOnly])

  const [nonProjectPlatform, setNonProjectPlatform] = useState('')
  const [nonProjectProject, setNonProjectProject] = useState('')
  const [nonProjectProduct, setNonProjectProduct] = useState('')
  const [nonProjectStatMonth, setNonProjectStatMonth] = useState('2026-01')
  const [nonProjectLatestOnly, setNonProjectLatestOnly] = useState(false)

  const filteredNonProjectData = useMemo(() => {
    let data = nonProjectCostDetail
    if (nonProjectStatMonth) {
      const statVal = nonProjectStatMonth.replace(/-/g, '')
      data = data.filter((r) => r.statYearMonth === statVal || fmtPeriod(r.statYearMonth) === nonProjectStatMonth)
    }
    if (nonProjectPlatform) data = data.filter((r) => r.platform.includes(nonProjectPlatform))
    if (nonProjectProject) data = data.filter((r) => r.project.includes(nonProjectProject))
    if (nonProjectProduct) data = data.filter((r) => r.product.includes(nonProjectProduct))
    if (nonProjectLatestOnly) {
      const latestByKey = new Map<string, NonProjectCostRow>()
      for (const r of data) {
        const key = `${r.statYearMonth}|${r.platform}|${r.project}|${r.product}|${r.subject}`
        const existing = latestByKey.get(key)
        if (!existing || r.createdAt > existing.createdAt) latestByKey.set(key, r)
      }
      data = Array.from(latestByKey.values())
    }
    return data
  }, [nonProjectStatMonth, nonProjectPlatform, nonProjectProject, nonProjectProduct, nonProjectLatestOnly])

  const columns: ColumnsType<PlatformCostRow> = [
    { title: 'id', dataIndex: 'id', key: 'id', width: 80 },
    { title: '平台', dataIndex: 'platform', key: 'platform', width: 120 },
    { title: '项目', dataIndex: 'project', key: 'project', width: 110 },
    { title: '产品', dataIndex: 'product', key: 'product', width: 200, ellipsis: true },
    { title: '累计成本金额', dataIndex: 'accumulatedCost', key: 'accumulatedCost', width: 130, render: (v) => fmtAmount(v) },
    { title: '当月新增成本', key: 'monthNewCost', width: 120, render: (_, r) => fmtAmount(r.accumulatedCost - r.prevMonthAccumulatedCost) },
    { title: '统计年月', dataIndex: 'statYearMonth', key: 'statYearMonth', width: 100, render: (v) => fmtPeriod(v) },
    { title: '主体', dataIndex: 'subject', key: 'subject', width: 100 },
    { title: '创建时间', dataIndex: 'createdAt', key: 'createdAt', width: 110, render: (v) => fmtDate(v) },
  ]

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h2 style={{ margin: 0 }}>业务成本</h2>
        <div>
          <Button icon={<DownloadOutlined />} onClick={() => console.log('Export')} style={{ marginRight: 8 }}>导出</Button>
          <Button icon={<ReloadOutlined />} onClick={() => { setPlatformFilter(''); setProjectFilter(''); setProductFilter(''); setLatestOnly(false); setNonProjectPlatform(''); setNonProjectProject(''); setNonProjectProduct(''); setNonProjectLatestOnly(false) }}>刷新</Button>
        </div>
      </div>
      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        items={[
          { key: 'platform', label: '平台成本' },
          { key: 'requisition', label: '请款成本' },
          { key: 'tax', label: '个人偶然所得税成本' },
          { key: 'nonProject', label: '非项目成本' },
        ]}
      />
      {activeTab === 'platform' && (
        <>
          <Card size="small" style={{ marginBottom: 16 }}>
            <Row gutter={[16, 12]} align="middle">
              <Col>
                <Checkbox checked={latestOnly} onChange={(e) => setLatestOnly(e.target.checked)}>仅查看同期最新记录</Checkbox>
              </Col>
              <Col>
                <span style={{ marginRight: 8 }}>平台:</span>
                <Input
                  placeholder="搜索平台"
                  prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />}
                  style={{ width: 180 }}
                  value={platformFilter}
                  onChange={(e) => setPlatformFilter(e.target.value)}
                  allowClear
                />
              </Col>
              <Col>
                <span style={{ marginRight: 8 }}>项目:</span>
                <Input
                  placeholder="搜索项目"
                  prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />}
                  style={{ width: 180 }}
                  value={projectFilter}
                  onChange={(e) => setProjectFilter(e.target.value)}
                  allowClear
                />
              </Col>
              <Col>
                <span style={{ marginRight: 8 }}>产品:</span>
                <Input
                  placeholder="搜索产品"
                  prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />}
                  style={{ width: 200 }}
                  value={productFilter}
                  onChange={(e) => setProductFilter(e.target.value)}
                  allowClear
                />
              </Col>
              <Col>
                <span style={{ marginRight: 8 }}>统计年月:</span>
                <Input style={{ width: 100 }} placeholder="2026-01" value={statYearMonth} onChange={(e) => setStatYearMonth(e.target.value)} />
              </Col>
            </Row>
          </Card>
          <Card title="平台成本明细表" size="small">
            <Table columns={columns} dataSource={filteredData} rowKey="id" pagination={{ pageSize: 10, showSizeChanger: true }} scroll={{ x: 1000 }} />
          </Card>
        </>
      )}
      {activeTab === 'nonProject' && (
        <>
          <Card size="small" style={{ marginBottom: 16 }}>
            <Row gutter={[16, 12]} align="middle">
              <Col>
                <Checkbox checked={nonProjectLatestOnly} onChange={(e) => setNonProjectLatestOnly(e.target.checked)}>仅查看同期最新记录</Checkbox>
              </Col>
              <Col>
                <span style={{ marginRight: 8 }}>平台:</span>
                <Input placeholder="搜索平台" prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />} style={{ width: 180 }} value={nonProjectPlatform} onChange={(e) => setNonProjectPlatform(e.target.value)} allowClear />
              </Col>
              <Col>
                <span style={{ marginRight: 8 }}>项目:</span>
                <Input placeholder="搜索项目" prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />} style={{ width: 180 }} value={nonProjectProject} onChange={(e) => setNonProjectProject(e.target.value)} allowClear />
              </Col>
              <Col>
                <span style={{ marginRight: 8 }}>产品:</span>
                <Input placeholder="搜索产品" prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />} style={{ width: 200 }} value={nonProjectProduct} onChange={(e) => setNonProjectProduct(e.target.value)} allowClear />
              </Col>
              <Col>
                <span style={{ marginRight: 8 }}>统计年月:</span>
                <Input style={{ width: 100 }} placeholder="2026-01" value={nonProjectStatMonth} onChange={(e) => setNonProjectStatMonth(e.target.value)} />
              </Col>
            </Row>
          </Card>
          <Card title="非项目成本明细表" size="small">
            <Table columns={columns} dataSource={filteredNonProjectData} rowKey="id" pagination={{ pageSize: 10, showSizeChanger: true }} scroll={{ x: 1000 }} />
          </Card>
        </>
      )}
      {activeTab === 'requisition' && <Card size="small"><p style={{ color: '#999' }}>请款成本（暂无数据）</p></Card>}
      {activeTab === 'tax' && <Card size="small"><p style={{ color: '#999' }}>个人偶然所得税成本（暂无数据）</p></Card>}
    </div>
  )
}
