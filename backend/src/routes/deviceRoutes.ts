import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { logger } from '../utils/logger';

const router = Router();

// 获取所有设备
router.get('/', asyncHandler(async (req, res) => {
  logger.info('获取设备列表');
  res.json({
    success: true,
    data: [],
    message: '设备列表获取成功'
  });
}));

// 获取单个设备
router.get('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  logger.info(`获取设备详情: ${id}`);
  res.json({
    success: true,
    data: { id, name: '示例设备' },
    message: '设备详情获取成功'
  });
}));

// 创建设备
router.post('/', asyncHandler(async (req, res) => {
  const deviceData = req.body;
  logger.info('创建新设备:', deviceData);
  res.status(201).json({
    success: true,
    data: { id: 'new_device_id', ...deviceData },
    message: '设备创建成功'
  });
}));

// 更新设备
router.put('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updateData = req.body;
  logger.info(`更新设备: ${id}`, updateData);
  res.json({
    success: true,
    data: { id, ...updateData },
    message: '设备更新成功'
  });
}));

// 删除设备
router.delete('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  logger.info(`删除设备: ${id}`);
  res.json({
    success: true,
    message: '设备删除成功'
  });
}));

// 获取设备状态
router.get('/:id/status', asyncHandler(async (req, res) => {
  const { id } = req.params;
  logger.info(`获取设备状态: ${id}`);
  res.json({
    success: true,
    data: {
      id,
      status: 'online',
      lastSeen: new Date().toISOString(),
      battery: 85,
      signal: -45
    },
    message: '设备状态获取成功'
  });
}));

export default router;