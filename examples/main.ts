import { EventHandler, PlayerJoinEvent } from "@palc/core";

export default class testPlugin {
    
    @EventHandler
    onJoin(event: PlayerJoinEvent) {
        console.log(`[Plugin] 어서오세요, ${event.playerName}님!`);
    }
}