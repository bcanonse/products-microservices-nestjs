import { Logger, Module } from '@nestjs/common';

import { ProductsController } from '@products/products.controller';
import { ProductsService } from '@products/products.service';

@Module({
  controllers: [ProductsController],
  providers: [ProductsService, Logger],
})
export class ProductsModule {}
