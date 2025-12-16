import { Event } from "./events";

type EventHandlerFunc = (event: Event) => void;
const listeners = new Map<Function, EventHandlerFunc[]>();
export const EventBus = {
    // 이벤트를 발생시키는 함수 (callEvent)
    emit(event: Event) {
        const eventType = event.constructor;
        const handlers = listeners.get(eventType) || [];
        handlers.forEach(handler => handler(event));
    },

    // 리스너 클래스를 등록하는 함수 (registerEvents)
    register(instance: any) {
        // 인스턴스의 프로토타입을 뒤져서 핸들러들을 찾음
        const prototype = Object.getPrototypeOf(instance);
        const methodNames = Object.getOwnPropertyNames(prototype);

        for (const methodName of methodNames) {
            const method = instance[methodName];
            // 데코레이터가 남긴 표시가 있는지 확인
            if (Reflect.getMetadata("isEventHandler", method)) {
                // 파라미터 타입을 가져옴 (Java의 마법이 일어나는 곳 ✨)
                const paramTypes = Reflect.getMetadata("design:paramtypes", prototype, methodName);
                
                if (paramTypes && paramTypes.length > 0) {
                    const eventType = paramTypes[0]; // 첫 번째 파라미터의 타입 (예: PlayerJoinEvent)
                    
                    // 이벤트 버스에 등록
                    if (!listeners.has(eventType)) {
                        listeners.set(eventType, []);
                    }
                    listeners.get(eventType)!.push(method.bind(instance));
                    
                    console.log(`[등록됨] ${instance.constructor.name}.${methodName} -> ${eventType.name}`);
                }
            }
        }
    }
};