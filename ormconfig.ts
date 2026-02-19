import { DataSource } from 'typeorm';

import { Product } from './src/products/entities/product.entity';

export default new DataSource({
  type: 'sqlite',
  database: 'products.sqlite',
  entities: [Product],
  migrations: ['src/migrations/*.ts'],
  synchronize: false,
});
