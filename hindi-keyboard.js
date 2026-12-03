'use strict';
(() => {
const fields='textarea,input:not([type]),input[type="text"]';
let active=null,opener=null,group='Consonants';
const groups={Consonants:'क ख ग घ ङ च छ ज झ ञ ट ठ ड ढ ण त थ द ध न प फ ब भ म य र ल व श ष स ह ड़ ढ़ फ़'.split(' '),Vowels:'अ आ इ ई उ ऊ ऋ ए ऐ ओ औ'.split(' '),Matras:'ा ि ी ु ू ृ े ै ो ौ ं ँ ः ् ़'.split(' '),Signs:'। ? ! ० १ २ ३ ४ ५ ६ ७ ८ ९'.split(' ')};
const popup=document.createElement('section');popup.id='hindiKeyboard';popup.className='floating-hindi';popup.hidden=true;popup.setAttribute('role','dialog');popup.setAttribute('aria-label','Hindi typing keyboard');popup.innerHTML='<div class="hk-heading"><strong>हिंदी लिखिए</strong><button type="button" data-close aria-label="Close Hindi keyboard">✕</button></div><p class="hk-help">Choose a letter. Your cursor stays in the writing box.</p><div class="hk-groups"></div><div class="hk-keys"></div><div class="hk-actions"><button type="button" data-action="space">Space</button><button type="button" data-action="backspace">⌫</button><button type="button" data-action="enter">New line</button></div><p class="hk-status" role="status"></p>';
document.getElementById('hindiKeyboard')?.remove();document.body.append(popup);
function draw(){popup.querySelector('.hk-groups').innerHTML=Object.keys(groups).map(g=>`<button type="button" data-group="${g}" aria-pressed="${group===g}">${g}</button>`).join('');popup.querySelector('.hk-keys').innerHTML=groups[group].map(k=>`<button type="button" data-key="${k}" aria-label="Insert ${k}">${group==='Matras'?'◌':''}${k}</button>`).join('');}
function visible(el){return el&&el.isConnected&&!el.closest('[hidden],.hidden');}
function position(){if(!visible(active)){close(false);return;}if(opener&&popup.previousElementSibling!==opener)opener.after(popup);popup.style.width='min(100%, 356px)';popup.style.top='';popup.style.left='';}
function close(focus=true){popup.hidden=true;opener?.setAttribute('aria-expanded','false');if(focus)opener?.focus();}
function update(){position();}
function insert(text,start=active.selectionStart,end=active.selectionEnd){active.setRangeText(text,start,end,'end');active.dispatchEvent(new Event('input',{bubbles:true}));active.focus();update();}
function open(el,button,full=true){popup.dataset.mode=full?'keyboard':'suggestions';opener?.setAttribute('aria-expanded','false');active=el;opener=button;popup.hidden=false;button.setAttribute('aria-expanded','true');active.focus();update();}
function attach(root=document){if(!root)return;root.querySelectorAll(fields).forEach(el=>{if(el.dataset.hindiKeyboard||el.disabled||el.readOnly||el.closest('.hindi-pad,.floating-hindi'))return;el.dataset.hindiKeyboard='1';const b=document.createElement('button');b.type='button';b.className='hindi-input-trigger';b.textContent='अ · Keyboard';b.setAttribute('aria-label','Open Hindi keyboard for '+(el.getAttribute('aria-label')||el.id||'this writing box'));b.setAttribute('aria-controls','hindiKeyboard');b.setAttribute('aria-expanded','false');b.addEventListener('click',()=>{if(active===el&&!popup.hidden)close();else open(el,b);});el.after(b);});}
popup.addEventListener('pointerdown',ev=>{if(ev.target.closest('button'))ev.preventDefault();});
popup.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;if(b.hasAttribute('data-close'))return close();if(b.dataset.group){group=b.dataset.group;draw();position();return;}if(!visible(active))return close(false);if(b.dataset.key)return insert(b.dataset.key);const action=b.dataset.action;if(action==='space'){return insert(' ');}if(action==='enter')return insert('\n');if(action==='backspace'){let s=active.selectionStart,end=active.selectionEnd;if(s===end&&s>0)s-=Array.from(active.value.slice(0,s)).pop().length;insert('',s,end);}});
document.addEventListener('keydown',ev=>{if(!popup.hidden&&ev.key==='Escape'){ev.preventDefault();close();}});
document.addEventListener('pointerdown',ev=>{if(!popup.hidden&&!popup.contains(ev.target)&&ev.target!==active&&!ev.target.closest('.hindi-input-trigger'))close(false);});
document.addEventListener('focusin',ev=>{if(ev.target.matches(fields)&&ev.target!==active&&!popup.hidden)close(false);});
window.addEventListener('resize',()=>{if(!popup.hidden)position();});window.addEventListener('scroll',()=>{if(!popup.hidden)position();},true);
new MutationObserver(()=>{attach();if(!popup.hidden&&!visible(active))close(false);}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','class']});
draw();attach();
})();
