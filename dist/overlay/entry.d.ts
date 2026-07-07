import { OverlayClient } from './client.js';
declare global {
    interface Window {
        __DESIGN_IDE_PORT__?: number;
        __designIde?: {
            client: OverlayClient;
            port: number;
        };
    }
}
//# sourceMappingURL=entry.d.ts.map