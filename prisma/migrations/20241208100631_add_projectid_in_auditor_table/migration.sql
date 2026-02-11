/*
  Warnings:

  - Added the required column `projectId` to the `Auditor` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Auditor" ADD COLUMN     "projectId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "Auditor" ADD CONSTRAINT "Auditor_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
