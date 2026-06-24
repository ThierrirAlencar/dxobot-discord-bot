import {command as PingCommand} from "../commands/ping.js" 
import {command as CommandType} from "../utils/types/command.type.ts"
import {command as shutdownCommand} from "../commands/close.ts"
import {command as diceCommand} from "../commands/dice.ts"
import {command as coinflipCommand} from "../commands/coinflip.ts"
import {command as registerCommand} from "../commands/auth/register.ts"
import {command as whoamiCommand} from "../commands/auth/whoami.ts"
import { logger } from "./logger.ts"

export async function defineCommands():Promise<CommandType[]>{
    const conlist:CommandType[] = [
        PingCommand,
        shutdownCommand,
        diceCommand,
        coinflipCommand,
        registerCommand,
        whoamiCommand
    ]

    conlist.map(e=>{
        logger.log(`/=> \x1b[31m ${e.name} \x1b[37m loaded \x1b[30m ${e.description} \x1b[37m`,{atFile:"handleCommands.ts"})
    })

    return conlist
}