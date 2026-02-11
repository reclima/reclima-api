-- AlterTable
ALTER TABLE "public"."_AuditorProject" ADD CONSTRAINT "_AuditorProject_AB_pkey" PRIMARY KEY ("A", "B");

-- DropIndex
DROP INDEX "public"."_AuditorProject_AB_unique";

-- AlterTable
ALTER TABLE "public"."_ProfilePermissions" ADD CONSTRAINT "_ProfilePermissions_AB_pkey" PRIMARY KEY ("A", "B");

-- DropIndex
DROP INDEX "public"."_ProfilePermissions_AB_unique";

-- AlterTable
ALTER TABLE "public"."_ProjectNeighborhood" ADD CONSTRAINT "_ProjectNeighborhood_AB_pkey" PRIMARY KEY ("A", "B");

-- DropIndex
DROP INDEX "public"."_ProjectNeighborhood_AB_unique";
