import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';

export interface AppError extends Error {
  statusCode?: number;
  isOperational?: boolean;
}

export const errorHandler = (
  err: AppError,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  let error = { ...err };
  error.message = err.message;

  // 记录错误日志
  logger.error('错误详情:', {
    message: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
    ip: req.ip,
    userAgent: req.get('User-Agent')
  });

  // Mongoose 验证错误
  if (err.name === 'ValidationError') {
    const message = Object.values((err as any).errors).map((val: any) => val.message).join(', ');
    error.message = message;
    error.statusCode = 400;
  }

  // Mongoose 重复键错误
  if ((err as any).code === 11000) {
    error.message = '数据已存在';
    error.statusCode = 400;
  }

  // Mongoose 无效 ObjectId
  if (err.name === 'CastError') {
    error.message = '无效的ID格式';
    error.statusCode = 400;
  }

  // JWT 错误
  if (err.name === 'JsonWebTokenError') {
    error.message = '无效的令牌';
    error.statusCode = 401;
  }

  if (err.name === 'TokenExpiredError') {
    error.message = '令牌已过期';
    error.statusCode = 401;
  }

  // 默认错误
  const statusCode = error.statusCode || 500;
  const message = error.message || '服务器内部错误';

  res.status(statusCode).json({
    success: false,
    error: {
      message,
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    }
  });
};

// 异步错误包装器
export const asyncHandler = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

// 404 错误处理
export const notFound = (req: Request, res: Response, next: NextFunction): void => {
  const error = new Error(`接口不存在 - ${req.originalUrl}`) as AppError;
  error.statusCode = 404;
  next(error);
};