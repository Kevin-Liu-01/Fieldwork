export type Axis = 'width' | 'height';
export type Dimensions = Record<Axis,number>;
export type Viewport = 'desktop' | 'tablet' | 'mobile' | Dimensions;

export const limits = { min: 240, max: 3840 };

export function viewportSize(viewport:Viewport, [width,height]:number[]):Dimensions {
  switch (viewport) {
    case 'desktop': return {width,height};
    case 'tablet': return {width:820,height:1024};
    case 'mobile': return {width:390,height:844};
    default: return viewport;
  }
}

export function fitScale(size:Dimensions,[width,height]:number[]) {
  // Leave room around the page for the controls and both grab edges.
  return Math.max(.01, Math.min(1,(width-60)/size.width,(height-128)/size.height));
}

export function clampSize(value:number) {
  return Math.max(limits.min,Math.min(limits.max,Math.round(value)));
}

// Freeze the initial transform during a gesture. Re-reading the moving ruler's
// origin or scale here would compound each delta as the preview shrinks.
export function rulerValue(start:number,delta:number,scale:number,centered:boolean) {
  return clampSize(start + delta * (centered ? 2 : 1) / scale);
}
