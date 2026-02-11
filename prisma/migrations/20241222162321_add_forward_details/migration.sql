-- AlterTable
ALTER TABLE "Complaint" ADD COLUMN     "forwardReason" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "forwardTo" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "forwarddate" TEXT NOT NULL DEFAULT '';
