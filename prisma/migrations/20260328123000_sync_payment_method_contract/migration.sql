-- AlterEnum
ALTER TYPE "PaymentType" ADD VALUE IF NOT EXISTS 'PAYPAL';
ALTER TYPE "PaymentType" ADD VALUE IF NOT EXISTS 'BANK';

-- AlterTable
ALTER TABLE "PaymentMethod"
ADD COLUMN "email" TEXT,
ADD COLUMN "bankName" TEXT,
ADD COLUMN "accountNumber" TEXT;

-- Remove deprecated sensitive field
ALTER TABLE "PaymentMethod" DROP COLUMN IF EXISTS "cvv";
