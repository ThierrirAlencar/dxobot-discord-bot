import { user } from "../generated/prisma/client.ts";
import { userCreateInput, userUpdateInput } from "../generated/prisma/models.ts";


export interface userRepository{
    create(data:userCreateInput):Promise<user>
    delete(id:string):Promise<user>
    update(id:string,data:userUpdateInput):Promise<user>
    findUnique(id:string):Promise<user | null>
    findUniqueByTagName(tagname:string):Promise<user | null>
    findUniqueByDiscordId(DId:string):Promise<user | null>
    findMany(page?:number,amount?:number,filters?:any[],):Promise<user[]>
}