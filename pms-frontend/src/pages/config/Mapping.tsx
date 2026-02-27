import { Table } from 'antd'
import type { ColumnsType } from 'antd/es/table'

const mappingData = [
  { id: '1', platform: '支付宝优惠券', project: 'P2025001', product: '红包返现', subject: '营销费用-红包' },
  { id: '2', platform: '微信优惠券', project: 'P2025001', product: '红包返现', subject: '营销费用-红包' },
  { id: '3', platform: '抖音来客', project: 'P2025002', product: '满减券', subject: '营销费用-券' },
]

export default function Mapping() {
  const columns: ColumnsType<typeof mappingData[0]> = [
    { title: '平台', dataIndex: 'platform', key: 'platform' },
    { title: '项目', dataIndex: 'project', key: 'project' },
    { title: '产品', dataIndex: 'product', key: 'product' },
    { title: '科目', dataIndex: 'subject', key: 'subject' },
    { title: '操作', key: 'action', render: () => <a>编辑</a> },
  ]

  return (
    <div>
      <h2 style={{ marginBottom: 16 }}>平台项目产品匹配配置</h2>
      <Table columns={columns} dataSource={mappingData} rowKey="id" pagination={false} />
    </div>
  )
}
