# IoT项目问题诊断与解决方案

## 常见问题及解决方案

### 1. 后端服务启动失败

#### 问题描述
```
Error: Cannot find module './config/database'
```

#### 原因分析
- 缺少必要的配置文件
- 依赖未正确安装
- TypeScript编译失败

#### 解决方案
```bash
# 1. 安装依赖
cd backend
npm install

# 2. 编译TypeScript
npm run build

# 3. 检查配置文件是否存在
ls -la src/config/

# 4. 启动开发模式
npm run dev
```

### 2. 数据库连接失败

#### 问题描述
```
MongoDB connection failed: connect ECONNREFUSED 127.0.0.1:27017
```

#### 原因分析
- MongoDB服务未启动
- 连接字符串错误
- 网络配置问题

#### 解决方案
```bash
# 1. 检查MongoDB服务状态
sudo systemctl status mongod

# 2. 启动MongoDB服务
sudo systemctl start mongod

# 3. 检查端口是否开放
netstat -tlnp | grep 27017

# 4. 使用Docker启动MongoDB
docker run -d -p 27017:27017 --name mongodb mongo:7.0
```

### 3. Redis连接失败

#### 问题描述
```
Redis connection failed: connect ECONNREFUSED 127.0.0.1:6379
```

#### 解决方案
```bash
# 1. 检查Redis服务状态
sudo systemctl status redis

# 2. 启动Redis服务
sudo systemctl start redis

# 3. 使用Docker启动Redis
docker run -d -p 6379:6379 --name redis redis:7.2-alpine
```

### 4. MQTT连接失败

#### 问题描述
```
MQTT connection failed: connect ECONNREFUSED 127.0.0.1:1883
```

#### 解决方案
```bash
# 1. 使用Docker启动Mosquitto
docker run -d -p 1883:1883 -p 9001:9001 --name mosquitto eclipse-mosquitto:2.0

# 2. 检查MQTT配置
cat docker/mosquitto/mosquitto.conf
```

### 5. 前端构建失败

#### 问题描述
```
Module not found: Can't resolve './components/Layout'
```

#### 原因分析
- 组件文件不存在
- 导入路径错误
- TypeScript类型错误

#### 解决方案
```bash
# 1. 检查组件文件是否存在
ls -la frontend/src/components/

# 2. 安装依赖
cd frontend
npm install

# 3. 检查TypeScript错误
npm run lint

# 4. 启动开发模式
npm start
```

### 6. 端口冲突

#### 问题描述
```
Error: listen EADDRINUSE: address already in use :::5000
```

#### 解决方案
```bash
# 1. 查找占用端口的进程
lsof -i :5000

# 2. 杀死进程
kill -9 <PID>

# 3. 或者修改端口配置
# 在 .env 文件中修改 PORT=5001
```

### 7. 权限问题

#### 问题描述
```
Error: EACCES: permission denied
```

#### 解决方案
```bash
# 1. 修改文件权限
chmod +x start.sh

# 2. 使用sudo运行（不推荐）
sudo npm start

# 3. 修复npm权限
npm config set prefix ~/.npm-global
export PATH=~/.npm-global/bin:$PATH
```

### 8. 内存不足

#### 问题描述
```
JavaScript heap out of memory
```

#### 解决方案
```bash
# 1. 增加Node.js内存限制
export NODE_OPTIONS="--max-old-space-size=4096"

# 2. 或者在package.json中添加
# "scripts": {
#   "start": "node --max-old-space-size=4096 dist/index.js"
# }
```

## 性能优化建议

### 1. 数据库优化
- 添加适当的索引
- 使用连接池
- 实现数据分页

### 2. 缓存策略
- 使用Redis缓存热点数据
- 实现数据预加载
- 设置合理的过期时间

### 3. 前端优化
- 实现组件懒加载
- 使用虚拟滚动处理大量数据
- 优化图片和静态资源

## 监控和日志

### 1. 应用监控
```bash
# 查看应用日志
tail -f backend/logs/combined.log

# 查看错误日志
tail -f backend/logs/error.log

# 查看Docker容器日志
docker-compose logs -f backend
```

### 2. 系统监控
```bash
# 查看系统资源使用
htop
iotop
nethogs

# 查看网络连接
netstat -tlnp
ss -tlnp
```

## 联系支持

如果遇到其他问题，请：
1. 查看日志文件获取详细错误信息
2. 检查配置文件是否正确
3. 确认所有依赖服务是否正常运行
4. 提交Issue到项目仓库