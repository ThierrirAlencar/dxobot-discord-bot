import type { User } from "discord.js";
import { baseService } from "../base.service.js";
import { prisma } from "../../core/database.js";
import { UserShouldNotBeABOt } from "../../utils/errors/userShouldNotBeABot.js";
import { UserAlreadyExists } from "../../utils/errors/userAlreadyExists.js";
import { user } from "../../generated/prisma/client.ts";
import { UserDoesNotExists } from "../../utils/errors/userNotFound.ts";
import { prismaUserRepository } from "../../repositories/prismaRepository/prisma_user_repository.ts";
import { userRepository } from "../../repositories/user.repository.ts";


export class authService extends baseService {
    public __service_name = "auth_service";
    public __database_access:userRepository;

    constructor(userRepository:userRepository){
        super();
        this.__database_access = userRepository;
    }

    //Register the user
    public async register(data:User):Promise<user> {
        const username = data.username //Username geral
        const id = data.id //ID 
        const nickname = data.displayName //Nome no servidor

        const doesTheAccountBellongToABot:boolean = data.bot
        const doesTheUsernameIsAlreadyOnUser = await this.__database_access.findUniqueByTagName(username)

        const doesTheIdIsAlreadyOnUser = await this.__database_access.findUniqueByDiscordId(id);

        if(doesTheAccountBellongToABot){
            throw new UserShouldNotBeABOt(username)
        }
        if(doesTheUsernameIsAlreadyOnUser || doesTheIdIsAlreadyOnUser){
            throw new UserAlreadyExists()
        }

        const user_register = await this.__database_access.create({
            discord_id:id,
            username:nickname,
            usertagname:username
        })

        return user_register
    }

    //Displays profile informations
    public async whoami(data:User):Promise<user>{
        const doesTheUserExists = await this.__database_access.findUniqueByDiscordId(data.id)

        if(!doesTheUserExists){ 
            throw new UserDoesNotExists()
        };
        return doesTheUserExists;
    }

}