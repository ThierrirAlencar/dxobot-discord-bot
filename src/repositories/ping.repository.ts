import { pingsites } from "../generated/prisma/client.ts"
import { pingsitesCreateInput, pingsitesUncheckedCreateInput, pingsitesUncheckedUpdateInput, pingsitesUpdateInput } from "../generated/prisma/models.ts"


export interface pingRepository {
    create(data:pingsitesUncheckedCreateInput):Promise<pingsites>
    delete(id:string):Promise<pingsites>
    update(id:string,data:pingsitesUncheckedUpdateInput):Promise<pingsites>
    findUnique(id:string):Promise<pingsites | null>
    findMany(page?:number,amount?:number,filters?:any[],):Promise<pingsites[]>
}