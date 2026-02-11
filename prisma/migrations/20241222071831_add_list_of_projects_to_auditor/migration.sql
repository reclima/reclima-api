/*
  Warnings:

  - You are about to drop the column `projectId` on the `Auditor` table. All the data in the column will be lost.
  - The primary key for the `_ProjectNeighborhood` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - A unique constraint covering the columns `[A,B]` on the table `_ProjectNeighborhood` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE "Auditor" DROP CONSTRAINT "Auditor_projectId_fkey";

-- AlterTable
ALTER TABLE "Auditor" DROP COLUMN "projectId";

-- AlterTable
ALTER TABLE "_ProjectNeighborhood" DROP CONSTRAINT "_ProjectNeighborhood_AB_pkey";

-- CreateTable
CREATE TABLE "_AuditorProject" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "_AuditorProject_AB_unique" ON "_AuditorProject"("A", "B");

-- CreateIndex
CREATE INDEX "_AuditorProject_B_index" ON "_AuditorProject"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_ProjectNeighborhood_AB_unique" ON "_ProjectNeighborhood"("A", "B");

-- AddForeignKey
ALTER TABLE "_AuditorProject" ADD CONSTRAINT "_AuditorProject_A_fkey" FOREIGN KEY ("A") REFERENCES "Auditor"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_AuditorProject" ADD CONSTRAINT "_AuditorProject_B_fkey" FOREIGN KEY ("B") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;
