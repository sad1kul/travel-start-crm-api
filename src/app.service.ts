import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  health() {
    return {
      name: 'Travel CRM API',
      version: '1.0.0',
      status: 'ok',
      time: new Date().toISOString(),
    };
  }
}
