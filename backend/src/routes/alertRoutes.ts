import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { logger } from '../utils/logger';

const router = Router();

// 获取所有告警
router.get('/', asyncHandler(async (req, res) => {
  const { status, deviceId, limit = 50 } = req.query;
  logger.info('获取告警列表', { status, deviceId, limit });
  
  res.json({
    success: true,
    data: [
      {
        id: 'alert_1',
        deviceId: 'device_1',
        type: 'temperature_high',
        severity: 'warning',
        message: '温度过高',
        timestamp: new Date().toISOString(),
        status: 'active'
      }
    ],
    message: '告警列表获取成功'
  });
}));

// 获取单个告警
router.get('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  logger.info(`获取告警详情: ${id}`);
  
  res.json({
    success: true,
    data: {
      id,
      deviceId: 'device_1',
      type: 'temperature_high',
      severity: 'warning',
      message: '温度过高',
      description: '设备温度超过阈值',
      timestamp: new Date().toISOString(),
      status: 'active',
      resolvedAt: null
    },
    message: '告警详情获取成功'
  });
}));

// 创建告警
router.post('/', asyncHandler(async (req, res) => {
  const alertData = req.body;
  logger.info('创建新告警:', alertData);
  
  res.status(201).json({
    success: true,
    data: { id: 'new_alert_id', ...alertData },
    message: '告警创建成功'
  });
}));

// 更新告警状态
router.patch('/:id/status', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  logger.info(`更新告警状态: ${id}`, { status });
  
  res.json({
    success: true,
    data: { id, status },
    message: '告警状态更新成功'
  });
}));

// 获取告警统计
router.get('/stats/overview', asyncHandler(async (req, res) => {
  logger.info('获取告警统计');
  
  res.json({
    success: true,
    data: {
      total: 15,
      active: 3,
      resolved: 12,
      critical: 1,
      warning: 2,
      info: 0
    },
    message: '告警统计获取成功'
  });
}));

export default router;