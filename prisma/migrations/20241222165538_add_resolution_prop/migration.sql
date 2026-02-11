-- AlterTable
ALTER TABLE "Complaint" ADD COLUMN     "resolutionJustification" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "resolutionSolvedBy" TEXT NOT NULL DEFAULT '';
