import { Logger, Module } from '@nestjs/common';

import { ProductsModule } from '@products/products.module';

@Module({
  imports: [ProductsModule],
  controllers: [],
  providers: [Logger],
  exports: [Logger],
})
export class AppModule {}
