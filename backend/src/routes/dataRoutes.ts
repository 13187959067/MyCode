import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { logger } from '../utils/logger';

const router = Router();

// 获取设备数据
router.get('/device/:deviceId', asyncHandler(async (req, res) => {
  const { deviceId } = req.params;
  const { start, end, limit = 100 } = req.query;
  logger.info(`获取设备数据: ${deviceId}`, { start, end, limit });
  
  res.json({
    success: true,
    data: [
      {
        timestamp: new Date().toISOString(),
        temperature: 25.5,
        humidity: 60.2,
        pressure: 1013.25
      }
    ],
    message: '设备数据获取成功'
  });
}));

// 获取实时数据
router.get('/realtime/:deviceId', asyncHandler(async (req, res) => {
  const { deviceId } = req.params;
  logger.info(`获取实时数据: ${deviceId}`);
  
  res.json({
    success: true,
    data: {
      deviceId,
      timestamp: new Date().toISOString(),
      temperature: 25.5,
      humidity: 60.2,
      pressure: 1013.25,
      status: 'online'
    },
    message: '实时数据获取成功'
  });
}));

// 获取数据统计
router.get('/stats/:deviceId', asyncHandler(async (req, res) => {
  const { deviceId } = req.params;
  const { period = '24h' } = req.query;
  logger.info(`获取数据统计: ${deviceId}`, { period });
  
  res.json({
    success: true,
    data: {
      deviceId,
      period,
      avgTemperature: 24.8,
      maxTemperature: 28.5,
      minTemperature: 21.2,
      avgHumidity: 58.5,
      dataPoints: 1440
    },
    message: '数据统计获取成功'
  });
}));

export default router;