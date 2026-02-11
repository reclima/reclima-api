/*
  Warnings:

  - You are about to drop the column `communeId` on the `SubProject` table. All the data in the column will be lost.
  - You are about to drop the column `municipalityId` on the `SubProject` table. All the data in the column will be lost.
  - You are about to drop the column `provinceId` on the `SubProject` table. All the data in the column will be lost.
  - Changed the type of `role` on the `Auditor` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "AuditorRole" AS ENUM ('Super', 'Fiscal', 'Supervisor');

-- DropForeignKey
ALTER TABLE "SubProject" DROP CONSTRAINT "SubProject_communeId_fkey";

-- DropForeignKey
ALTER TABLE "SubProject" DROP CONSTRAINT "SubProject_municipalityId_fkey";

-- DropForeignKey
ALTER TABLE "SubProject" DROP CONSTRAINT "SubProject_provinceId_fkey";

-- AlterTable
ALTER TABLE "Auditor" ADD COLUMN     "isFirstTime" BOOLEAN NOT NULL DEFAULT true,
DROP COLUMN "role",
ADD COLUMN     "role" "AuditorRole" NOT NULL;

-- AlterTable
ALTER TABLE "SubProject" DROP COLUMN "communeId",
DROP COLUMN "municipalityId",
DROP COLUMN "provinceId";
