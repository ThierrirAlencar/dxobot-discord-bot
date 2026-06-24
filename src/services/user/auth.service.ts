import type { User } from "discord.js";
import { baseService } from "../base.service.js";
import { prisma } from "../../core/database.js";
import { UserShouldNotBeABOt } from "../../utils/errors/userShouldNotBeABot.js";
import { UserAlreadyExists } from "../../utils/errors/userAlreadyExists.js";
import { user } from "../../generated/prisma/client.ts";
import { UserDoesNotExists } from "../../utils/errors/userNotFound.ts";


export class authService extends baseService {
    public __service_name = "auth_service";
    public __database_access = prisma;

    //Register the user
    public async register(data:User):Promise<user> {
        const username = data.username //Username geral
        const id = data.id //ID 
        const nickname = data.displayName //Nome no servidor

        const doesTheAccountBellongToABot:boolean = data.bot
        const doesTheUsernameIsAlreadyOnUser = await this.__database_access.user.findUnique({
            where:{
                usertagname:username
            }
        })
        const doesTheIdIsAlreadyOnUser = await prisma.user.findUnique({
            where:{
                discord_id:id 
            }
        })
        if(doesTheAccountBellongToABot){
            throw new UserShouldNotBeABOt(username)
        }
        if(doesTheUsernameIsAlreadyOnUser || doesTheIdIsAlreadyOnUser){
            throw new UserAlreadyExists()
        }

        const user_register = await prisma.user.create({
            data:{
                usertagname:username,
                username:nickname,
                discord_id:id
            }
        })

        return user_register
    }

    //Displays profile informations
    public async whoami(data:User):Promise<user>{
        const doesTheUserExists = await this.__database_access.user.findUnique({
            where:{
                discord_id:data.id
            }
        })

        if(!doesTheUserExists){ 
            throw new UserDoesNotExists()
        };
        return doesTheUserExists;
    }

}