import { Injectable } from '@nestjs/common';
import { version } from 'os';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello Luis Arias!';
  }

  getHealt():any{
    return{
      service: 'resistance-api',
      auror: 'Luis Arias',
      version: '0.0.1'

    };
  }
}
