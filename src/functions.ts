import { HelloProps } from "./types";
import * as os from "os";

export function Hello({name}: HelloProps): string{
    return `Hello ${name}`;
}


export function getOS(){
    return {
        platform: os.platform(),
        release: os.release(),
        arch: os.arch(),
        type: os.type(),
        version: os.version(),
        cpus: os.cpus(),
        totalmem: os.totalmem(),
        freemem: os.freemem()
    }
}