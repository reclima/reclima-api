/*
  Warnings:

  - You are about to drop the column `communeId` on the `FocalPoint` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "FocalPoint" DROP CONSTRAINT "FocalPoint_communeId_fkey";

-- AlterTable
ALTER TABLE "FocalPoint" DROP COLUMN "communeId";
