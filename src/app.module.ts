import { Module } from '@nestjs/common';
import { CredentialController } from './credential/credential.controller';
import { WahaController } from './xapps/discord/waha.controller';
import { HttpModule } from '@nestjs/axios';

@Module({
   imports: [HttpModule],
  controllers: [CredentialController,WahaController],
  providers: [],
})
export class AppModule {}
