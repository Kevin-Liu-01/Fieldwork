export type Point = {x:number;y:number};
type Box = {left:number;top:number;width:number;height:number};

const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
const ease=(n:number)=>n*n*(3-2*n);

// Bend long flights slightly across the direction of travel. Retargeting a
// flight starts at the last rendered position, even midway through a turn.
export function glide(from:Point,to:Point,progress:number):Point {
  const t=ease(Math.min(1,Math.max(0,progress)));
  const dx=to.x-from.x,dy=to.y-from.y;
  const bend=4*t*(1-t)*Math.min(.14,62/Math.max(1,Math.hypot(dx,dy)));
  return {x:mix(from.x,to.x,t)+dy*bend,y:mix(from.y,to.y,t)-dx*bend};
}

// Settle by the edge. Motion is bounded in pixels, not a percentage of a
// potentially screen-sized component.
export function workPoint(box:Box,time:number):Point {
  const x=Math.min(15,box.width*.26),y=Math.min(14,box.height*.32);
  const settle=Math.exp(-Math.max(time,0)/2300);
  return {
    x:box.left+box.width-x*(1+.38*settle),
    y:box.top+box.height-y*(1+.22*settle)
  };
}
