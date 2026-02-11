/*
  Warnings:

  - You are about to drop the column `age` on the `Complaint` table. All the data in the column will be lost.
  - You are about to drop the column `auditorId` on the `Complaint` table. All the data in the column will be lost.
  - You are about to drop the column `complainant` on the `Complaint` table. All the data in the column will be lost.
  - You are about to drop the column `complainantCategory` on the `Complaint` table. All the data in the column will be lost.
  - You are about to drop the column `complaintDate` on the `Complaint` table. All the data in the column will be lost.
  - You are about to drop the column `durationOccurred` on the `Complaint` table. All the data in the column will be lost.
  - You are about to drop the column `gender` on the `Complaint` table. All the data in the column will be lost.
  - You are about to drop the column `subProjectId` on the `Complaint` table. All the data in the column will be lost.
  - You are about to drop the column `submissionMethod` on the `Complaint` table. All the data in the column will be lost.
  - Added the required column `complaintByAge` to the `Complaint` table without a default value. This is not possible if the table is not empty.
  - Added the required column `complaintByEmail` to the `Complaint` table without a default value. This is not possible if the table is not empty.
  - Added the required column `complaintByFirstName` to the `Complaint` table without a default value. This is not possible if the table is not empty.
  - Added the required column `complaintByLastName` to the `Complaint` table without a default value. This is not possible if the table is not empty.
  - Added the required column `complaintByOccupation` to the `Complaint` table without a default value. This is not possible if the table is not empty.
  - Added the required column `complaintByPhone` to the `Complaint` table without a default value. This is not possible if the table is not empty.
  - Added the required column `complaintBySex` to the `Complaint` table without a default value. This is not possible if the table is not empty.
  - Added the required column `complaintCategory` to the `Complaint` table without a default value. This is not possible if the table is not empty.
  - Added the required column `complaintCategoryDescription` to the `Complaint` table without a default value. This is not possible if the table is not empty.
  - Added the required column `complaintChannel` to the `Complaint` table without a default value. This is not possible if the table is not empty.
  - Added the required column `complaintDescription` to the `Complaint` table without a default value. This is not possible if the table is not empty.
  - Added the required column `complaintResponsibleOrganization` to the `Complaint` table without a default value. This is not possible if the table is not empty.
  - Added the required column `complaintTypeDescription` to the `Complaint` table without a default value. This is not possible if the table is not empty.
  - Added the required column `projectId` to the `Complaint` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Complaint" DROP CONSTRAINT "Complaint_auditorId_fkey";

-- AlterTable
ALTER TABLE "Complaint" DROP COLUMN "age",
DROP COLUMN "auditorId",
DROP COLUMN "complainant",
DROP COLUMN "complainantCategory",
DROP COLUMN "complaintDate",
DROP COLUMN "durationOccurred",
DROP COLUMN "gender",
DROP COLUMN "subProjectId",
DROP COLUMN "submissionMethod",
ADD COLUMN     "complaintByAge" TEXT NOT NULL,
ADD COLUMN     "complaintByEmail" TEXT NOT NULL,
ADD COLUMN     "complaintByFirstName" TEXT NOT NULL,
ADD COLUMN     "complaintByLastName" TEXT NOT NULL,
ADD COLUMN     "complaintByOccupation" TEXT NOT NULL,
ADD COLUMN     "complaintByPhone" TEXT NOT NULL,
ADD COLUMN     "complaintBySex" TEXT NOT NULL,
ADD COLUMN     "complaintCategory" TEXT NOT NULL,
ADD COLUMN     "complaintCategoryDescription" TEXT NOT NULL,
ADD COLUMN     "complaintChannel" TEXT NOT NULL,
ADD COLUMN     "complaintDescription" TEXT NOT NULL,
ADD COLUMN     "complaintResponsibleOrganization" TEXT NOT NULL,
ADD COLUMN     "complaintTypeDescription" TEXT NOT NULL,
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "projectId" TEXT NOT NULL,
ADD COLUMN     "receivedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "ticket" SERIAL NOT NULL;

-- AddForeignKey
ALTER TABLE "Complaint" ADD CONSTRAINT "Complaint_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
