


export class UserDoesNotExists extends Error{
    constructor(){
        super(`Theres no user with the provided information! Register on our system using "/register" `)
    }
}