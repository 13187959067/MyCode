import mqtt, { MqttClient, IClientOptions } from 'mqtt';
import { logger } from '../utils/logger';

const MQTT_BROKER_URL = process.env.MQTT_BROKER_URL || 'mqtt://localhost:1883';
const MQTT_USERNAME = process.env.MQTT_USERNAME;
const MQTT_PASSWORD = process.env.MQTT_PASSWORD;

let mqttClient: MqttClient;

export const connectMQTT = async (): Promise<void> => {
  try {
    const options: IClientOptions = {
      clientId: `iot_backend_${Math.random().toString(16).slice(3)}`,
      clean: true,
      connectTimeout: 4000,
      reconnectPeriod: 1000,
      keepalive: 60,
      rejectUnauthorized: false
    };

    if (MQTT_USERNAME && MQTT_PASSWORD) {
      options.username = MQTT_USERNAME;
      options.password = MQTT_PASSWORD;
    }

    mqttClient = mqtt.connect(MQTT_BROKER_URL, options);

    mqttClient.on('connect', () => {
      logger.info('MQTT 连接成功');
      
      // 订阅设备数据主题
      mqttClient.subscribe('devices/+/data', (err) => {
        if (err) {
          logger.error('MQTT 订阅失败:', err);
        } else {
          logger.info('MQTT 订阅设备数据主题成功');
        }
      });

      // 订阅设备状态主题
      mqttClient.subscribe('devices/+/status', (err) => {
        if (err) {
          logger.error('MQTT 订阅失败:', err);
        } else {
          logger.info('MQTT 订阅设备状态主题成功');
        }
      });
    });

    mqttClient.on('message', (topic, message) => {
      try {
        const data = JSON.parse(message.toString());
        logger.info(`收到 MQTT 消息: ${topic}`, data);
        
        // 这里可以添加消息处理逻辑
        // 例如：保存到数据库、发送到前端等
        
      } catch (error) {
        logger.error('MQTT 消息解析失败:', error);
      }
    });

    mqttClient.on('error', (err) => {
      logger.error('MQTT 错误:', err);
    });

    mqttClient.on('reconnect', () => {
      logger.warn('MQTT 正在重连...');
    });

    mqttClient.on('close', () => {
      logger.warn('MQTT 连接关闭');
    });

  } catch (error) {
    logger.error('MQTT 连接失败:', error);
    throw error;
  }
};

export const getMQTTClient = (): MqttClient => {
  if (!mqttClient) {
    throw new Error('MQTT 客户端未初始化');
  }
  return mqttClient;
};

export const publishMessage = (topic: string, message: any): void => {
  try {
    if (mqttClient && mqttClient.connected) {
      mqttClient.publish(topic, JSON.stringify(message));
      logger.info(`MQTT 发布消息: ${topic}`);
    } else {
      logger.warn('MQTT 客户端未连接，无法发布消息');
    }
  } catch (error) {
    logger.error('MQTT 发布消息失败:', error);
  }
};

export const disconnectMQTT = async (): Promise<void> => {
  try {
    if (mqttClient) {
      mqttClient.end();
      logger.info('MQTT 连接已关闭');
    }
  } catch (error) {
    logger.error('关闭 MQTT 连接时出错:', error);
    throw error;
  }
};