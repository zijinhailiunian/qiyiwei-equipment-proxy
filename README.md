# 企业微信设备管理系统代理服务器

这是一个用于解决CORS跨域问题的代理服务器，专为企业微信设备管理系统设计。

## 功能特性

- ✅ 解决前端跨域访问API的问题
- ✅ 支持静态文件服务
- ✅ 自动添加CORS头
- ✅ 请求/响应日志记录
- ✅ 健康检查端点
- ✅ 支持SPA路由

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动服务器

```bash
# 生产环境
npm start

# 开发环境（自动重启）
npm run dev
```

### 访问地址

- 代理服务器: http://localhost:8080
- H5应用: http://localhost:8080/h5/
- API代理: http://localhost:8080/index.php/api/*
- 健康检查: http://localhost:8080/health

## 配置说明

### 环境变量

- `PORT`: 服务器端口，默认8080

### API代理配置

- 目标服务器: `https://work.meyronn.com`
- 代理路径: `/index.php/api/*`
- 支持HTTPS
- 自动处理CORS

## 部署说明

### 本地部署

1. 克隆仓库
2. 安装依赖: `npm install`
3. 启动服务: `npm start`

### Docker部署

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 8080
CMD ["npm", "start"]
```

## 故障排除

### 常见问题

1. **端口被占用**: 修改PORT环境变量
2. **CORS错误**: 检查origin配置
3. **代理失败**: 检查目标服务器连接

### 日志查看

服务器会输出详细的请求/响应日志，便于调试。

## 技术栈

- Node.js
- Express.js
- http-proxy-middleware
- CORS

## 许可证

MIT License