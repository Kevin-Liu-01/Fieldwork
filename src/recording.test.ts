import {it,expect} from 'vitest';
import {Recorder,stamp} from './recording.js';
import {playRecording} from './overlay/replayState.js';

it('keeps the previous distinct frame across duplicate captures and resets it on seek',()=>{
  const play=playRecording({format:1,incomplete:false,duration:600,events:[
    {at:0,type:'frame',image:'initial'},
    {at:200,type:'frame',image:'updated'},
    {at:220,type:'frame',image:'updated'},
    {at:600,type:'frame',image:'final'}
  ]});
  expect(play(240)).toMatchObject({image:'updated',previous:'initial',frameAt:200});
  expect(play(600)).toMatchObject({image:'final',previous:'updated',frameAt:600});
  expect(play(150)).toMatchObject({image:'initial',previous:'',frameAt:0});
});

it('replays pointer samples, offsets and undo/redo in clock order, even when the page frame arrives late',()=>{
  const record=new Recorder();
  const at=stamp()-100;
  record.ink([
    {type:'down',at,tool:'box',x:9,y:4,color:'#00f'},
    {type:'move',at:at+5,x:12,y:6},
    {type:'move',at:at+8,x:21,y:9},
    {type:'up',at:at+9},
    {type:'undo',at:at+10},
    {type:'redo',at:at+11},
    {type:'project',at:at+13,offsets:[[2,-20]]}
  ]);
  record.frame(at,'data:image/png;base64,AAAA');
  const data=record.snapshot('/final');
  const play=playRecording(data);
  expect(play(5).active?.points).toEqual([{x:9,y:4},{x:12,y:6}]);
  expect(play(9).strokes[0].points).toEqual([{x:9,y:4},{x:21,y:9}]);
  expect(play(10).strokes).toHaveLength(0);
  expect(play(13).strokes[0].anchor?.y).toBe(-20);
  expect(play(data.duration)).toMatchObject({image:'/final',strokes:[]});
  expect(play(5).active?.points[1].x).toBe(12);
  expect(play(5).image).toContain('AAAA');
});

it('preserves submitted turns, insert cursor and stop events without exposing agent session ids',()=>{
  const record=new Recorder();
  record.add({type:'prompt',at:stamp(),provider:'codex',content:'sample'});
  record.agent({type:'agent-writing',draft:{file:'a.css',text:'a{}',before:'',cursor:2,files:['a.css']}});
  record.agent({type:'agent-append',added:'color:red'});
  record.agent({type:'agent-chunk',content:'hello'});
  record.agent({type:'agent-done',content:'hello!',sessionId:'private-id'});
  record.add({type:'prompt',at:stamp(),provider:'codex',content:'again'});
  record.add({type:'stopped',at:stamp()});
  const data=record.snapshot('/end');
  expect(JSON.stringify(data)).not.toContain('private-id');
  const state=playRecording(data)(data.duration);
  expect(state).toMatchObject({status:'Stopped',text:'a{color:red}',cursor:11});
  expect(state.chat.map(t=>t.reply)).toEqual(['hello!','']);
  record.reset();
  expect(record.snapshot('/next').events).toEqual([{type:'frame',at:0,image:'/next'}]);
});
