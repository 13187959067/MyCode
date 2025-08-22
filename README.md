# IoT物联网项目

这是一个完整的物联网项目，包含前端监控界面和后端数据处理服务。

## 项目结构

```
├── frontend/          # 前端React应用
│   ├── src/
│   ├── public/
│   └── package.json
├── backend/           # 后端Node.js服务
│   ├── src/
│   ├── config/
│   └── package.json
├── database/          # 数据库脚本和配置
├── docs/             # 项目文档
└── docker/           # Docker配置文件
```

## 功能特性

- 🔌 设备连接管理
- 📊 实时数据监控
- 📈 历史数据图表
- 🔔 告警通知系统
- 🔐 用户认证授权
- 📱 响应式设计

## 快速开始

### 后端启动
```bash
cd backend
npm install
npm run dev
```

### 前端启动
```bash
cd frontend
npm install
npm start
```

## 技术栈

- **前端**: React + TypeScript + Ant Design
- **后端**: Node.js + Express + TypeScript
- **数据库**: MongoDB + Redis
- **消息队列**: MQTT
- **容器化**: Docker + Docker Compose