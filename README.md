# PMS 库存管理

PMS 库存管理前端项目，包含动态库存、入账库存、业务成本、成本变更日志等模块。

## 技术栈

- React 18 + TypeScript
- Vite 7
- Ant Design 6
- React Router 7

## 本地运行

```bash
cd pms-frontend
npm install
npm run dev
```

访问 http://localhost:5173

## Netlify 部署

项目已配置 `netlify.toml`，支持在 [Netlify](https://www.netlify.com/) 一键部署：

1. 登录 [Netlify](https://app.netlify.com/)
2. 点击 **Add new site** → **Import an existing project**
3. 选择 **GitHub** 并授权，选择 `SuperCup/Inventory-Management` 仓库
4. 构建配置将自动读取 `netlify.toml`：
   - **Base directory**: `pms-frontend`
   - **Build command**: `npm run build`
   - **Publish directory**: `pms-frontend/dist`
5. 点击 **Deploy site** 完成部署

部署完成后，Netlify 会分配一个 `*.netlify.app` 域名供外部访问。
