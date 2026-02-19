import type { MigrationInterface } from 'typeorm/migration/MigrationInterface';
import type { QueryRunner } from 'typeorm/query-runner/QueryRunner';

export class AlterTableProduct1771475880923 implements MigrationInterface {
  name = 'AlterTableProduct1771475880923';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "temporary_product" ("id" varchar PRIMARY KEY NOT NULL, "name" varchar(255) NOT NULL, "price" float NOT NULL, "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "updatedAt" datetime NOT NULL DEFAULT (datetime('now')))`,
    );
    await queryRunner.query(
      `INSERT INTO "temporary_product"("id", "name", "price", "createdAt", "updatedAt") SELECT "id", "name", "price", "createdAt", "updatedAt" FROM "product"`,
    );
    await queryRunner.query(`DROP TABLE "product"`);
    await queryRunner.query(
      `ALTER TABLE "temporary_product" RENAME TO "product"`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "product" RENAME TO "temporary_product"`,
    );
    await queryRunner.query(
      `CREATE TABLE "product" ("id" varchar PRIMARY KEY NOT NULL, "name" varchar(255) NOT NULL, "price" float NOT NULL, "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "updatedAt" datetime NOT NULL DEFAULT (datetime('now')))`,
    );
    await queryRunner.query(
      `INSERT INTO "product"("id", "name", "price", "createdAt", "updatedAt") SELECT "id", "name", "price", "createdAt", "updatedAt" FROM "temporary_product"`,
    );
    await queryRunner.query(`DROP TABLE "temporary_product"`);
  }
}
