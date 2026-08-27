'use client';
import { useEffect } from 'react';
/**
 * Development-only Next.js bridge for the Fieldwork overlay.
 *
 * Render this from an App Router layout. The component does not render visible
 * DOM of its own; it identifies and injects one daemon script after hydration.
 */
export function FieldworkOverlay({ enabled = false, port = 9876, initialOpen, showHandle = true }) {
    useEffect(() => {
        if (!enabled)
            return;
        const scriptId = `fieldwork-overlay-${port}`;
        if (document.getElementById(scriptId))
            return;
        const fieldworkWindow = window;
        fieldworkWindow.__FIELDWORK_PORT__ = port;
        fieldworkWindow.__FIELDWORK_INITIAL_OPEN__ = initialOpen;
        fieldworkWindow.__FIELDWORK_SHOW_HANDLE__ = showHandle;
        const script = document.createElement('script');
        script.id = scriptId;
        script.src = `http://127.0.0.1:${port}/overlay.js`;
        script.defer = true;
        document.head.appendChild(script);
        return () => {
            script.remove();
        };
    }, [enabled, initialOpen, port, showHandle]);
    return null;
}
//# sourceMappingURL=next.js.map