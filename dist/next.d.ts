export interface FieldworkOverlayProps {
    /** Keep the production bundle inert unless a deployment explicitly opts in. */
    enabled?: boolean;
    /** Port used by the local Fieldwork daemon. */
    port?: number;
    /** Initial frame visibility. Useful for product demos that open Fieldwork from a page CTA. */
    initialOpen?: boolean;
    /** Show the small reopen handle while the frame is closed. */
    showHandle?: boolean;
}
/**
 * Development-only Next.js bridge for the Fieldwork overlay.
 *
 * Render this from an App Router layout. The component does not render visible
 * DOM of its own; it identifies and injects one daemon script after hydration.
 */
export declare function FieldworkOverlay({ enabled, port, initialOpen, showHandle }: FieldworkOverlayProps): null;
//# sourceMappingURL=next.d.ts.map