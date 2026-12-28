/* Home Screen version only. The app's own files are the same as the Claude version. This file stands in for the few things Claude provided. */
(()=>{
/* the coach's voice: the phone's built-in one. iPhones only allow it after a first tap */
const sy=window.speechSynthesis;
if(sy){addEventListener('pointerup',()=>{try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;sy.speak(u)}catch(e){}},{once:true});
 const tts={speak:t=>new Promise(r=>{const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.onend=u.onerror=()=>r();sy.speak(u)}),stop:()=>sy.cancel()};
 window.claude={use:async n=>n=='tts'?tts:null}}
/* works without internet once everything has been saved to the phone */
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
/* ask the phone not to clear saved progress */
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
})();
