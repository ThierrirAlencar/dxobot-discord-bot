
export class UserAlreadyExists extends Error{
    constructor(){
        super(`Theres already an user with the provided information! Review again or use Whoami to check if you are registered on our system`)
    }
}