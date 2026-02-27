import { Layout, Menu } from 'antd'
import { useNavigate, useLocation, Routes, Route, Navigate } from 'react-router-dom'
import {
  DashboardOutlined,
  SwapOutlined,
  HistoryOutlined,
  AuditOutlined,
  DollarOutlined,
  SettingOutlined,
  ApiOutlined,
  NodeIndexOutlined,
} from '@ant-design/icons'

// PMS 库存模块
import DynamicInventory from './pages/pms/DynamicInventory'
import ArchivedInventory from './pages/pms/ArchivedInventory'
import Transfer from './pages/pms/Transfer'
import Snapshot from './pages/pms/Snapshot'
import BusinessCost from './pages/pms/BusinessCost'
import CostChangeLog from './pages/pms/CostChangeLog'
import Mapping from './pages/config/Mapping'
// 业务端 - 活动修改日志
import EventTrace from './pages/coupon/EventTrace'

const { Header, Sider, Content } = Layout

const menuItems = [
  { key: 'inventory', label: '库存管理', icon: <DashboardOutlined />, children: [
    { key: '/inventory/dynamic', label: '动态库存', icon: <DashboardOutlined /> },
    { key: '/inventory/archived', label: '入账库存', icon: <HistoryOutlined /> },
    { key: '/inventory/cost-change-log', label: '成本变更日志', icon: <AuditOutlined /> },
    { key: '/inventory/transfer', label: '库存转移', icon: <SwapOutlined /> },
    { key: '/inventory/snapshot', label: '历史快照', icon: <HistoryOutlined /> },
    { key: '/inventory/business-cost', label: '业务成本', icon: <DollarOutlined /> },
  ]},
  { key: 'config', label: '配置', icon: <SettingOutlined />, children: [
    { key: '/config/mapping', label: '平台项目产品匹配', icon: <ApiOutlined /> },
  ]},
  { key: 'coupon', label: '业务端', icon: <NodeIndexOutlined />, children: [
    { key: '/coupon/event-trace', label: '活动修改日志', icon: <AuditOutlined /> },
  ]},
]

export default function App() {
  const navigate = useNavigate()
  const location = useLocation()
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ display: 'flex', alignItems: 'center', background: '#001529', padding: '0 24px' }}>
        <span style={{ color: '#fff', fontSize: 18, fontWeight: 600 }}>PMS 库存管理</span>
      </Header>
      <Layout>
        <Sider width={220} style={{ background: '#fff' }}>
          <Menu
            mode="inline"
            selectedKeys={[location.pathname]}
            defaultOpenKeys={['inventory', 'config', 'coupon']}
            style={{ height: '100%', borderRight: 0 }}
            items={menuItems}
            onClick={({ key }) => navigate(key)}
          />
        </Sider>
        <Content style={{ padding: 24, background: '#f0f2f5' }}>
          <Routes>
            <Route path="/" element={<Navigate to="/inventory/dynamic" replace />} />
            <Route path="/inventory/dynamic" element={<DynamicInventory />} />
            <Route path="/inventory/archived" element={<ArchivedInventory />} />
            <Route path="/inventory/cost-change-log" element={<CostChangeLog />} />
            <Route path="/inventory/transfer" element={<Transfer />} />
            <Route path="/inventory/snapshot" element={<Snapshot />} />
            <Route path="/inventory/business-cost" element={<BusinessCost />} />
            <Route path="/config/mapping" element={<Mapping />} />
            <Route path="/coupon/event-trace" element={<EventTrace />} />
          </Routes>
        </Content>
      </Layout>
    </Layout>
  )
}
