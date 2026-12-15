// Pure functions, no network or DOM dependencies.
export const KNOWN = new Map([
[0x200B,'Zero-width space'],[0x200C,'Zero-width non-joiner'],[0x200D,'Zero-width joiner'],[0x2060,'Word joiner'],[0xFEFF,'Byte order mark'],[0x00AD,'Soft hyphen'],[0x00A0,'Non-breaking space'],[0x202F,'Narrow non-breaking space'],[0x200E,'Left-to-right mark'],[0x200F,'Right-to-left mark'],[0x0009,'Tab'],[0x000D,'Carriage return']]);
for(let cp=0x202A;cp<=0x202E;cp++) KNOWN.set(cp,'Bidirectional formatting control');
for(let cp=0x2066;cp<=0x2069;cp++) KNOWN.set(cp,'Bidirectional isolate control');
export function inspect(text){const found=new Map();for(const ch of text){const cp=ch.codePointAt(0);if(KNOWN.has(cp)||(/\p{Cf}/u.test(ch)&&cp!==0x000A)){const name=KNOWN.get(cp)||'Unicode format character';const item=found.get(cp)||{codePoint:'U+'+cp.toString(16).toUpperCase().padStart(4,'0'),name,count:0};item.count++;found.set(cp,item)}}return [...found.values()].sort((a,b)=>a.codePoint.localeCompare(b.codePoint))}
export function clean(text,{mode='safe',markdown=false}={}){if(typeof text!=='string')throw new TypeError('Expected text');if(!['safe','aggressive'].includes(mode))throw new RangeError('Unknown cleaning mode');let s=text.replace(/\r\n?/g,'\n').replace(/[\u00A0\u202F]/g,' ').replace(/[\u200B\uFEFF]/g,'');if(mode==='aggressive')s=s.replace(/[\u200C\u200D\u2060\u00AD\u200E\u200F\u202A-\u202E\u2066-\u2069]/g,'');
// Preserve fenced code blocks, indentation, and tabs in safe mode.
let fenced=false;s=s.split('\n').map(line=>{if(/^\s{0,3}(`{3,}|~{3,})/.test(line)){fenced=!fenced;return line}if(fenced)return line;if(mode==='safe'){return line.replace(/[ \t]+$/g,'').replace(/(?<=\S) {2,}(?=\S)/g,' ')}return line.replace(/\t/g,' ').replace(/[ ]+$/g,'').replace(/ {2,}/g,' ')}).join('\n');
// Reduce extra blank lines only outside fenced code blocks.
let out=[],blanks=0;fenced=false;for(const line of s.split('\n')){if(/^\s{0,3}(`{3,}|~{3,})/.test(line))fenced=!fenced;if(!fenced&&line.trim()===''){blanks++;if(blanks>1)continue}else blanks=0;out.push(line)}s=out.join('\n');
if(markdown){ // Conservative inline Markdown removal, never touch fenced code.
let inFence=false;s=s.split('\n').map(line=>{if(/^\s{0,3}(`{3,}|~{3,})/.test(line)){inFence=!inFence;return line}if(inFence)return line;return line.replace(/^ {0,3}#{1,6} +/,'').replace(/\*\*([^*\n]+)\*\*/g,'$1').replace(/(?<!\*)\*([^*\n]+)\*(?!\*)/g,'$1').replace(/`([^`\n]+)`/g,'$1')}).join('\n')}
return s}
