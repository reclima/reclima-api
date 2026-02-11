/*
  Warnings:

  - You are about to drop the column `focalPoints` on the `Project` table. All the data in the column will be lost.
  - You are about to drop the `SubProject` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_AuditorToProject` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `auditors` to the `Project` table without a default value. This is not possible if the table is not empty.
  - Added the required column `characteristics` to the `Project` table without a default value. This is not possible if the table is not empty.
  - Added the required column `contractor` to the `Project` table without a default value. This is not possible if the table is not empty.
  - Added the required column `endDate` to the `Project` table without a default value. This is not possible if the table is not empty.
  - Added the required column `neighborhoodId` to the `Project` table without a default value. This is not possible if the table is not empty.
  - Added the required column `startDate` to the `Project` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Complaint" DROP CONSTRAINT "Complaint_subProjectId_fkey";

-- DropForeignKey
ALTER TABLE "SubProject" DROP CONSTRAINT "SubProject_auditorId_fkey";

-- DropForeignKey
ALTER TABLE "SubProject" DROP CONSTRAINT "SubProject_neighborhoodId_fkey";

-- DropForeignKey
ALTER TABLE "SubProject" DROP CONSTRAINT "SubProject_projectId_fkey";

-- DropForeignKey
ALTER TABLE "_AuditorToProject" DROP CONSTRAINT "_AuditorToProject_A_fkey";

-- DropForeignKey
ALTER TABLE "_AuditorToProject" DROP CONSTRAINT "_AuditorToProject_B_fkey";

-- AlterTable
ALTER TABLE "Project" DROP COLUMN "focalPoints",
ADD COLUMN     "auditors" TEXT NOT NULL,
ADD COLUMN     "characteristics" TEXT NOT NULL,
ADD COLUMN     "contractor" TEXT NOT NULL,
ADD COLUMN     "endDate" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "neighborhoodId" TEXT NOT NULL,
ADD COLUMN     "startDate" TIMESTAMP(3) NOT NULL;

-- DropTable
DROP TABLE "SubProject";

-- DropTable
DROP TABLE "_AuditorToProject";

-- AddForeignKey
ALTER TABLE "Project" ADD CONSTRAINT "Project_neighborhoodId_fkey" FOREIGN KEY ("neighborhoodId") REFERENCES "Neighborhood"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
