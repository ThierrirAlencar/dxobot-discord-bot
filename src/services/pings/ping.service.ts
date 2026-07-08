import { prisma } from "../../core/database.ts";
import { baseService } from "../base.service.ts";


export class pingService extends baseService{

    public __service_name: string = "ping_service";
    public __database_access = prisma;

    public async create_ping(){

    }

}