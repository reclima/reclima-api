-- AlterTable
ALTER TABLE "_AuditorToProject" ADD CONSTRAINT "_AuditorToProject_AB_pkey" PRIMARY KEY ("A", "B");

-- DropIndex
DROP INDEX "_AuditorToProject_AB_unique";
