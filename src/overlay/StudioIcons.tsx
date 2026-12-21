import React from 'react';

// Studio glyphs share a 24-unit grid, cropped corners and a second ink
// for the part each tool acts on. The tiny variants keep the same weight.
type Props = { size?:number; fill?:string; className?:string };
function glyph(path:string, detail?:string, tint?:string) {
  return function StudioIcon({size=18,fill='none',className}:Props) {
    return <svg aria-hidden="true" className={'dide-glyph '+(className || '')} width={size} height={size}
      viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth={size<15?2:1.75}
      strokeLinecap="round" strokeLinejoin="round">
      {tint && <path d={tint} stroke="none" fill="currentColor" opacity=".19"/>}
      <path d={path}/>
      {detail && <path d={detail} className="dide-detail" fill="currentColor" stroke="none"/>}
    </svg>;
  };
}
export type StudioIcon = ReturnType<typeof glyph>;

export const MousePointer2=glyph('M3 8V4a1 1 0 0 1 1-1h4m8 0h4a1 1 0 0 1 1 1v4M3 16v4a1 1 0 0 0 1 1h4M8 8l13 5-5.7 2.3L13 21Z','M15 14l6 5.8-1.4 1.4-6-6z','M8 8l13 5-5.7 2.3L13 21Z');
export const Pencil=glyph('M4 16 16.8 3.2q1.4-1.4 2.8 0l1.2 1.2q1.4 1.4 0 2.8L8 20l-5 1ZM14 6l4 4M4 16l4 4','M12 19.5h10v2H12z','M4 16 14 6l4 4L8 20Z');
export const Palette=glyph('M5 3h4q2 0 2 2v12a4 4 0 0 1-8 0V5q0-2 2-2ZM11 10l5-5q1-1 2 0l3 3q1 1 0 2L11 20m-4 1h13q1 0 1-1v-5h-5','M4 5h6v5H4zM5.7 17a1.3 1.3 0 1 0 2.6 0 1.3 1.3 0 1 0-2.6 0','M3 10h8v4H3z');
export const Camera=glyph('M3 8q0-2 2-2h3l1.5-2.5h5L16 6h3q2 0 2 2v10q0 2-2 2H5q-2 0-2-2ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0','M17 8h2v2h-2z','M15.5 13a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0');
export const Zap=glyph('M4 9V5l2-2h5m4 0h3l2 2v4M4 15v4l2 2h5m4 0h3l2-2v-4M2 12h6l2-4 3 8 2-4h7');
export const LayoutGrid=glyph('M3 4h7v8H3ZM3 16h7v5H3ZM14 13h7v8h-7Z','M17 1.4c1 4 1.7 4.8 5.6 5.6-3.9 1-4.6 1.6-5.6 5.5C16 8.6 15.4 8 11.5 7 15.4 6.2 16 5.4 17 1.4','M3 4h7v8H3Z');
export const MessageSquare=glyph('M3 6q0-2 2-2h14q2 0 2 2v10q0 2-2 2h-9l-5.5 3v-3Q3 18 3 16Z','M7 8.5h10v1.8H7zm0 4h7v1.8H7z');
export const MessageSquareText=MessageSquare;
export const History=glyph('M3 9a9 9 0 1 1 .6 8M3 4v5h5m4-2v5l3.5 2.5','M2 12h4v2H2z');
export const Layers=glyph('M2.5 7.5 12 3l9.5 4.5L12 12ZM3 12l9 4.5 9-4.5M3 16.5l9 4.5 9-4.5',undefined,'M2.5 7.5 12 3l9.5 4.5L12 12Z');
export const Eye=glyph('M1.5 12s3.7-7 10.5-7 10.5 7 10.5 7-3.7 7-10.5 7S1.5 12 1.5 12Z','M12 8a4 4 0 1 1-.01 0M13 10a1.2 1.2 0 1 0 0.01 0');
export const GitCompareArrows=glyph('M9 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4m6 0h4a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-4M12 2v20','M15 7h3v10h-3z');
export const PanelRight=glyph('M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM14 4v16','M16 7h3v10h-3z');
export const PanelsTopLeft=glyph('M3 4h18v16H3ZM3 9h18M9 9v11');
export const Monitor=glyph('M4 4h16q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM12 17v3M8 21h8',undefined,'M4 6h16v9H4z');
export const Tablet=glyph('M6 2.5h12q2 0 2 2v15q0 2-2 2H6q-2 0-2-2v-15q0-2 2-2Z','M9 17.5h6v1.6H9z');
export const Smartphone=glyph('M8 2h8q2 0 2 2v16q0 2-2 2H8q-2 0-2-2V4q0-2 2-2Z','M10 4h4v1.5h-4zM10 18.5h4V20h-4z');
export const Mic=glyph('M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0ZM5 10v1a7 7 0 0 0 14 0v-1m-7 8v4M9 22h6',undefined,'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0Z');
export const MicOff=glyph('M9 5a3 3 0 0 1 6 0v5M5 10v1a7 7 0 0 0 11 5m3-3v-3m-7 8v4M9 22h6M3 3l18 18');
export const Command=glyph('M8.5 8.5h-3a3 3 0 1 1 3-3v13a3 3 0 1 1-3-3h13a3 3 0 1 1-3 3v-13a3 3 0 1 1 3 3H8.5Z');
export const Terminal=glyph('M4 5h16v14H4Zm3 4 3 3-3 3m6 0h4');
export const Ellipsis=glyph('M5 12h.1m6.9 0h.1m6.9 0h.1','M3 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0m7 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0m7 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0');
export const Compass=glyph('M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M16 8l-2.5 5.5L8 16l2.5-5.5Z','M16 8l-2.5 5.5-3-3Z');
export const Undo2=glyph('M9 4 3 10l6 6M4 10h12a5 5 0 0 1 0 10h-4');
export const Redo2=glyph('m15 4 6 6-6 6m5-6H8a5 5 0 0 0 0 10h4');
export const RotateCcw=glyph('M3 9a9 9 0 1 1 .5 7M3 4v5h5');
export const Leading=glyph('M3 4h18M3 20h18M12 8v8M9 11l3-3 3 3m-6 2 3 3 3-3');
export const Tracking=glyph('M3 4v16m18-16v16M6 15l3-8 3 8m-5-3h4m3 3 2-5 2 5');
export const InsetY=glyph('M3 4h18M3 20h18M7 9h10v6H7Z',undefined,'M7 9h10v6H7Z');
export const InsetX=glyph('M4 3v18M20 3v18M9 7h6v10H9Z',undefined,'M9 7h6v10H9Z');
export const Loader2=glyph('M21 12a9 9 0 1 1-9-9');
export const ChevronUp=glyph('m6 15 6-6 6 6');
export const ChevronRight=glyph('m9 6 6 6-6 6');
export const ChevronDown=glyph('m6 9 6 6 6-6');
export const ChevronsLeftRight=glyph('m9 7-5 5 5 5m6-10 5 5-5 5');
export const ArrowUp=glyph('M12 20V4m-7 7 7-7 7 7');
export const ArrowUpRight=glyph('M4 20 20 4M8 4h12v12');
export const ExternalLink=glyph('M10 4H4v16h16v-6M10 14 21 3M14 3h7v7');
export const Check=glyph('m4 12 5 5L20 6');
export const X=glyph('M5 5l14 14M19 5 5 19');
export const Plus=glyph('M5 12h14M12 5v14');
export const Square=glyph('M6 4h12q2 0 2 2v12q0 2-2 2H6q-2 0-2-2V6q0-2 2-2Z');
export const Scan=glyph('M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5M2 12h20');
export const Copy=glyph('M9 9h12v12H9ZM5 15H3V3h12v2');
export const Send=glyph('M3 10 21 3l-7 18-3-8ZM11 13 21 3',undefined,'M3 10 21 3l-7 18-3-8Z');
export const Trash2=glyph('M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7');
export const Save=glyph('M4 4h12l4 4v12H4ZM8 4v6h7V4M8 20v-6h8v6');
export const Star=glyph('M12 2.5 15 9l7 .8-5.2 4.9 1.4 7-6.2-3.5-6.2 3.5 1.4-7L2 9.8 9 9Z');
export const Pin=glyph('m10 3 11 11m-2-2-5 5v4L3 10h4l5-5M3 21l6-6');
export const SlidersHorizontal=glyph('M3 7h4m5 0h9M3 17h9m5 0h4M7 5h5v4H7Zm5 10h5v4h-5Z');
export const Search=glyph('M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6');
export const Sparkles=glyph('M10 4q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9Z','M19 1q.5 4 4 4.5-3.5.5-4 4.5-.5-4-4-4.5Q18.5 5 19 1');
const ring='M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0';
export const Ban=glyph(ring+'M5.5 5.5l13 13');
export const AlertTriangle=glyph('M12 3 22 21H2ZM12 10v4m0 3v.2');
export const AlertCircle=glyph(ring+'M12 7v6m0 3v.3');
export const CheckCircle=glyph(ring+'m-14 0 3 3 6-6');
export const Info=glyph(ring+'M12 16v-5m0-3V8');
export const CircleStop=glyph(ring,'M9 9h6v6H9z');
export const User=glyph('M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 6 0 0 1 16 0Z');
export const Type=glyph('M4 8V4h16v4M12 4v16m-4 0h8');
export const Code=glyph('m7 7-5 5 5 5M17 7l5 5-5 5M14 3l-4 18');
export const Motion=glyph('M2 16h3Q6 5 11 5t7 11h4m-14 0h1m3 0h1m3 0h1');
export const Space=glyph('M3 4v16M21 4v16M6 12h12m-9-3-3 3 3 3m6-6 3 3-3 3');
export const Corner=glyph('M4 20V11a7 7 0 0 1 7-7h9M4 5V4h1');
export const Brief=glyph('M5 3h11l4 4v14H5Zm4 6h4m-4 4h7m-7 4h5');
export const Link=glyph('m10 7 2-2a5 5 0 0 1 7 7l-2 2M7 10l-2 2a5 5 0 0 0 7 7l2-2m-5-2 6-6');
export const FontSize=glyph('M3 19 9 5l6 14m-10-5h8m4 5 3-8 3 8m-5-3h4');
export const Hand=glyph('M7 12V6a1.6 1.6 0 0 1 3.2 0v5-7.4a1.6 1.6 0 0 1 3.2 0V11 5a1.6 1.6 0 0 1 3.2 0v7-4.7a1.6 1.6 0 0 1 3.2 0v7.3c0 4.1-2.4 7-6.6 7H12c-2.5 0-4.1-1-5.7-3.3L3 13.5c-1.1-1.8.9-3.5 2.3-2.2L7 13Z');
export const Play=glyph('M6 4v16l14-8Z',undefined,'M6 4v16l14-8Z');
