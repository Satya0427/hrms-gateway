import axios, { AxiosInstance } from 'axios';
import logger from '../config/logger';
import { env } from '../config/env';

interface ProxyTarget {
  name: string;
  url: string;
}

class MicroserviceProxy {
  private clients: Map<string, AxiosInstance> = new Map();

  constructor() {
    this.initializeClients();
  }

  private initializeClients(): void {
    const services: ProxyTarget[] = [
      { name: 'auth', url: env.MICROSERVICES.AUTH },
      { name: 'user', url: env.MICROSERVICES.USER },
      { name: 'hr', url: env.MICROSERVICES.HR },
      { name: 'attendance', url: env.MICROSERVICES.ATTENDANCE },
      { name: 'payroll', url: env.MICROSERVICES.PAYROLL },
    ];

    services.forEach((service) => {
      const client = axios.create({
        baseURL: service.url,
        timeout: 30000,
        headers: {
          'Content-Type': 'application/json',
        },
      });

      // Add response interceptor for error handling
      client.interceptors.response.use(
        (response) => response,
        (error) => {
          logger.error(`Error in ${service.name} service:`, error.message);
          return Promise.reject(error);
        }
      );

      this.clients.set(service.name, client);
      logger.info(`Microservice client initialized for ${service.name} at ${service.url}`);
    });
  }

  public getClient(serviceName: string): AxiosInstance {
    const client = this.clients.get(serviceName.toLowerCase());
    if (!client) {
      throw new Error(`Microservice client for '${serviceName}' not found`);
    }
    return client;
  }

  public async proxyRequest(
    serviceName: string,
    method: string,
    path: string,
    data?: any,
    headers?: any
  ): Promise<any> {
    try {
      const client = this.getClient(serviceName);
      const response = await client({
        method: method.toUpperCase() as any,
        url: path,
        data,
        headers,
      });
      return response.data;
    } catch (error: any) {
      logger.error(`Proxy error for ${serviceName}:`, error.message);
      throw error;
    }
  }
}

export default new MicroserviceProxy();
