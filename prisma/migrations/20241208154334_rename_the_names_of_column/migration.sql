/*
  Warnings:

  - You are about to drop the column `complaintByAge` on the `Complaint` table. All the data in the column will be lost.
  - You are about to drop the column `complaintByEmail` on the `Complaint` table. All the data in the column will be lost.
  - You are about to drop the column `complaintByFirstName` on the `Complaint` table. All the data in the column will be lost.
  - You are about to drop the column `complaintByLastName` on the `Complaint` table. All the data in the column will be lost.
  - You are about to drop the column `complaintByOccupation` on the `Complaint` table. All the data in the column will be lost.
  - You are about to drop the column `complaintByPhone` on the `Complaint` table. All the data in the column will be lost.
  - You are about to drop the column `complaintBySex` on the `Complaint` table. All the data in the column will be lost.
  - You are about to drop the column `complaintCategory` on the `Complaint` table. All the data in the column will be lost.
  - You are about to drop the column `complaintCategoryDescription` on the `Complaint` table. All the data in the column will be lost.
  - You are about to drop the column `complaintChannel` on the `Complaint` table. All the data in the column will be lost.
  - You are about to drop the column `complaintDescription` on the `Complaint` table. All the data in the column will be lost.
  - You are about to drop the column `complaintResponsibleOrganization` on the `Complaint` table. All the data in the column will be lost.
  - You are about to drop the column `complaintType` on the `Complaint` table. All the data in the column will be lost.
  - You are about to drop the column `complaintTypeDescription` on the `Complaint` table. All the data in the column will be lost.
  - Added the required column `age` to the `Complaint` table without a default value. This is not possible if the table is not empty.
  - Added the required column `category` to the `Complaint` table without a default value. This is not possible if the table is not empty.
  - Added the required column `categoryDescription` to the `Complaint` table without a default value. This is not possible if the table is not empty.
  - Added the required column `channel` to the `Complaint` table without a default value. This is not possible if the table is not empty.
  - Added the required column `description` to the `Complaint` table without a default value. This is not possible if the table is not empty.
  - Added the required column `email` to the `Complaint` table without a default value. This is not possible if the table is not empty.
  - Added the required column `firstName` to the `Complaint` table without a default value. This is not possible if the table is not empty.
  - Added the required column `gender` to the `Complaint` table without a default value. This is not possible if the table is not empty.
  - Added the required column `lastName` to the `Complaint` table without a default value. This is not possible if the table is not empty.
  - Added the required column `occupation` to the `Complaint` table without a default value. This is not possible if the table is not empty.
  - Added the required column `phone` to the `Complaint` table without a default value. This is not possible if the table is not empty.
  - Added the required column `responsibleOrganization` to the `Complaint` table without a default value. This is not possible if the table is not empty.
  - Added the required column `type` to the `Complaint` table without a default value. This is not possible if the table is not empty.
  - Added the required column `typeDescription` to the `Complaint` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Complaint" DROP COLUMN "complaintByAge",
DROP COLUMN "complaintByEmail",
DROP COLUMN "complaintByFirstName",
DROP COLUMN "complaintByLastName",
DROP COLUMN "complaintByOccupation",
DROP COLUMN "complaintByPhone",
DROP COLUMN "complaintBySex",
DROP COLUMN "complaintCategory",
DROP COLUMN "complaintCategoryDescription",
DROP COLUMN "complaintChannel",
DROP COLUMN "complaintDescription",
DROP COLUMN "complaintResponsibleOrganization",
DROP COLUMN "complaintType",
DROP COLUMN "complaintTypeDescription",
ADD COLUMN     "age" TEXT NOT NULL,
ADD COLUMN     "category" TEXT NOT NULL,
ADD COLUMN     "categoryDescription" TEXT NOT NULL,
ADD COLUMN     "channel" TEXT NOT NULL,
ADD COLUMN     "description" TEXT NOT NULL,
ADD COLUMN     "email" TEXT NOT NULL,
ADD COLUMN     "firstName" TEXT NOT NULL,
ADD COLUMN     "gender" TEXT NOT NULL,
ADD COLUMN     "lastName" TEXT NOT NULL,
ADD COLUMN     "occupation" TEXT NOT NULL,
ADD COLUMN     "phone" TEXT NOT NULL,
ADD COLUMN     "responsibleOrganization" TEXT NOT NULL,
ADD COLUMN     "type" TEXT NOT NULL,
ADD COLUMN     "typeDescription" TEXT NOT NULL;
