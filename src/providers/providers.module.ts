import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MockProviderService } from './mock/mock-provider.service';

const PROVIDER_TOKEN = 'PROVIDER_ADAPTER';

@Module({
  imports: [ConfigModule],
  providers: [
    {
      provide: PROVIDER_TOKEN,
      useClass: MockProviderService,
    },
    MockProviderService,
  ],
  exports: [PROVIDER_TOKEN],
})
export class ProvidersModule {}

export { PROVIDER_TOKEN };
