/*
  Warnings:

  - The primary key for the `_AuditorProject` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `_ProfilePermissions` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `_ProjectNeighborhood` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - A unique constraint covering the columns `[A,B]` on the table `_AuditorProject` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[A,B]` on the table `_ProfilePermissions` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[A,B]` on the table `_ProjectNeighborhood` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "_AuditorProject" DROP CONSTRAINT "_AuditorProject_AB_pkey";

-- AlterTable
ALTER TABLE "_ProfilePermissions" DROP CONSTRAINT "_ProfilePermissions_AB_pkey";

-- AlterTable
ALTER TABLE "_ProjectNeighborhood" DROP CONSTRAINT "_ProjectNeighborhood_AB_pkey";

-- CreateIndex
CREATE UNIQUE INDEX "_AuditorProject_AB_unique" ON "_AuditorProject"("A", "B");

-- CreateIndex
CREATE UNIQUE INDEX "_ProfilePermissions_AB_unique" ON "_ProfilePermissions"("A", "B");

-- CreateIndex
CREATE UNIQUE INDEX "_ProjectNeighborhood_AB_unique" ON "_ProjectNeighborhood"("A", "B");
