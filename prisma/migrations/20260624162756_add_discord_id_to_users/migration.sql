/*
  Warnings:

  - A unique constraint covering the columns `[discord_id]` on the table `user` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `discord_id` to the `user` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "user" ADD COLUMN     "discord_id" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "user_discord_id_key" ON "user"("discord_id");
