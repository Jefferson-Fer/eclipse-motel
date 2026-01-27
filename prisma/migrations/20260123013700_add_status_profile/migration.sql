-- CreateEnum
CREATE TYPE "status_profiles" AS ENUM ('ACTIVE', 'INACTIVE', 'BLOCKED');

-- AlterTable
ALTER TABLE "profiles" ADD COLUMN     "status" "status_profiles" NOT NULL DEFAULT 'INACTIVE';
