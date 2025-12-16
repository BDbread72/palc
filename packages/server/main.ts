import { EventBus, PlayerJoinEvent } from "@palc/core";
import comp from "./comp";
import {readFileSync} from 'fs'
import { join } from "path";

async function main() {
    comp(readFileSync(join(__dirname,'../../dist/examples/main.js'),'utf8'))

    EventBus.emit(new PlayerJoinEvent("Steve"))
}

main()