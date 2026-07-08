import { logger } from "../core/logger.ts";


export class baseService{
    
    public __service_name:string = "base_service" ;
    public __database_access:any;

    
    constructor(){
        logger.info("Instantianting Serivice:"+this.__service_name)
    }
}
