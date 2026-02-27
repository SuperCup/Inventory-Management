# PMS 库存管理 前端

基于库存管理3.0业务方案实现的完整前端，包含 PMS 库存模块与业务端事件追踪页面。

## 技术栈

- React 18 + TypeScript
- Vite 7
- Ant Design 6
- React Router 7

## 运行

```bash
npm install
npm run dev
```

访问 http://localhost:5173

## 已实现页面

### PMS 库存模块 (/inventory)

| 路由 | 页面 | 功能 |
|------|------|------|
| /inventory/dynamic | 动态库存 | 独立页面；无上期结余；筛选：截止历史某一日、客户、项目、产品；操作：刷新、导出 |
| /inventory/archived | 入账库存 | 独立页面；筛选：库存周期、库存金额、客户、项目、产品；操作：刷新、导出、库存转移、入账截止、成本变更日志、项目产品配置、业务成本 |
| /inventory/detail | 库存明细 | 按项目展示成本流水 |
| /inventory/transfer | 库存转移 | 跨项目调拨表单 |
| /inventory/snapshot | 历史快照 | 按月份查看归档库存 |
| /inventory/adjustments | 调整单 | 列表、审核、驳回、来源追溯 |
| /inventory/change-trace | 库存变更过程 | 审计追溯，追溯链路跳转事件追踪 |
| /inventory/unmatched-costs | 未匹配成本 | 待补齐归属清单，补齐弹窗 |
| /inventory/business-cost | 业务成本 | 业务账单归集视图 |

### 配置 (/config)

| 路由 | 页面 |
|------|------|
| /config/mapping | 平台项目产品匹配 |
| /config/archive | 截单与归档配置 |

### 业务端 (/coupon)

| 路由 | 页面 | 功能 |
|------|------|------|
| /coupon/event-trace | 活动修改日志 | 修改记录：新建活动、绑定项目、修改活动信息、项目变更等操作的追溯；备注按事件类型规范展示 |

## 数据说明

当前使用 `src/data/mock.ts` 中的 Mock 数据，与设计文档中的架构图、流程图口径一致。接入真实 API 时替换为接口调用即可。

## 交互流程

1. **库存总表 → 明细**：点击行进入库存明细
2. **待审核调整单**：卡片点击跳转调整单列表（待审核筛选）
3. **调整单 → 来源追溯**：点击「查看」跳转事件追踪页（按 traceId）
4. **库存变更过程 → 追溯链路**：点击「查看」跳转事件追踪页
5. **事件追踪**：支持 URL `?traceId=xxx` 预筛选，点击「详情」展开完整事件信息
