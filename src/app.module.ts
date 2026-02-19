import { Logger, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Entities } from '@products/entities';
import { ProductsModule } from '@products/products.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'products.sqlite',
      entities: [...Entities],
      migrations: ['src/migrations/*.ts'],
      synchronize: false,
      logging: true,
    }),
    ProductsModule,
  ],
  controllers: [],
  providers: [Logger],
  exports: [Logger],
})
export class AppModule {}
