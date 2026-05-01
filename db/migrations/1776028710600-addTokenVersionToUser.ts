import { MigrationInterface, QueryRunner } from "typeorm";

export class AddTokenVersionToUser1776028710600 implements MigrationInterface {
    name = 'AddTokenVersionToUser1776028710600'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "tokenVersion"`);
        await queryRunner.query(`ALTER TABLE "users" ADD "tokenVersion" uuid NOT NULL DEFAULT gen_random_uuid()`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "tokenVersion"`);
        await queryRunner.query(`ALTER TABLE "users" ADD "tokenVersion" integer NOT NULL DEFAULT '0'`);
    }

}
