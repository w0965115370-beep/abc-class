// 念字母：指定英文語音。沒指定時瀏覽器常用中文語音念英文字母，口音很重
// 自動挑的順序：Edge 的自然語音 > Google 美式 > Apple/Windows 常見女聲 > 任何美式 > 任何英文；老師在分組賽跑設定裡選過就用選的
const VOICE_PREF=[/Natural/i,/Google US English/i,/Samantha|Ava|Allison/i,/Jenny|Aria|Zira/i,/Google UK English Female/i,/en[-_]US/i,/./];
function enVoices(){try{return speechSynthesis.getVoices().filter(v=>/^en[-_]/i.test(v.lang))}catch(e){return[]}}
function pickVoice(){
  const vs=enVoices();let saved='';try{saved=localStorage.getItem('abc-voice')||''}catch(e){}
  return vs.find(v=>v.name===saved)||VOICE_PREF.map(r=>vs.find(v=>r.test(v.name)||r.test(v.lang))).find(Boolean);
}
function speak(L){
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(L.toUpperCase()),v=pickVoice();if(v)u.voice=v;u.lang=v?v.lang:'en-US';u.rate=.8;speechSynthesis.speak(u)}catch(e){}
}
try{speechSynthesis.getVoices()}catch(e){}
