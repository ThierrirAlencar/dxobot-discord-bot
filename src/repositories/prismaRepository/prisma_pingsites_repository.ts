import { prisma } from "../../core/database.ts";
import { pingsites } from "../../generated/prisma/client.ts";
import { pingsitesUncheckedCreateInput, pingsitesUncheckedUpdateInput } from "../../generated/prisma/models.ts";
import { pingRepository } from "../ping.repository.ts";


export class prismaPingRepository implements pingRepository {

    async create(data: pingsitesUncheckedCreateInput): Promise<pingsites> {
        return await prisma.pingsites.create({
            data
        })
    }

    async delete(id: string): Promise<pingsites> {
        return await prisma.pingsites.delete({
            where:{
                id
            }
        })
    }

    async findMany(page?: number, amount?: number, filters?: any[]): Promise<pingsites[]> {
        var _page = page || 1;
        var _amount = amount || 100;
        return await prisma.pingsites.findMany({
            skip:(_page-1)*_amount,
            take:_page*_amount
        })
    }

    async findUnique(id: string): Promise<pingsites | null> {
        return await prisma.pingsites.findUnique({
            where:{
                id
            }
        })
    }

    async update(id: string, data: pingsitesUncheckedUpdateInput): Promise<pingsites> {
        return await prisma.pingsites.update({
            where:{
                id
            },
            data
        })
    }
}