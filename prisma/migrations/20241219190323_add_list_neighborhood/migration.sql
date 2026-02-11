/*
  Warnings:

  - You are about to drop the column `neighborhoodId` on the `Project` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "Project" DROP CONSTRAINT "Project_neighborhoodId_fkey";

-- AlterTable
ALTER TABLE "Project" DROP COLUMN "neighborhoodId";

-- CreateTable
CREATE TABLE "_ProjectNeighborhood" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_ProjectNeighborhood_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_ProjectNeighborhood_B_index" ON "_ProjectNeighborhood"("B");

-- AddForeignKey
ALTER TABLE "_ProjectNeighborhood" ADD CONSTRAINT "_ProjectNeighborhood_A_fkey" FOREIGN KEY ("A") REFERENCES "Neighborhood"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ProjectNeighborhood" ADD CONSTRAINT "_ProjectNeighborhood_B_fkey" FOREIGN KEY ("B") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;
