import { Logger, Module } from '@nestjs/common';

@Module({
  imports: [],
  controllers: [],
  providers: [Logger],
  exports: [Logger],
})
export class AppModule {}
