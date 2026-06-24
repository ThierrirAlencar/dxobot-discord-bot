
export class SlashCommandError extends Error{
    constructor(reason:string, at:string){
        super(`SlashCommand Error at command: ${at} because of: ${reason}`)
    }
}