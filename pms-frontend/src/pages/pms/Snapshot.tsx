import { Card, Table, Select } from 'antd'
import { archivedInventory } from '../../data/mock'
import { fmtAmount } from '../../utils/format'
import type { ColumnsType } from 'antd/es/table'

export default function Snapshot() {
  const columns: ColumnsType<(typeof archivedInventory)[0]> = [
    { title: '客户', dataIndex: 'customer', key: 'customer' },
    { title: '项目', dataIndex: 'project', key: 'project' },
    { title: '项目名称', dataIndex: 'projectName', key: 'projectName' },
    { title: '上期结余库存', dataIndex: 'prevBalance', key: 'prevBalance', render: (v) => fmtAmount(v) },
    { title: '本期新增账单类成本', dataIndex: 'billCost', key: 'billCost', render: (v) => fmtAmount(v) },
    { title: '账单结算', dataIndex: 'billSettlement', key: 'billSettlement', render: (v) => fmtAmount(v) },
    { title: '新增请款', dataIndex: 'newRequisition', key: 'newRequisition', render: (v) => fmtAmount(v) },
    { title: '请款结算', dataIndex: 'requisitionSettlement', key: 'requisitionSettlement', render: (v) => fmtAmount(v) },
    { title: '总库存金额', dataIndex: 'totalAmount', key: 'totalAmount', render: (v) => fmtAmount(v) },
  ]

  return (
    <div>
      <h2 style={{ marginBottom: 16 }}>按月历史快照</h2>
      <Card style={{ marginBottom: 16 }}>
        <span style={{ marginRight: 8 }}>选择归档月份：</span>
        <Select style={{ width: 140 }} defaultValue="2025-12" options={[
          { value: '2025-12', label: '2025-12（已归档）' },
          { value: '2026-01', label: '2026-01（已归档）' },
        ]} />
      </Card>
      <Table columns={columns} dataSource={archivedInventory} rowKey="id" pagination={false} />
    </div>
  )
}
