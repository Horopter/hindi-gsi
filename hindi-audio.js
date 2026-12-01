
 'use strict';
(() => {
 const KEY='hindi-gsi-voice';
 const RATE_KEY='hindi-gsi-rate';
 const PHONEME_IDS={" ":3,"!":4,"\"":150,"#":149,"$":2,"'":5,"(":6,")":7,",":8,"-":9,".":10,"0":130,"1":131,"2":132,"3":133,"4":134,"5":135,"6":136,"7":137,"8":138,"9":139,":":11,";":12,"?":13,"X":156,"^":1,"_":0,"a":14,"b":15,"c":16,"d":17,"e":18,"f":19,"g":154,"h":20,"i":21,"j":22,"k":23,"l":24,"m":25,"n":26,"o":27,"p":28,"q":29,"r":30,"s":31,"t":32,"u":33,"v":34,"w":35,"x":36,"y":37,"z":38,"æ":39,"ç":40,"ð":41,"ø":42,"ħ":43,"ŋ":44,"œ":45,"ǀ":46,"ǁ":47,"ǂ":48,"ǃ":49,"ɐ":50,"ɑ":51,"ɒ":52,"ɓ":53,"ɔ":54,"ɕ":55,"ɖ":56,"ɗ":57,"ɘ":58,"ə":59,"ɚ":60,"ɛ":61,"ɜ":62,"ɞ":63,"ɟ":64,"ɠ":65,"ɡ":66,"ɢ":67,"ɣ":68,"ɤ":69,"ɥ":70,"ɦ":71,"ɧ":72,"ɨ":73,"ɪ":74,"ɫ":75,"ɬ":76,"ɭ":77,"ɮ":78,"ɯ":79,"ɰ":80,"ɱ":81,"ɲ":82,"ɳ":83,"ɴ":84,"ɵ":85,"ɶ":86,"ɸ":87,"ɹ":88,"ɺ":89,"ɻ":90,"ɽ":91,"ɾ":92,"ʀ":93,"ʁ":94,"ʂ":95,"ʃ":96,"ʄ":97,"ʈ":98,"ʉ":99,"ʊ":100,"ʋ":101,"ʌ":102,"ʍ":103,"ʎ":104,"ʏ":105,"ʐ":106,"ʑ":107,"ʒ":108,"ʔ":109,"ʕ":110,"ʘ":111,"ʙ":112,"ʛ":113,"ʜ":114,"ʝ":115,"ʟ":116,"ʡ":117,"ʢ":118,"ʦ":155,"ʰ":145,"ʲ":119,"ˈ":120,"ˌ":121,"ː":122,"ˑ":123,"˞":124,"ˤ":146,"̃":141,"̧":140,"̩":144,"̪":142,"̯":143,"̺":152,"̻":153,"β":125,"ε":147,"θ":126,"χ":127,"ᵻ":128,"↑":151,"↓":148,"ⱱ":129};
 const VOICES={
  female:'https://huggingface.co/rhasspy/piper-voices/resolve/main/hi/hi_IN/priyamvada/medium/hi_IN-priyamvada-medium.onnx',
  male:'https://huggingface.co/rhasspy/piper-voices/resolve/main/hi/hi_IN/pratham/medium/hi_IN-pratham-medium.onnx',
  maleWord:'https://huggingface.co/rhasspy/piper-voices/resolve/main/hi/hi_IN/rohan/medium/hi_IN-rohan-medium.onnx'
 };
 const SVG='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M3 9v6h4l5 4V5L7 9H3zm11.5 3a4.5 4.5 0 0 0-2.2-3.9v7.8A4.5 4.5 0 0 0 14.5 12zM12.3 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
 const CONTROLS='a.brandline,.topnav a,a.btn,a.card-revise,a.card-quiz,a.side-link,button.btn,button.hindi-pad-tab,button.hindi-pad-action,button.hindi-pad-toggle,button.word-tile,button.category-tile,button.category-heading';
 const FIELDS='.answer-feedback>.hi,.example>.hi,.hero-example>p[lang=hi],.scene-card>p.hi,.breakdown,[data-builder-sentence],.worked-example>p[lang=hi],.hi-title,.field,.sound-vowel,.ak-cell,.conjunct-card,.number-grid > div,.examples-table > div,.example-set > p,.declension-card > div,.declension-card > h4,.visual-card,.lesson h2,.lesson h3,.lesson h4,.lesson td,.lesson th,h2.question-title,.passage,label.option,.topic-card h3,.topic-card > p,.match-row,.script-practice';
 let decorating=false, run=0, ctx=null, source=null, currentAudio=null, currentBtn=null, currentHost=null;
 const packs={};
 let ortReady=null, ipaReady=null;
 function voice(){try{return localStorage.getItem(KEY)==='male'?'male':'female'}catch{return 'female'}}
 function packFor(text){
  if(voice()!=='male')return 'female';
  return /\s/.test(text)?'male':'maleWord';
 }
 function rate(){const raw=localStorage.getItem(RATE_KEY);const n=Number(raw);if(raw==null||!Number.isFinite(n))return 1;return Math.min(1.5,Math.max(0.6,n))}
 function status(text){const msg=text||'';const el=document.getElementById('audioStatus');if(el)el.textContent=msg;const vis=document.getElementById('speakStatus');if(vis)vis.textContent=msg}
 function hindiOf(text){return ((text||'').match(/[\u0900-\u097F][\u0900-\u097F\u0964\u0965\s'’-]*/g)||[]).join(' ').replace(/\s+/g,' ').trim()}
 function letterName(text){
  const t=String(text||'').trim();
  if(t==='ङ')return 'अंग';
  if(t==='ञ')return 'अञ';
  if(t==='ण')return 'अण';
  if(/^(?:[\u0915-\u0939\u0958-\u095F][\u093C]?(?:\u094D[\u0915-\u0939\u0958-\u095F][\u093C]?)*)$/.test(t))return t+'अ';
  return t;
 }
 function isLetterName(text){
  const t=String(text||'').normalize('NFC').replace(/[\u200b-\u200d\ufeff]/g,'').trim();
  if(/^(?:अं|अः|अञ|अण|अंग|[अआइईउऊऋएऐओऔ])$/.test(t))return true;
  return /^(?:[\u0915-\u0939\u0958-\u095F][\u093C]?(?:\u094D[\u0915-\u0939\u0958-\u095F][\u093C]?)*)अ$/.test(t);
 }
 function bareLetter(text){
  const t=String(text||'').normalize('NFC').replace(/[\u200b-\u200d\ufeff]/g,'').trim();
  if(/^(?:अं|अः|[अआइईउऊऋएऐओऔ])$/.test(t))return t;
  if(/^(?:[\u0915-\u0939\u0958-\u095F][\u093C]?(?:\u094D[\u0915-\u0939\u0958-\u095F][\u093C]?)*)$/.test(t))return t;
  return '';
 }
 function sourceText(el){const say=el?.getAttribute?.('data-say');return say?say:plain(el)}
 function phonemeIds(ipa){
  const ids=[PHONEME_IDS['^'], PHONEME_IDS._];
  for(const ch of ipa){
   const id=PHONEME_IDS[ch];
   if(id==null)continue;
   ids.push(id, PHONEME_IDS._);
  }
  ids.push(PHONEME_IDS.$);
  return ids;
 }
 function pieces(text){
  const bits=text.split(/(?<=[।!?])/).map(part=>part.trim()).filter(Boolean);
  const out=[];
  for(const bit of (bits.length?bits:[text])){
   if(bit.length<=160){out.push(bit);continue}
   let cur='';
   for(const word of bit.split(/\s+/)){
    if(cur&&(cur+' '+word).length>160){out.push(cur);cur=word}
    else cur=cur?cur+' '+word:word;
   }
   if(cur)out.push(cur);
  }
  return out.length?out:[text];
 }
 function syncVoice(){
  const chosen=voice();
  document.querySelectorAll('.voice-choice').forEach(btn=>{
   const on=btn.dataset.voice===chosen;
   btn.setAttribute('aria-pressed',on?'true':'false');
  });
 }
 function syncRate(){
  const value=String(rate());
  const label=rate()<0.9?'Slow':rate()>1.1?'Fast':'Normal';
  document.querySelectorAll('.rate-setting input').forEach(input=>{
   input.value=value;
   input.setAttribute('aria-valuetext',label);
  });
 }
 function plain(el){
  if(!el)return '';
  if(el.classList.contains('field')){
   const label=el.querySelector('label')?.textContent||'';
   const control=el.querySelector('input,select,textarea');
   let value='';
   if(control){
    if(control.tagName==='SELECT')value=control.selectedOptions?.[0]?.textContent||'';
    else value=control.value||'';
   }
   return [label,value].filter(Boolean).join('. ').replace(/\s+/g,' ').trim();
  }
  const clone=el.cloneNode(true);
  clone.querySelectorAll('.say-btn,.voice-setting').forEach(n=>n.remove());
  return (clone.textContent||'').replace(/\s+/g,' ').trim();
 }
 function makeButton(host){
  const btn=document.createElement('button');
  btn.type='button';
  btn.className='say-btn';
  btn.innerHTML=SVG;
  const name=hindiOf(sourceText(host)).slice(0,80)||'this Hindi text';
  btn.setAttribute('aria-label','Play '+name);
  return btn;
 }
 function decorate(root){
  root.querySelectorAll(CONTROLS).forEach(el=>{
   if(el.dataset.audio==='1'||el.closest('.voice-setting,.say-btn'))return;
   if(!hindiOf(plain(el)))return;
   const wrap=document.createElement('span');
   wrap.className='with-audio';
   el.replaceWith(wrap);
   wrap.append(el,makeButton(el));
   el.dataset.audio='1';
  });
  root.querySelectorAll(FIELDS).forEach(el=>{
   if(el.dataset.audio==='1'||el.closest('.voice-setting,.with-audio,.say-btn'))return;
   if(!hindiOf(plain(el)))return;
   el.classList.add('has-audio');
   el.append(makeButton(el));
   el.dataset.audio='1';
  });
 }
 function hostOf(btn){
  const parent=btn.parentElement;
  if(!parent)return null;
  if(parent.classList.contains('with-audio'))return parent.querySelector(':scope > :not(.say-btn)');
  return parent;
 }
 function clearPlaying(){
  currentBtn?.classList.remove('is-playing','is-loading');
  currentBtn?.removeAttribute('aria-busy');
  currentHost?.classList.remove('is-sounding');
  currentBtn=null;currentHost=null;
 }
 function stop(){
  run++;
  try{source?.stop()}catch{}
  source=null;
  try{currentAudio?.pause()}catch{}
  currentAudio=null;
  clearPlaying();
 }
 function playPcm(pcm,sampleRate,myRun){
  if(!ctx||ctx.state==='closed')ctx=new AudioContext();
  const buffer=ctx.createBuffer(1,pcm.length,sampleRate);
  buffer.getChannelData(0).set(pcm);
  const node=ctx.createBufferSource();
  node.buffer=buffer;
  node.connect(ctx.destination);
  source=node;
  return new Promise(resolve=>{
   node.onended=resolve;
   if(myRun!==run){resolve();return}
   node.start();
  });
 }
 function loadOrt(){
  if(ortReady)return ortReady;
  ortReady=(async()=>{
   const ortMod=await import('https://cdn.jsdelivr.net/npm/onnxruntime-web@1.21.0/dist/ort.wasm.min.mjs');
   const ort=ortMod.env?ortMod:ortMod.default;
   if(ort?.env?.wasm){
    ort.env.wasm.wasmPaths='https://cdn.jsdelivr.net/npm/onnxruntime-web@1.21.0/dist/';
    ort.env.wasm.numThreads=1;
    ort.env.wasm.proxy=false;
   }
   globalThis.ort=ort;
   return ort;
  })().catch(err=>{ortReady=null;throw err});
  return ortReady;
 }
 function loadPhonemes(){
  if(!ipaReady)ipaReady=(async()=>{
   const mod=await import('https://cdn.jsdelivr.net/npm/espeak-phonemizer@0.2.0/dist/espeak.mjs');
   await mod.initialize('https://cdn.jsdelivr.net/npm/espeak-phonemizer@0.2.0/dist');
   await mod.setVoice('hi');
   return mod.getPhonemes;
  })().catch(err=>{ipaReady=null;throw err});
  return ipaReady;
 }
 function clausePhonemes(getPhonemes,text){
  const out=[];
  for(const bit of pieces(text)){
   for(const row of getPhonemes(bit)){
    const ipa=(String(row.phonemes||'').replace(/\([^)]*\)/g,'')+(row.terminator||'')).normalize('NFD');
    if([...ipa].some(ch=>PHONEME_IDS[ch]!=null&&ch!==' '))out.push(ipa);
   }
  }
  return out;
 }
 async function modelBytes(url){
  let cache=null;
  try{cache=await caches.open('hindi-gsi-piper-v1')}catch{}
  if(cache){
   const hit=await cache.match(url);
   if(hit)return await hit.arrayBuffer();
  }
  const res=await fetch(url);
  if(!res.ok)throw new Error('voice download failed');
  const buf=await res.arrayBuffer();
  if(cache){try{await cache.put(url,new Response(buf.slice(0)))}catch{}}
  return buf;
 }
 async function loadPack(id){
  if(packs[id])return packs[id];
  packs[id]=(async()=>{
   const [ort,getPhonemes]=await Promise.all([loadOrt(),loadPhonemes()]);
   const bytes=await modelBytes(VOICES[id]);
   const session=await ort.InferenceSession.create(bytes,{executionProviders:['wasm'],graphOptimizationLevel:'basic'});
   return {session,getPhonemes,sampleRate:22050};
  })().catch(err=>{delete packs[id];throw err});
  return packs[id];
 }
 async function speakClause(pack,ipa,speed){
  if(!ipa)return new Float32Array(0);
  const ids=phonemeIds(ipa);
  const ort=globalThis.ort;
  const input=new ort.Tensor('int64',BigInt64Array.from(ids,n=>BigInt(n)),[1,ids.length]);
  const inputLengths=new ort.Tensor('int64',BigInt64Array.of(BigInt(ids.length)),[1]);
  const lengthScale=1/Math.min(1.5,Math.max(0.6,speed||1));
  const scales=new ort.Tensor('float32',Float32Array.of(0.667,lengthScale,0.8),[3]);
  const result=await pack.session.run({input,input_lengths:inputLengths,scales});
  const audio=result.output?.data||result[pack.session.outputNames[0]]?.data;
  return audio?Float32Array.from(audio):new Float32Array(0);
 }
 async function synthesize(pack,text,speed){
  const pieces=[];
  for(const ipa of clausePhonemes(pack.getPhonemes,text))pieces.push(await speakClause(pack,ipa,speed));
  const audible=pieces.filter(part=>part.length);
  if(!audible.length)return new Float32Array(0);
  const gap=Math.round(0.08*pack.sampleRate);
  const total=audible.reduce((n,part)=>n+part.length,0)+gap*Math.max(0,audible.length-1);
  const pcm=new Float32Array(total);
  let offset=0;
  audible.forEach((part,index)=>{
   pcm.set(part,offset);
   offset+=part.length+(index<audible.length-1?gap:0);
  });
  return pcm;
 }
 function clipLookupText(text){
  return String(text||'').normalize('NFC').replace(/[\u200b-\u200d\ufeff]/g,'').replace(/\s+/g,' ').trim();
 }
 let clipManifestPromise=null;
 let letterManifestPromise=null;
 let elevenManifestPromise=null;
 function loadLetterManifest(){
  if(!letterManifestPromise){
   const ctrl=new AbortController();
   const timer=setTimeout(()=>ctrl.abort(),8000);
   letterManifestPromise=fetch('audio/cartesia/manifest.json?v=commas',{signal:ctrl.signal}).then(r=>r.ok?r.json():null).catch(()=>null).finally(()=>clearTimeout(timer));
  }
  return letterManifestPromise;
 }
 function loadClipManifest(){
  if(!clipManifestPromise){
   const ctrl=new AbortController();
   const timer=setTimeout(()=>ctrl.abort(),8000);
   clipManifestPromise=fetch('audio/cartesia/speech/manifest.json?v=progressive-studio-20261201',{signal:ctrl.signal}).then(r=>r.ok?r.json():null).catch(()=>null).finally(()=>clearTimeout(timer));
  }
  return clipManifestPromise;
 }
 function loadElevenManifest(){
  if(!elevenManifestPromise){
   const ctrl=new AbortController();
   const timer=setTimeout(()=>ctrl.abort(),8000);
   elevenManifestPromise=fetch('audio/elevenlabs/manifest.json?v=fallback',{signal:ctrl.signal}).then(r=>r.ok?r.json():null).catch(()=>null).finally(()=>clearTimeout(timer));
  }
  return elevenManifestPromise;
 }
 function looseClipUrl(manifest,text){
  const direct=clipUrl(manifest,text);
  if(direct)return direct;
  const bare=text.replace(/[।॥\s]+$/g,'').trim();
  return bare&&bare!==text?clipUrl(manifest,bare):'';
 }
 function clipUrl(manifest,text){
  const row=manifest?.clips?.[text];
  if(!row)return '';
  const gender=voice()==='male'?'male':'female';
  const file=row[gender];
  return typeof file==='string'?file:'';
 }
 function wordClipUrls(manifest,text){
  if(!/[\s।॥]/.test(text))return null;
  const parts=text.split(/[\s।॥]+/).map(part=>clipLookupText(letterName(part.trim()))).filter(Boolean);
  if(parts.length<2||parts.some(isLetterName))return null;
  const urls=parts.map(part=>clipUrl(manifest,part));
  if(urls.some(url=>!url))return null;
  return urls;
 }
 function playUrl(url,speed,myRun){
  return new Promise((resolve,reject)=>{
   if(myRun!==run){resolve();return}
   const audio=new Audio(url);
   currentAudio=audio;
   let settled=false;
   const finish=()=>{if(settled)return;settled=true;resolve()};
   const fail=()=>{if(settled)return;settled=true;reject(new Error('clip'))};
   const apply=()=>{try{audio.playbackRate=speed}catch{}};
   audio.addEventListener('loadedmetadata',apply);
   audio.addEventListener('ended',finish);
   audio.addEventListener('pause',()=>{if(myRun!==run)finish()});
   audio.addEventListener('error',fail);
   audio.play().then(apply).catch(fail);
  });
 }
 async function play(btn){
  return speak(sourceText(hostOf(btn)),btn,hostOf(btn));
 }
 async function speak(text,btn,host){
  const raw=hindiOf(String(text||''));
  const bare=bareLetter(raw);
  text=letterName(raw);
  if(!text){status(btn&&btn.classList.contains('listen-btn')?'Type Hindi to listen.':'Nothing to play.');return}
  if(btn&&(btn.classList.contains('is-playing')||btn.classList.contains('is-loading'))){stop();status('Stopped.');return}
  stop();
  const myRun=++run;
  const speed=rate();
  currentBtn=btn||null;currentHost=host||null;
  const typed=!!(btn&&(btn.classList.contains('listen-btn')||btn.classList.contains('speak-chip')));
  if(btn){btn.classList.add('is-loading');btn.setAttribute('aria-busy','true')}
  host?.classList.add('is-sounding');
  if(typed)status('Checking the recordings.');
  if(!ctx||ctx.state==='closed')ctx=new AudioContext();
  ctx.resume();
  try{
   if(bare){
    const letters=await loadLetterManifest();
    if(myRun!==run)return;
    const letterUrl=clipUrl(letters,bare);
    if(letterUrl){
     if(btn){btn.classList.remove('is-loading');btn.classList.add('is-playing');btn.removeAttribute('aria-busy')}
     status('Playing.');
     await playUrl(letterUrl,speed,myRun);
     if(myRun!==run)return;
     stop();
     status('');
     return;
    }
   }
   const manifest=await loadClipManifest();
   if(myRun!==run)return;
   const key=clipLookupText(text);
   let direct=isLetterName(key)||bare?'':clipUrl(manifest,key);
   let sequence=direct||typed?null:wordClipUrls(manifest,key);
   if(!direct&&!sequence&&!isLetterName(key)&&!bare){
    const recorded=await loadElevenManifest();
    if(myRun!==run)return;
    direct=looseClipUrl(recorded,key);
    sequence=direct||typed?null:wordClipUrls(recorded,key);
   }
   if(direct||sequence){
    if(btn){btn.classList.remove('is-loading');btn.classList.add('is-playing');btn.removeAttribute('aria-busy')}
    status('Playing.');
    if(direct)await playUrl(direct,speed,myRun);
    else{for(const url of sequence){if(myRun!==run)return;await playUrl(url,speed,myRun)}}
    if(myRun!==run)return;
    stop();
    status('');
    return;
   }
  }catch{
   if(myRun!==run)return;
   try{currentAudio?.pause()}catch{}
   currentAudio=null;
   if(btn){btn.classList.remove('is-playing');btn.classList.add('is-loading');btn.setAttribute('aria-busy','true')}
  }
  const packId=packFor(text);
  status('Loading the '+(packId==='female'?'female':'male')+' Hindi voice. The first time for this voice downloads about 70 MB.');
  let pack=null;
  try{pack=await loadPack(packId)}catch{
   if(myRun!==run)return;
   stop();status('The Hindi voice could not be loaded.');return;
  }
  if(myRun!==run)return;
  if(btn){btn.classList.remove('is-loading');btn.classList.add('is-playing');btn.removeAttribute('aria-busy')}
  status('Playing.');
  try{
   const pcm=await synthesize(pack,text,speed);
   if(myRun!==run)return;
   if(pcm.length>1)await playPcm(pcm,pack.sampleRate,myRun);
  }catch{
   if(myRun!==run)return;
   stop();status('Playing stopped because the voice ran into a problem.');return;
  }
  if(myRun!==run)return;
  stop();
  status('');
 }
 function mount(){
  if(decorating)return;
  decorating=true;
  try{decorate(document);syncVoice();syncRate();loadLetterManifest();loadClipManifest();loadElevenManifest()}finally{decorating=false}
 }
 document.addEventListener('pointerdown',ev=>{if(ev.target.closest('.say-btn'))ev.stopPropagation()},{capture:true});
 document.addEventListener('click',ev=>{
  const say=ev.target.closest('.say-btn');
  if(say){ev.preventDefault();ev.stopPropagation();play(say).catch(()=>{stop();status('Playing stopped because the voice ran into a problem.')});return}
  const listen=ev.target.closest('.listen-btn');
  if(listen){ev.preventDefault();ev.stopPropagation();const box=document.getElementById(listen.getAttribute('data-target')||'speakText');speak(box?box.value:'',listen,listen).catch(()=>{stop();status('Playing stopped because the voice ran into a problem.')});return}
  const chip=ev.target.closest('.speak-chip');
  if(chip){ev.preventDefault();ev.stopPropagation();const word=chip.getAttribute('data-insert')||'';const box=document.getElementById('speakText');if(box){const cur=box.value;box.value=(cur&&!/\s$/.test(cur)?cur+' ':'')+word;box.focus()}speak(word,chip,chip).catch(()=>{stop();status('Playing stopped because the voice ran into a problem.')});return}
  const choice=ev.target.closest('.voice-choice');
  if(!choice)return;
  ev.preventDefault();ev.stopPropagation();
  try{localStorage.setItem(KEY,choice.dataset.voice==='male'?'male':'female')}catch{}
  syncVoice();
  stop();
  status(voice()==='male'?'Male voice selected.':'Female voice selected.');
 },true);
 document.addEventListener('input',ev=>{
  const slider=ev.target.closest?.('.rate-setting input');
  if(!slider)return;
  const value=Math.min(1.5,Math.max(0.6,Number(slider.value)||1));
  try{localStorage.setItem(RATE_KEY,String(value))}catch{}
  syncRate();
  stop();
  status(value<0.9?'Slower speech.':value>1.1?'Faster speech.':'Normal speech speed.');
 },true);
 new MutationObserver(()=>{if(!decorating)mount()}).observe(document.body,{childList:true,subtree:true});
 window.HindiAudio={mount,stop,say:(text,btn)=>speak(text,btn||null,btn||null)};
 mount();
})();

