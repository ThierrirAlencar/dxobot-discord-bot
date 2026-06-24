import { PrismaClient } from "../generated/prisma/client.js";
import { DATABASE_URL, APLICATION_DEPLOY_LEVEL } from "./env/index.js";

export const prisma = new PrismaClient({
    accelerateUrl:DATABASE_URL,
    log: APLICATION_DEPLOY_LEVEL == "deploy"? ["error"] : ["error","info","query","warn"] //Shows everything if not on production
})