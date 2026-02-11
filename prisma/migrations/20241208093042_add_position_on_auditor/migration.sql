/*
  Warnings:

  - Added the required column `position` to the `Auditor` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Auditor" ADD COLUMN     "position" TEXT NOT NULL;
