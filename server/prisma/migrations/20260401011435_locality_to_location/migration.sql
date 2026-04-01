/*
  Warnings:

  - You are about to drop the column `locality` on the `Circuit` table. All the data in the column will be lost.
  - Added the required column `location` to the `Circuit` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Circuit" DROP COLUMN "locality",
ADD COLUMN     "location" TEXT NOT NULL;
