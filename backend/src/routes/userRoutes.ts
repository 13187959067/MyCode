import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { logger } from '../utils/logger';

const router = Router();

// 用户注册
router.post('/register', asyncHandler(async (req, res) => {
  const userData = req.body;
  logger.info('用户注册:', { email: userData.email });
  res.status(201).json({
    success: true,
    data: { id: 'new_user_id', email: userData.email },
    message: '用户注册成功'
  });
}));

// 用户登录
router.post('/login', asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  logger.info('用户登录:', { email });
  res.json({
    success: true,
    data: {
      token: 'jwt_token_here',
      user: { id: 'user_id', email }
    },
    message: '登录成功'
  });
}));

// 获取用户信息
router.get('/profile', asyncHandler(async (req, res) => {
  logger.info('获取用户信息');
  res.json({
    success: true,
    data: {
      id: 'user_id',
      email: 'user@example.com',
      name: '示例用户',
      role: 'admin'
    },
    message: '用户信息获取成功'
  });
}));

export default router;