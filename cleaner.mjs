// Pure browser-side text transformations. Individual options are independently configurable.
export const KNOWN = new Map([[0x200B,'Zero-width space'],[0x200C,'Zero-width non-joiner'],[0x200D,'Zero-width joiner'],[0x2060,'Word joiner'],[0xFEFF,'Byte order mark'],[0x00AD,'Soft hyphen'],[0x00A0,'Non-breaking space'],[0x202F,'Narrow non-breaking space'],[0x200E,'Left-to-right mark'],[0x200F,'Right-to-left mark'],[0x0009,'Tab'],[0x000D,'Carriage return']]);
for(let cp=0x202A;cp<=0x202E;cp++)KNOWN.set(cp,'Bidirectional formatting control');
for(let cp=0x2066;cp<=0x2069;cp++)KNOWN.set(cp,'Bidirectional isolate control');
export const DEFAULT_OPTIONS={hidden:true,nbsp:true,dashes:true,quotes:true,ellipsis:true,trailing:true,asterisks:true,headings:true,lookalikes:true,unicode:true};
export function inspect(text){const found=new Map();for(const ch of text){const cp=ch.codePointAt(0);if(KNOWN.has(cp)||/\p{Cf}/u.test(ch)){const item=found.get(cp)||{codePoint:'U+'+cp.toString(16).toUpperCase().padStart(4,'0'),name:KNOWN.get(cp)||'Unicode format character',count:0};item.count++;found.set(cp,item)}}return [...found.values()].sort((a,b)=>a.codePoint.localeCompare(b.codePoint))}
// Small, explicit mapping rather than pretending to implement all Unicode confusables.
const CONFUSABLES=new Map(Object.entries({'Α':'A','Β':'B','Ε':'E','Ζ':'Z','Η':'H','Ι':'I','Κ':'K','Μ':'M','Ν':'N','Ο':'O','Ρ':'P','Τ':'T','Χ':'X','а':'a','е':'e','о':'o','р':'p','с':'c','х':'x','і':'i','ј':'j','А':'A','В':'B','Е':'E','К':'K','М':'M','Н':'H','О':'O','Р':'P','С':'C','Т':'T','Х':'X'}));
export function clean(text,{mode='safe',markdown=false,options}={}){if(typeof text!=='string')throw new TypeError('Expected text');if(!['safe','aggressive'].includes(mode))throw new RangeError('Unknown cleaning mode');const o=options?{...DEFAULT_OPTIONS,...options}:{...DEFAULT_OPTIONS,asterisks:markdown,headings:markdown,lookalikes:false,dashes:false,quotes:false,ellipsis:false,unicode:false};let s=text.replace(/\r\n?/g,'\n');
if(o.unicode)s=s.normalize('NFC');
if(o.nbsp)s=s.replace(/[\u00A0\u202F]/g,' ');
if(o.hidden){s=s.replace(/[\u200B\uFEFF]/g,'');if(mode==='aggressive')s=s.replace(/[\u200C\u200D\u2060\u00AD\u200E\u200F\u202A-\u202E\u2066-\u2069]/g,'')}
if(o.dashes)s=s.replace(/[\u2010-\u2015\u2212]/g,'-');
if(o.quotes)s=s.replace(/[\u2018\u2019\u201A\u201B]/g,"'").replace(/[\u201C\u201D\u201E\u201F]/g,'"');
if(o.ellipsis)s=s.replace(/\u2026/g,'...');
if(o.lookalikes)s=Array.from(s,ch=>CONFUSABLES.get(ch)||ch).join('');
let fence=null;const lines=s.split('\n').map(line=>{const match=line.match(/^ {0,3}(`{3,}|~{3,})/);if(match){const marker=match[1];if(!fence)fence={char:marker[0],length:marker.length};else if(marker[0]===fence.char&&marker.length>=fence.length)fence=null;return line}if(fence)return line;let result=line;if(o.trailing)result=result.replace(/[ \t]+$/g,'');if(mode==='aggressive')result=result.replace(/\t/g,' ');result=result.replace(/(?<=\S) {2,}(?=\S)/g,' ');if(o.headings)result=result.replace(/^ {0,3}#{1,6} +/,'');if(o.asterisks)result=result.replace(/\*\*([^*\n]+)\*\*/g,'$1').replace(/(?<!\*)\*([^*\n]+)\*(?!\*)/g,'$1');if(markdown)result=result.replace(/`([^`\n]+)`/g,'$1');return result});
const output=[];let blanks=0;fence=null;for(const line of lines){const match=line.match(/^ {0,3}(`{3,}|~{3,})/);if(match){const marker=match[1];if(!fence)fence={char:marker[0],length:marker.length};else if(marker[0]===fence.char&&marker.length>=fence.length)fence=null}if(!fence&&line.trim()===''){if(++blanks>1)continue}else blanks=0;output.push(line)}return output.join('\n')}
