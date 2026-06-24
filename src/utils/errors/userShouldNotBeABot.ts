
export class UserShouldNotBeABOt extends Error{
    constructor(username:string){
        super(`User with the username ${username} is considered to be a bot! Cannot register botlike users`)
    }
}