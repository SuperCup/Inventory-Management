// Mock data for PMS Inventory Management - matches design diagrams

// 项目/客户/产品（参考库存总表.png）
export const projectOptions = [
  { value: 'SG-230489', label: 'SG-230489 - 23年家乐辣醬电子礼品' },
  { value: 'SG-231553', label: 'SG-231553 - 2023年嘉士伯BCRM激励活动' },
  { value: 'SG-232455', label: 'SG-232455 - 2023年中国移动(香港)一积分兑换活动' },
  { value: 'SG-233090', label: 'SG-233090 - 2024年可爱多一物一码活动' },
  { value: 'SG-240274', label: 'SG-240274 - 2024-2026年2月美素佳儿-O2O' },
]

export const PROJECT_FILTER_OPTIONS = [
  { value: 'SG-230489', label: 'SG-230489' },
  { value: 'SG-231553', label: 'SG-231553' },
  { value: 'SG-232455', label: 'SG-232455' },
  { value: 'SG-233090', label: 'SG-233090' },
  { value: 'SG-240274', label: 'SG-240274' },
]

export const customerOptions = [
  { value: '联合利华', label: '联合利华' },
  { value: '嘉士伯', label: '嘉士伯' },
  { value: '中国移动(香港)', label: '中国移动(香港)' },
  { value: '和路雪', label: '和路雪' },
  { value: '美素佳儿', label: '美素佳儿' },
]

export const productOptions = [
  { value: '消费者数字化 营销>会员礼品采购', label: '消费者数字化 营销>会员礼品采购' },
  { value: '消费者数字化 营销>SCD-微信支付', label: '消费者数字化 营销>SCD-微信支付' },
  { value: '消费者数字化 营销>小票营销', label: '消费者数字化 营销>小票营销' },
  { value: '到家数字化营销>京东到家广告', label: '到家数字化营销>京东到家广告' },
]

// 优惠券/到店业务支持的平台（按平台筛选）
export const PLATFORM_OPTIONS = [
  { value: '微信', label: '微信' },
  { value: '微信小店', label: '微信小店' },
  { value: '支付宝', label: '支付宝' },
  { value: '抖音来客', label: '抖音来客' },
]
// 事件类型（与活动修改日志备注规范对应）
export const EVENT_CODES = {
  ACTIVITY_CREATE: '新建活动',
  ACTIVITY_BIND_PROJECT: '关联项目',
  ACTIVITY_CHANGE_PROJECT: '变更项目号',
  ACTIVITY_MODIFY_ALIPAY: '修改活动基本信息',
} as const

// 库存表通用字段结构（动态库存、入账库存共用）
// 上期结余、本期新增账单类成本：截止时间固定；其余九项：动态库存实时更新，入账库存不变
export interface InventoryRow {
  id: string
  project: string
  customer: string
  product: string
  projectName?: string  // 项目名称，用于业务成本等展示
  prevBalance: number          // 上期结余库存
  prevBalanceCutoff: string   // 截止时间
  billCost: number            // 本期新增账单类成本
  billCostCutoff: string      // 截止时间
  billSettlement: number      // 账单结算
  newRequisition: number      // 新增请款
  requisitionSettlement: number // 请款结算
  taxCost: number             // 个偶成本
  taxSettlement: number       // 个偶结算
  financeIn: number           // 财务转入
  financeOut: number          // 财务转出
  totalAmount: number         // 总库存金额
}

// 动态库存（九项实时更新）- 项目/客户/产品参考库存总表.png，时间用近期（2025-12、2026-01）
export const dynamicInventory: InventoryRow[] = [
  { id: '1', project: 'SG-230489', customer: '联合利华', product: '消费者数字化 营销>会员礼品采购', projectName: '23年家乐辣醬电子礼品', prevBalance: 595395.14, prevBalanceCutoff: '2025-12-31 23:59', billCost: 34458.39, billCostCutoff: '2026-01-31 23:59', billSettlement: -415397.67, newRequisition: 1010792.81, requisitionSettlement: -867.74, taxCost: -5342.56, taxSettlement: 0, financeIn: 0, financeOut: 0, totalAmount: 1190645.37 },
  { id: '2', project: 'SG-231553', customer: '嘉士伯', product: '消费者数字化 营销>SCD-微信支付', projectName: '2023年嘉士伯BCRM激励活动', prevBalance: 320156.82, prevBalanceCutoff: '2025-12-31 23:59', billCost: 28500, billCostCutoff: '2026-01-31 23:59', billSettlement: -125600, newRequisition: 80000, requisitionSettlement: -15000, taxCost: -2500, taxSettlement: 0, financeIn: 5000, financeOut: 0, totalAmount: 275556.82 },
  { id: '3', project: 'SG-232455', customer: '中国移动(香港)', product: '消费者数字化 营销>会员礼品采购', projectName: '2023年中国移动(香港)一积分兑换活动', prevBalance: 180234.56, prevBalanceCutoff: '2025-12-31 23:59', billCost: 45200, billCostCutoff: '2026-01-31 23:59', billSettlement: -80000, newRequisition: 0, requisitionSettlement: 0, taxCost: -3200, taxSettlement: 0, financeIn: 0, financeOut: 3000, totalAmount: 142234.56 },
]

// 入账库存（九项冻结不变）- 所属周期 202512、202601
export const archivedInventory: InventoryRow[] = [
  { id: '1', project: 'SG-230489', customer: '联合利华', product: '消费者数字化 营销>会员礼品采购', projectName: '23年家乐辣醬电子礼品', prevBalance: 520000, prevBalanceCutoff: '2025-11-30 23:59', billCost: 85000, billCostCutoff: '2025-12-31 23:59', billSettlement: -350000, newRequisition: 950000, requisitionSettlement: -120000, taxCost: -4500, taxSettlement: 0, financeIn: 0, financeOut: 0, totalAmount: 1050500 },
  { id: '2', project: 'SG-231553', customer: '嘉士伯', product: '消费者数字化 营销>SCD-微信支付', projectName: '2023年嘉士伯BCRM激励活动', prevBalance: 280000, prevBalanceCutoff: '2025-11-30 23:59', billCost: 22000, billCostCutoff: '2025-12-31 23:59', billSettlement: -100000, newRequisition: 75000, requisitionSettlement: -8000, taxCost: -2000, taxSettlement: 0, financeIn: 4000, financeOut: 0, totalAmount: 351000 },
  { id: '3', project: 'SG-232455', customer: '中国移动(香港)', product: '消费者数字化 营销>会员礼品采购', projectName: '2023年中国移动(香港)一积分兑换活动', prevBalance: 150000, prevBalanceCutoff: '2025-11-30 23:59', billCost: 38000, billCostCutoff: '2025-12-31 23:59', billSettlement: -65000, newRequisition: 0, requisitionSettlement: 0, taxCost: -2800, taxSettlement: 0, financeIn: 0, financeOut: 2000, totalAmount: 171200 },
]

// 业务成本 - 平台成本明细表（与业务成本.png 一致）
// 当月新增成本 = 统计年月的累计成本 - 临近上一个月的累计成本
export interface PlatformCostRow {
  id: number
  platform: string
  project: string
  product: string
  accumulatedCost: number
  prevMonthAccumulatedCost: number  // 上月的累计成本，用于计算当月新增
  statYearMonth: string
  subject: string
  createdAt: string
}
export const platformCostDetail: PlatformCostRow[] = [
  { id: 15305, platform: '优惠券管理', project: 'SG-251713', product: '微信支付电子优惠券', accumulatedCost: 0, prevMonthAccumulatedCost: 0, statYearMonth: '202601', subject: '上海智士', createdAt: '2026-02-05' },
  { id: 15306, platform: '优惠券管理', project: 'SG-251713', product: '消费者互动营销', accumulatedCost: 867.74, prevMonthAccumulatedCost: 650.20, statYearMonth: '202601', subject: '上海智士', createdAt: '2026-02-05' },
  { id: 15307, platform: '优惠券管理', project: 'SG-251713', product: '消费者互动营销', accumulatedCost: 900.00, prevMonthAccumulatedCost: 650.20, statYearMonth: '202601', subject: '上海智士', createdAt: '2026-02-11' },
  { id: 17455, platform: '短信平台', project: 'SG-241265', product: '会员礼品采购', accumulatedCost: 2834.52, prevMonthAccumulatedCost: 2100.00, statYearMonth: '202601', subject: 'SH', createdAt: '2026-02-09' },
  { id: 17456, platform: '电子礼品后台', project: 'SG-241265', product: '其他业务服务-到店', accumulatedCost: 5159.59, prevMonthAccumulatedCost: 4800.00, statYearMonth: '202601', subject: 'SH', createdAt: '2026-02-10' },
]

// 每月的非项目成本（自营项目无项目编号，项目号为描述性文字，与平台成本明细表结构相同）
export interface NonProjectCostRow {
  id: number
  platform: string
  project: string   // 项目号，自营项目为汉字描述
  product: string
  accumulatedCost: number
  prevMonthAccumulatedCost: number
  statYearMonth: string
  subject: string
  createdAt: string
}
export const nonProjectCostDetail: NonProjectCostRow[] = [
  { id: 20001, platform: '微信支付管理', project: '松鼠便利店活动', product: '小票营销', accumulatedCost: 490.00, prevMonthAccumulatedCost: 0, statYearMonth: '202601', subject: '上海智士', createdAt: '2026-02-05' },
  { id: 20002, platform: '微信支付管理', project: '蒙牛特殊申请', product: '小票营销', accumulatedCost: 160.00, prevMonthAccumulatedCost: 0, statYearMonth: '202601', subject: '上海智士', createdAt: '2026-02-06' },
  { id: 20003, platform: '微信支付管理', project: '礼品平台', product: '小票营销', accumulatedCost: 593.11, prevMonthAccumulatedCost: 500.00, statYearMonth: '202601', subject: '上海智士', createdAt: '2026-02-07' },
  { id: 20004, platform: '微信支付管理', project: '产品体验区', product: '小票营销', accumulatedCost: 585.00, prevMonthAccumulatedCost: 400.00, statYearMonth: '202601', subject: 'SH', createdAt: '2026-02-08' },
  { id: 20005, platform: '微信支付管理', project: '仓店红包工具', product: '小票营销', accumulatedCost: 905.29, prevMonthAccumulatedCost: 700.00, statYearMonth: '202602', subject: 'SH', createdAt: '2026-03-05' },
  { id: 20006, platform: '微信支付管理', project: '产品测试活动', product: '小票营销', accumulatedCost: 255.00, prevMonthAccumulatedCost: 0, statYearMonth: '202602', subject: '上海智士', createdAt: '2026-03-10' },
]

// 库存月快照表（与库存按月查询的历史快照.png 一致）
export interface SnapshotRow {
  id: string
  project: string
  product: string
  openingBalance: number      // 期初金额
  platformCost: number       // 平台成本金额
  platformBalance: number    // 平台结余金额
  purchaseCost: number       // 请购成本
  offlineIn: number          // 线下转入金额
  offlineOut: number         // 线下转出金额
  totalAmount: number        // 总库存金额
  snapshotMonth: string      // 快照月份 YYYY-MM-01
}
export const snapshotData: SnapshotRow[] = [
  { id: '1', project: 'SG-230489', product: '消费者数字化 营销>会员礼品采购', openingBalance: 595395.14, platformCost: 34458.39, platformBalance: 1010792.81, purchaseCost: 867.74, offlineIn: 0, offlineOut: 5342.56, totalAmount: 1190645.37, snapshotMonth: '2026-02-01' },
  { id: '2', project: 'SG-231553', product: '消费者数字化 营销>SCD-微信支付', openingBalance: 320156.82, platformCost: 28500, platformBalance: 80000, purchaseCost: 15000, offlineIn: 5000, offlineOut: 2500, totalAmount: 275556.82, snapshotMonth: '2026-02-01' },
  { id: '3', project: 'SG-232455', product: '消费者数字化 营销>会员礼品采购', openingBalance: 180234.56, platformCost: 45200, platformBalance: 0, purchaseCost: 0, offlineIn: 0, offlineOut: 3200, totalAmount: 142234.56, snapshotMonth: '2026-02-01' },
]

// 项目库存转移表（与库存转移.png 一致）
export interface TransferRow {
  id: number
  sourceProject: string
  sourceProduct: string
  targetProject: string
  targetProduct: string
  amount: number
  transferDate: string
  description: string
  subject: string
  account: string
  creator: string
  importTime: string
}
export const transferRecords: TransferRow[] = [
  { id: 1, sourceProject: 'SG-242159', sourceProduct: '美国小旺银联', targetProject: 'SG-242159', targetProduct: '美国小旺银联', amount: -10418.01, transferDate: '2026-01-21', description: 'SG-242159宝 美国小旺银联 活动请款单 RF-25007468', subject: '', account: '', creator: '黄云春', importTime: '2026-01-21' },
  { id: 2, sourceProject: 'SG-242159', sourceProduct: '美国小旺银联', targetProject: 'SG-242159', targetProduct: '美国小旺银联', amount: 10418.01, transferDate: '2026-01-21', description: 'SG-242159宝 美国小旺银联 活动请款单 RF-25007468', subject: '', account: '', creator: '黄云春', importTime: '2026-01-21' },
  { id: 3, sourceProject: 'SG-250693', sourceProduct: '美团RTB广告', targetProject: 'SG-250693', targetProduct: '美团RTB广告', amount: 15094.34, transferDate: '2026-01-20', description: '支付大粮美团 25年12月RTB 隔性营销广告 SG-250693', subject: '', account: '', creator: '黄云春', importTime: '2026-01-20' },
]

// 库存明细（时间用近期 2026-01）
export const inventoryDetail = (_projectId: string) => [
  { id: '1', date: '2026-01-05', type: '平台成本', platform: '支付宝优惠券', amount: 15000, balance: 135000 },
  { id: '2', date: '2026-01-08', type: '平台结算', platform: '-', amount: -30000, balance: 105000 },
  { id: '3', date: '2026-01-10', type: '请款', platform: '-', amount: 50000, balance: 155000 },
  { id: '4', date: '2026-01-12', type: '调整单生效', platform: '优惠券', amount: -5000, balance: 150000 },
]

// 调整单（时间用近期 2026-01）
export const adjustments = [
  { id: 'ADJ001', platform: '支付宝', sourceType: '调整关联项目', traceId: 'tr-001', originalProject: 'SG-230489', targetProject: 'SG-231553', amount: -5200, period: '2026-01', operator: '张三', operatorTime: '2026-01-10 14:30', status: 'pending' },
  { id: 'ADJ002', platform: '支付宝', sourceType: '修改活动ID', traceId: 'tr-002', originalProject: 'SG-232455', targetProject: 'SG-232455', amount: 1200, period: '2026-01', operator: '李四', operatorTime: '2026-01-11 09:15', status: 'confirmed' },
  { id: 'ADJ003', platform: '抖音来客', sourceType: '新建活动', traceId: null, originalProject: '-', targetProject: 'SG-233090', amount: 8000, period: '2026-02', operator: '王五', operatorTime: '2026-01-12 16:00', status: 'rejected', rejectReason: '项目号填写错误' },
]

// 库存变更过程（客户/项目参考库存总表，时间 2026-01）
export const changeTrace = [
  { id: '1', changeTime: '2026-01-13 10:00', changeType: '平台成本入库', customer: '联合利华', project: 'SG-230489', amount: 35000, balanceBefore: 165000, balanceAfter: 200000, source: '优惠券-支付宝', traceId: null, operator: '系统' },
  { id: '2', changeTime: '2026-01-12 16:00', changeType: '调整单生效', customer: '联合利华', project: 'SG-230489', amount: -5200, balanceBefore: 170200, balanceAfter: 165000, source: '调整单ADJ001', traceId: 'tr-001', operator: '财务-赵六' },
  { id: '3', changeTime: '2026-01-10 14:30', changeType: '请款', customer: '联合利华', project: 'SG-230489', amount: 50000, balanceBefore: 120200, balanceAfter: 170200, source: 'PMS请款', traceId: null, operator: '张三' },
  { id: '4', changeTime: '2026-01-08 09:00', changeType: '平台结算', customer: '联合利华', project: 'SG-230489', amount: -30000, balanceBefore: 150200, balanceAfter: 120200, source: '结算单ST001', traceId: null, operator: '李四' },
]

// 未匹配成本（时间 2026-01）
export const unmatchedCosts = [
  { id: '1', platform: '微信', costTime: '2026-01-08', amount: 3200, missingInfo: '无项目', registerTime: '2026-01-09', owner: '运营-张三', overdue: false },
  { id: '2', platform: '微信小店', costTime: '2026-01-05', amount: 1500, missingInfo: '无科目', registerTime: '2026-01-06', owner: '运营-李四', overdue: true },
  { id: '3', platform: '支付宝', costTime: '2026-01-10', amount: 5800, missingInfo: '映射失败', registerTime: '2026-01-11', owner: '运营-王五', overdue: false },
]

// 活动修改日志（平台：微信、微信小店、支付宝、抖音来客；项目号 SG-23xxxx/SG-24xxxx，时间用近期）
export const eventTrace = [
  { traceId: 'tr-001', eventCode: 'ACTIVITY_CHANGE_PROJECT', eventTime: '2026-01-10 14:30:00', operatorName: '张三', activityId: 'act_001', platform: '支付宝', sourceProject: 'SG-230489', targetProject: 'SG-231553', changeAmount: -5200, remark: '从项目SG-230489迁移至项目SG-231553, 项目转移成本金额: 5200' },
  { traceId: 'tr-002', eventCode: 'ACTIVITY_MODIFY_ALIPAY', eventTime: '2026-01-11 09:15:00', operatorName: '李四', activityId: 'act_002', platform: '支付宝', sourceProject: null, targetProject: 'SG-232455', changeAmount: 1200, remark: '活动ID变更,从old_id改为new_id,项目SG-232455发生成本变更,变更金额:1200' },
  { traceId: 'tr-003', eventCode: 'ACTIVITY_BIND_PROJECT', eventTime: '2026-01-12 11:00:00', operatorName: '王五', activityId: 'act_003', platform: '抖音来客', sourceProject: null, targetProject: 'SG-233090', changeAmount: 8000, remark: '项目SG-233090转入成本金额: 8000' },
  { traceId: 'tr-004', eventCode: 'ACTIVITY_CREATE', eventTime: '2026-01-09 16:45:00', operatorName: '张三', activityId: 'act_005', platform: '微信', sourceProject: null, targetProject: 'SG-230489', changeAmount: 3500, remark: '新建活动, 项目SG-230489转入成本金额: 3500' },
  { traceId: 'tr-005', eventCode: 'ACTIVITY_BIND_PROJECT', eventTime: '2026-01-08 10:00:00', operatorName: '赵六', activityId: 'act_006', platform: '支付宝', sourceProject: null, targetProject: null, changeAmount: null, remark: '无成本变更' },
  { traceId: 'tr-006', eventCode: 'ACTIVITY_CHANGE_PROJECT', eventTime: '2026-01-07 15:20:00', operatorName: '李四', activityId: 'act_007', platform: '微信小店', sourceProject: 'SG-230489', targetProject: 'SG-231553', changeAmount: null, remark: '无成本变更' },
  { traceId: 'tr-007', eventCode: 'ACTIVITY_MODIFY_ALIPAY', eventTime: '2026-01-06 11:30:00', operatorName: '王五', activityId: 'act_008', platform: '支付宝', sourceProject: null, targetProject: 'SG-230489', changeAmount: -800, remark: '券模板ID变更,从tpl_001改为tpl_002,项目SG-230489发生成本变更,变更金额:-800' },
]

// 成本变更日志
// 统计逻辑：平台推送累计成本 - 入账时系统记录的平台成本；差额=0无变动不记录，差额≠0新增日志
// 异常：入账有记录、推送无记录 且 项目未关闭 → 提示业务平台排查未推送原因
// 成本发生月份：账单成本产生的月份；应入库存周期=成本发生月份+1；实入库存周期=成本发生月份+2
export interface CostChangeLogRow {
  id: string
  costMonth: string       // 成本发生月份 yyyyMM（账单成本产生的月份）
  expectedArchiveCycle: string  // 应入库存周期 = 成本发生月份+1
  actualArchiveCycle: string    // 实入库存周期 = 成本发生月份+2
  createdAt: string       // 创建时间
  project: string
  customer: string
  product: string
  platform: string
  projectStatus: 'closed' | 'open'
  systemRecorded: number
  platformPushed: number | null
  diff: number | null
  status: 'changed' | 'abnormal'
  abnormalReason?: string
}
export const costChangeLogs: CostChangeLogRow[] = [
  { id: '1', costMonth: '202512', expectedArchiveCycle: '202601', actualArchiveCycle: '202602', createdAt: '2026-02-10 14:30:00', project: 'SG-230489', customer: '联合利华', product: '消费者数字化 营销>会员礼品采购', platform: '支付宝', projectStatus: 'open', systemRecorded: 85000, platformPushed: 87250, diff: 2250, status: 'changed' },
  { id: '2', costMonth: '202512', expectedArchiveCycle: '202601', actualArchiveCycle: '202602', createdAt: '2026-02-10 15:00:00', project: 'SG-230489', customer: '联合利华', product: '消费者数字化 营销>会员礼品采购', platform: '支付宝', projectStatus: 'open', systemRecorded: 87250, platformPushed: 87500, diff: 250, status: 'changed' },
  { id: '3', costMonth: '202512', expectedArchiveCycle: '202601', actualArchiveCycle: '202602', createdAt: '2026-02-11 09:00:00', project: 'SG-231553', customer: '嘉士伯', product: '消费者数字化 营销>SCD-微信支付', platform: '微信', projectStatus: 'open', systemRecorded: 22000, platformPushed: 21800, diff: -200, status: 'changed' },
  { id: '4', costMonth: '202512', expectedArchiveCycle: '202601', actualArchiveCycle: '202602', createdAt: '2026-02-11 10:30:00', project: 'SG-232455', customer: '中国移动(香港)', product: '消费者数字化 营销>会员礼品采购', platform: '抖音来客', projectStatus: 'open', systemRecorded: 38000, platformPushed: null, diff: null, status: 'abnormal', abnormalReason: '业务平台排查未推送原因' },
]

// 截单配置
export const cutoffConfig = [
  { platform: '抖音来客', cutoffDay: 5, remark: '截单后成本进下周期' },
  { platform: '京东到家', cutoffDay: 10, remark: '财务要求' },
  { platform: '美团闪购', cutoffDay: 1, remark: 'T+1出账' },
]
