/*
  Warnings:

  - You are about to drop the column `projectId` on the `Complaint` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "Complaint" DROP CONSTRAINT "Complaint_projectId_fkey";

-- AlterTable
ALTER TABLE "Complaint" DROP COLUMN "projectId";
