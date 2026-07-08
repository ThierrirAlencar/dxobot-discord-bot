import { ChatInputCommandInteraction } from "discord.js"
import { command as CommandType } from "../../utils/types/command.type.ts";
import { authService } from "../../services/user/auth.service.ts";
import { SlashCommandError } from "../../utils/errors/slashCommandError.ts";
import { string } from "zod";
import { UserShouldNotBeABOt } from "../../utils/errors/userShouldNotBeABot.ts";
import { UserAlreadyExists } from "../../utils/errors/userAlreadyExists.ts";
import { prismaUserRepository } from "../../repositories/prismaRepository/prisma_user_repository.ts";

const service = new authService(new prismaUserRepository());

export const command:CommandType = {
    name:"whoami",
    description:"Checks if the user is registered in our system",
    handler:async (interaction:ChatInputCommandInteraction)=>{
        const user = interaction.user //pega o usuário da interação
        if(!user){throw new SlashCommandError("could not load the user", "/register")}; 

        try{
            const response = await service.whoami(user);
            const response_string = `Howdy my boi ${response.username} you are well registered and fine on our system, thanks for asking! Bye hot popcorn!`
            interaction.reply(response_string)
        }catch(err){
            if(err instanceof UserShouldNotBeABOt){
                interaction.reply(err.message)
            }else if (err instanceof UserAlreadyExists){
                interaction.reply(err.message)
            }else{
                interaction.reply("An Unknow Error happened! Wait till we fix it for u <3")
            }
        }
    }
}