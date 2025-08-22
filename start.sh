#!/bin/bash

echo "🚀 IoT物联网项目启动脚本"
echo "================================"

# 检查Docker是否安装
if ! command -v docker &> /dev/null; then
    echo "❌ Docker未安装，请先安装Docker"
    exit 1
fi

if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose未安装，请先安装Docker Compose"
    exit 1
fi

echo "✅ Docker环境检查通过"

# 创建必要的目录
echo "📁 创建必要的目录..."
mkdir -p docker/mongodb
mkdir -p docker/redis
mkdir -p docker/mosquitto
mkdir -p docker/nginx
mkdir -p backend/logs

# 复制配置文件
echo "⚙️  复制配置文件..."
cp -r docker/backend docker/
cp -r docker/frontend docker/

# 启动服务
echo "🐳 启动Docker服务..."
cd docker
docker-compose up -d

echo "⏳ 等待服务启动..."
sleep 10

# 检查服务状态
echo "🔍 检查服务状态..."
docker-compose ps

echo ""
echo "🎉 项目启动完成！"
echo "================================"
echo "📊 前端地址: http://localhost:3000"
echo "🔧 后端地址: http://localhost:5000"
echo "📊 MongoDB: localhost:27017"
echo "🔴 Redis: localhost:6379"
echo "📡 MQTT: localhost:1883"
echo ""
echo "📝 查看日志: docker-compose logs -f"
echo "🛑 停止服务: docker-compose down"
echo "================================"