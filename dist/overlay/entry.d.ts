import { OverlayClient } from './client.js';
declare global {
    interface Window {
        __FIELDWORK_PORT__?: number;
        __fieldwork?: {
            client: OverlayClient;
            port: number;
        };
        __DESIGN_IDE_PORT__?: number;
        __designIde?: {
            client: OverlayClient;
            port: number;
        };
    }
}
//# sourceMappingURL=entry.d.ts.map