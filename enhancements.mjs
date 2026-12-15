// ClearText progressive enhancement: no external services or user text uploads.
const root=document.querySelector('main');
const input=document.getElementById('input'),output=document.getElementById('output');
const status=document.getElementById('status'),cleanButton=document.getElementById('clean');
const mode=document.getElementById('mode');
if(root&&input&&output&&status&&cleanButton&&mode){
 const settings=document.createElement('section');settings.className='ct-upgrade panel';settings.setAttribute('aria-label','Quick actions and inspection');
 settings.innerHTML=`<h2>Quick actions</h2><div class="ct-row"><button type="button" data-preset="invisible">Invisible only</button><button type="button" data-preset="plain">Plain text</button><button type="button" data-preset="safe">Safe defaults</button><button type="button" id="ct-paste">Paste &amp; Clean</button></div><div class="ct-row"><label><input type="checkbox" id="ct-auto"> Auto-clean on paste</label><label><input type="checkbox" id="ct-xray"> Show invisible character X-ray</label></div><p class="muted small" id="ct-metrics" aria-live="polite">No changes yet.</p><div id="ct-xray-view" class="ct-xray" hidden aria-label="Visible representation of hidden characters"></div><p class="muted small">X-ray is a read-only representation of the original text. All processing stays in your browser.</p>`;
 const controls=root.querySelector('.controls');if(controls)controls.before(settings);else root.prepend(settings);
 const $=id=>document.getElementById(id);
 const optionKeys=['hidden','nbsp','dashes','quotes','ellipsis','trailing','asterisks','headings','lookalikes','unicode'];
 const preset={invisible:{hidden:true,nbsp:true,dashes:false,quotes:false,ellipsis:false,trailing:false,asterisks:false,headings:false,lookalikes:false,unicode:false},plain:{hidden:true,nbsp:true,dashes:true,quotes:true,ellipsis:true,trailing:true,asterisks:true,headings:true,lookalikes:false,unicode:true},safe:{hidden:true,nbsp:true,dashes:false,quotes:false,ellipsis:false,trailing:true,asterisks:false,headings:false,lookalikes:false,unicode:true}};
 function applyPreset(name){for(const key of optionKeys){const el=document.querySelector(`[data-option="${key}"]`);if(el)el.checked=preset[name][key]}mode.value='safe';const md=$('markdown');if(md)md.checked=false;cleanButton.click();updateMetrics();save();status.textContent=`${name==='invisible'?'Invisible only':name==='plain'?'Plain text':'Safe defaults'} preset applied.`}
 settings.querySelectorAll('[data-preset]').forEach(b=>b.addEventListener('click',()=>applyPreset(b.dataset.preset)));
 function countCodepoints(s){return Array.from(s).length}
 function updateMetrics(){const a=countCodepoints(input.value),b=countCodepoints(output.value);$('ct-metrics').textContent=`Original: ${a.toLocaleString()} characters · Cleaned: ${b.toLocaleString()} characters · Net change: ${b-a>0?'+':''}${(b-a).toLocaleString()}. Counts are Unicode code points, not grapheme clusters.`}
 cleanButton.addEventListener('click',()=>queueMicrotask(updateMetrics));
 // Keep the displayed counts synchronized with edits and paste-driven cleaning.
 input.addEventListener('input',()=>queueMicrotask(updateMetrics));
 input.addEventListener('paste',()=>setTimeout(updateMetrics,30));
 output.addEventListener('input',updateMetrics);
 const aliases=new Map([[0x200B,'ZWSP'],[0x200C,'ZWNJ'],[0x200D,'ZWJ'],[0xFEFF,'BOM'],[0x00A0,'NBSP'],[0x202F,'NNBSP'],[0x2060,'WJ'],[0x00AD,'SHY'],[0x200E,'LRM'],[0x200F,'RLM']]);for(let i=0x202A;i<=0x202E;i++)aliases.set(i,'BIDI');for(let i=0x2066;i<=0x2069;i++)aliases.set(i,'BIDI');
 function renderXray(){const view=$('ct-xray-view');view.replaceChildren();view.hidden=!$('ct-xray').checked;if(view.hidden)return;const fragment=document.createDocumentFragment();let buffer='';function flush(){if(buffer){fragment.append(document.createTextNode(buffer));buffer=''}}let n=0;for(const ch of input.value){const cp=ch.codePointAt(0);const alias=aliases.get(cp)||(/\p{Cf}/u.test(ch)?'FORMAT':null);if(alias){flush();const mark=document.createElement('mark');mark.textContent=`[${alias} U+${cp.toString(16).toUpperCase().padStart(4,'0')}]`;mark.title=`Position ${n+1} (Unicode code points)`;fragment.append(mark)}else buffer+=ch;n++}flush();view.append(fragment)}
 $('ct-xray').addEventListener('change',renderXray);input.addEventListener('input',renderXray);
 input.addEventListener('paste',()=>{if($('ct-auto').checked)setTimeout(()=>{cleanButton.click();updateMetrics()},0)});
 $('ct-paste').addEventListener('click',async()=>{try{if(!navigator.clipboard?.readText)throw Error('unavailable');input.value=await navigator.clipboard.readText();input.dispatchEvent(new Event('input',{bubbles:true}));cleanButton.click();updateMetrics();status.textContent='Pasted and cleaned locally.'}catch{input.focus();status.textContent='Clipboard access unavailable. Paste into Original text and click Clean text.'}});
 const storageKey='cleartext.settings.v1';function save(){try{const values=Object.fromEntries(optionKeys.map(k=>[k,!!document.querySelector(`[data-option="${k}"]`)?.checked]));localStorage.setItem(storageKey,JSON.stringify({mode:mode.value,values,auto:$('ct-auto').checked,xray:$('ct-xray').checked,markdown:!!$('markdown')?.checked}))}catch{}}
 function restore(){try{const saved=JSON.parse(localStorage.getItem(storageKey)||'null');if(!saved||typeof saved!=='object')return;if(['safe','aggressive'].includes(saved.mode))mode.value=saved.mode;for(const k of optionKeys){const el=document.querySelector(`[data-option="${k}"]`);if(el&&typeof saved.values?.[k]==='boolean')el.checked=saved.values[k]}$('ct-auto').checked=!!saved.auto;$('ct-xray').checked=!!saved.xray;if($('markdown'))$('markdown').checked=!!saved.markdown;renderXray();updateMetrics()}catch{}}
 root.addEventListener('change',e=>{if(e.target.matches('[data-option],#mode,#markdown,#ct-auto,#ct-xray'))save()});restore();updateMetrics();
 document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();cleanButton.click()}if((e.ctrlKey||e.metaKey)&&e.shiftKey&&e.key.toLowerCase()==='c'&&output.value){e.preventDefault();$('copy')?.click()}});
}
