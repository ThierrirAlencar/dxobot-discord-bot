import { randomUUID } from "crypto";
import { user } from "../../generated/prisma/client.ts";
import { userCreateInput, userUpdateInput } from "../../generated/prisma/models.ts";
import { userRepository } from "../user.repository.ts";


export class inMemoryUserRepository implements userRepository{

    private __list:user[] = [];

    async create(data: userCreateInput):Promise<user> {
        const new_user:user = {
            discord_id:data.discord_id,
            id:randomUUID(),
            username:data.username,
            usertagname:data.usertagname
        }
        this.__list.push(new_user);
        return new_user
    }

    async delete(id: string): Promise<user> {
        const _delete_user = this.__list.find(e=>e.id==id) as user;
        this.__list = this.__list.filter(e=> e.id!=id);
        return _delete_user;
    }

    async findMany(page?: number, amount?: number, filters?: any[]): Promise<user[]> {
        var _page = page || 1;
        var _number = amount || 100;
        return this.__list.slice((_page-1)*_number,(_page*_number)) //Lista filtrada
    }

    async findUnique(id: string): Promise<user | null> {
        const _user = this.__list.find(e=>e.id==id) as user | null;
        return _user;
    }

    async update(id: string, data: userUpdateInput): Promise<user> {
        
        const _user = this.__list.find(e=>e.id=id) as user;

        const new_user:user = {
            id:_user.id,
            discord_id:String(data.discord_id) || _user.discord_id,
            username:String(data.username) || _user.username ,
            usertagname:String(data.usertagname) || _user.usertagname
        }

        this.__list = this.__list.map(e=>{
            if(e.id == id){
                return new_user
            }else{
                return e;
            }
        })

        return new_user
    }

    async findUniqueByDiscordId(DId: string): Promise<user | null> {
        const _user = this.__list.find(e=>e.discord_id==DId) as user | null;
        return _user;
    }
    async findUniqueByTagName(tagname: string): Promise<user | null> {
        const _user = this.__list.find(e=>e.usertagname==tagname) as user | null;
        return _user;
    }
}