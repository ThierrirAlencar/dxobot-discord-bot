import { prisma } from "../../core/database.ts";
import { user } from "../../generated/prisma/client.ts";
import { userCreateInput, userUncheckedCreateInput, userUncheckedUpdateInput, userUpdateInput } from "../../generated/prisma/models.ts";
import { userRepository } from "../user.repository.ts";


export class prismaUserRepository implements userRepository{
    async create(data: userUncheckedCreateInput): Promise<user> {
        return await prisma.user.create({
            data
        })
    }

    async delete(id: string): Promise<user> {
        return await prisma.user.delete({
            where:{
                id
            }
        })
    }

    async findMany(page?: number, amount?: number, filters?: any[]): Promise<user[]> {
        var _page = page || 1;
        var _amount = amount || 100;
        return await prisma.user.findMany({
            skip:(_page-1)*_amount,
            take:_page*_amount
        })
    }

    async findUnique(id: string): Promise<user | null> {
        return await prisma.user.findUnique({
            where:{
                id
            }
        })
    }

    async update(id: string, data: userUncheckedUpdateInput): Promise<user> {
        return await prisma.user.update({
            where:{
                id
            },
            data
        })
    }

    async findUniqueByTagName(tagname: string): Promise<user | null> {
        return await prisma.user.findUnique({
            where:{
                usertagname:tagname
            }
        })
    }

    async findUniqueByDiscordId(DId: string): Promise<user | null> {
        return await prisma.user.findUnique({
            where:{
                discord_id:DId
            }
        })
    }
}