import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.js";
import { DATABASE_URL, APLICATION_DEPLOY_LEVEL } from "./env/index.js";


//Adatper (nescessário no prisma V7)
const adapter = new PrismaPg({
    connectionString:DATABASE_URL
})

export const prisma = new PrismaClient({
    adapter,
    //log: APLICATION_DEPLOY_LEVEL == "deploy"? ["error"] : ["error","info","query","warn"] //Shows everything if not on production
})