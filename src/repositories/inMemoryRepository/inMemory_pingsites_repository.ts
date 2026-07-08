import { randomUUID } from "crypto";
import { pingsites, pingType } from "../../generated/prisma/client.ts";
import { pingsitesCreateInput, pingsitesUncheckedCreateInput, pingsitesUncheckedUpdateInput, pingsitesUpdateInput } from "../../generated/prisma/models.ts";
import { pingRepository } from "../ping.repository.ts";


export class inMemoryPingSitesRepository implements pingRepository{
    private __list:pingsites[] = [];

    async create(data: pingsitesUncheckedCreateInput): Promise<pingsites> {
        const new_user:pingsites = {
            pingCode:data.pingCode || null,
            id:randomUUID(),
            pingUrl:data.pingUrl,
            pingType:data.pingType || pingType.default, //se for http checa o código de recebimento se não ignora 
            user_id:data.user_id
        }
        this.__list.push(new_user);
        return new_user
    }

    async delete(id: string): Promise<pingsites> {
        const _delete_ping = this.__list.find(e=>e.id==id) as pingsites;
        this.__list = this.__list.filter(e=> e.id!=id);
        return _delete_ping;
    }

    async findMany(page?: number, amount?: number, filters?: any[]): Promise<pingsites[]> {
        var _page = page || 1;
        var _number = amount || 100;
        return this.__list.slice((_page-1)*_number,(_page*_number)) //Lista filtrada
    }

    async findUnique(id: string): Promise<pingsites> {
        const _ping = this.__list.find(e=>e.id==id) as pingsites;
        return _ping;
    }

    async update(id: string, data: pingsitesUncheckedUpdateInput): Promise<pingsites> {
        
        const _ping = this.__list.find(e=>e.id=id) as pingsites;

        const new_ping:pingsites = {
            id:_ping.id, //não atualizável
            pingCode:data.pingCode? Number(data.pingCode) : _ping.pingCode,
            pingUrl:data.pingUrl?String(data.pingUrl) :_ping.pingUrl,
            pingType:data.pingType ? data.pingType as pingType : _ping.pingType, //se for http checa o código de recebimento se não ignora 
            user_id:_ping.user_id //não atualizável
        }

        this.__list = this.__list.map(e=>{
            if(e.id == id){
                return new_ping
            }else{
                return e;
            }
        })

        return new_ping;
    }
}