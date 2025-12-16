import * as PALC from '@palc/core'


export default function (js:string){
    const fakeRequire = (name: string) => {
        if (name === '@palc/core') return PALC; // 미리 import 해둔 SDK 리턴
        throw new Error(`허용되지 않은 모듈: ${name}`);
    }
    
    const loader = new Function("exports", "require", js)
    const module = {exports: {}};
    loader(module.exports, fakeRequire)

    const PluginClass = module.exports['default'];

    PALC.EventBus.register(new PluginClass())
}