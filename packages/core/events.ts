export function EventHandler(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    Reflect.defineMetadata("isEventHandler", true, descriptor.value);
}

export class Event { private name = "Event"; }
export class PlayerJoinEvent extends Event {
    constructor(public playerName: string) { super(); }
}

