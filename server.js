const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080;

// 启用CORS
app.use(cors({
  origin: ['http://localhost:8080', 'http://127.0.0.1:8080'],
  credentials: true
}));

// 静态文件服务
app.use('/h5', express.static(path.join(__dirname, 'public')));

// API代理配置
const apiProxy = createProxyMiddleware({
  target: 'https://work.meyronn.com',
  changeOrigin: true,
  secure: true,
  logLevel: 'info',
  onError: (err, req, res) => {
    console.error('代理错误:', err.message);
    res.status(500).json({ error: '代理服务器错误', message: err.message });
  },
  onProxyReq: (proxyReq, req, res) => {
    console.log(`代理请求: ${req.method} ${req.url}`);
    // 添加必要的请求头
    proxyReq.setHeader('User-Agent', 'Equipment-Management-System/2.0');
  },
  onProxyRes: (proxyRes, req, res) => {
    console.log(`代理响应: ${proxyRes.statusCode} ${req.url}`);
    // 添加CORS头
    proxyRes.headers['Access-Control-Allow-Origin'] = '*';
    proxyRes.headers['Access-Control-Allow-Methods'] = 'GET,PUT,POST,DELETE,OPTIONS';
    proxyRes.headers['Access-Control-Allow-Headers'] = 'Content-Type, Authorization, token';
  }
});

// 应用API代理
app.use('/index.php/api', apiProxy);

// 健康检查端点
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 处理SPA路由
app.get('/h5/*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/index.html'));
});

// 根路径重定向
app.get('/', (req, res) => {
  res.json({
    message: '企业微信设备管理系统代理服务器',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      api: '/index.php/api/*',
      h5: '/h5/*'
    }
  });
});

app.listen(PORT, () => {
  console.log(`🚀 代理服务器运行在 http://localhost:${PORT}`);
  console.log(`📱 H5应用访问地址: http://localhost:${PORT}/h5/`);
  console.log(`🔗 API代理地址: http://localhost:${PORT}/index.php/api/*`);
  console.log(`✅ 健康检查: http://localhost:${PORT}/health`);
});

module.exports = app;