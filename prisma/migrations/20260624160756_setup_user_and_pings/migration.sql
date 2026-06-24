-- CreateEnum
CREATE TYPE "pingType" AS ENUM ('http', 'default');

-- CreateTable
CREATE TABLE "user" (
    "id" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "usertagname" TEXT NOT NULL,

    CONSTRAINT "user_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pingsites" (
    "id" TEXT NOT NULL,
    "pingUrl" TEXT NOT NULL,
    "pingType" "pingType" NOT NULL DEFAULT 'default',
    "pingCode" INTEGER,
    "user_id" TEXT NOT NULL,

    CONSTRAINT "pingsites_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "user_usertagname_key" ON "user"("usertagname");

-- AddForeignKey
ALTER TABLE "pingsites" ADD CONSTRAINT "pingsites_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
