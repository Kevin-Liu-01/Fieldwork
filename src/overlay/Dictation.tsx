import React,{useEffect,useRef,useState} from 'react';
import {Mic,MicOff} from './StudioIcons.js';

interface Speech {
  lang:string; interimResults:boolean; continuous:boolean;
  start():void; stop():void; abort():void;
  onresult:(event:{results:ArrayLike<ArrayLike<{transcript:string}>>})=>void;
  onend:()=>void; onerror:(event:{error:string})=>void;
}
type SpeechBrowser = Window & {SpeechRecognition?:new()=>Speech;webkitSpeechRecognition?:new()=>Speech};

export function Dictation({value,update,notice,disabled}:{
  value:string;update:(next:string)=>void;notice:(message:string)=>void;disabled:boolean
}) {
  const active = useRef<Speech>();
  const [listening,setListening] = useState(false);
  const browser = window as SpeechBrowser;
  const Recognition = browser.SpeechRecognition ?? browser.webkitSpeechRecognition;
  const expected = useRef('');
  function cancel() {
    const session = active.current;
    active.current = undefined;
    session?.abort();
  }
  useEffect(()=>cancel,[]);
  useEffect(()=>{
    // Protect typed edits and prevent a late speech event repopulating a sent draft.
    if (active.current && (disabled || value!==expected.current)) {
      cancel();
      setListening(false);
    }
  },[disabled,value]);
  function toggle() {
    if (active.current) { active.current.stop(); return; }
    if (!Recognition) return notice('Browser dictation unavailable. Use keyboard dictation in the text field.');
    try {
      const session = active.current = new Recognition();
      expected.current = value;
      session.lang=navigator.language;
      session.continuous=true;
      session.interimResults=true;
      session.onresult=event=>{
        if (session!==active.current) return;
        const text = Array.from(event.results,r=>r[0]?.transcript.trim()).filter(Boolean).join(' ');
        expected.current = [value.trimEnd(),text].filter(Boolean).join(' ');
        update(expected.current);
      };
      session.onend=()=>{
        if (active.current!==session) return;
        active.current=undefined;
        setListening(false);
      };
      session.onerror=({error})=>{
        if (active.current!==session) return;
        session.onend();
        notice(error==='not-allowed' ? 'Microphone access denied. Type or enable access in browser settings.'
          : error==='no-speech' ? 'No speech detected. Try again.' : 'Dictation interrupted. Your draft is still here.');
      };
      session.start();
      setListening(true);
    } catch { cancel(); setListening(false); notice('Could not start browser dictation. Try keyboard dictation.'); }
  }
  return <button type="button" className="dide-mic" disabled={disabled} onClick={toggle} aria-pressed={listening}
    aria-label={listening?'Stop dictation':'Dictate'} title={listening?'Listening · click to stop':'Dictate with your browser’s speech service · review before sending'}>
    {listening?<MicOff size={15}/>:<Mic size={15}/>}
  </button>;
}
