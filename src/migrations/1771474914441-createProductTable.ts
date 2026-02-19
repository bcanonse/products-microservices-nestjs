import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateProductTable1771474914441 implements MigrationInterface {
  name = 'CreateProductTable1771474914441';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "product" ("id" varchar PRIMARY KEY NOT NULL DEFAULT (uuid_generate_v4()), "name" varchar(255) NOT NULL, "price" float NOT NULL, "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "updatedAt" datetime NOT NULL DEFAULT (datetime('now')))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "product"`);
  }
}
