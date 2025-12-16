import { EventBus } from "./EventBus";

export interface IPlugin {
    name: string;
    version: string;
    onEnable(): void;
    onDisable(): void;
}

export class PluginManager {
    private static plugins: Map<string, IPlugin> = new Map();

    /**
     * 플러그인을 시스템에 등록하고 활성화합니다.
     */
    static register(plugin: IPlugin) {
        if (this.plugins.has(plugin.name)) {
            console.warn(`[PluginManager] 이미 등록된 플러그인입니다: ${plugin.name}`);
            return;
        }

        console.log(`[PluginManager] 플러그인 로드 중: ${plugin.name} v${plugin.version}`);
        this.plugins.set(plugin.name, plugin);

        try {
            plugin.onEnable();
            // 플러그인 내의 이벤트 리스너도 자동으로 등록하고 싶다면:
            // EventBus.register(plugin); 
            // (주의: plugin 인스턴스 자체가 리스너 메서드를 가지고 있을 경우에만 유효)
        } catch (e) {
            console.error(`[PluginManager] ${plugin.name} 활성화 실패:`, e);
            this.plugins.delete(plugin.name);
        }
    }

    /**
     * 플러그인을 비활성화하고 제거합니다.
     */
    static unregister(pluginName: string) {
        const plugin = this.plugins.get(pluginName);
        if (!plugin) return;

        try {
            plugin.onDisable();
        } catch (e) {
            console.error(`[PluginManager] ${plugin.name} 비활성화 중 오류:`, e);
        }
        this.plugins.delete(pluginName);
    }

    static getPlugin(name: string): IPlugin | undefined {
        return this.plugins.get(name);
    }
}
