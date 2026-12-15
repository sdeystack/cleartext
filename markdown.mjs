/** Conservative Markdown-to-plain-text conversion for pasted prose.
 * Preserves fenced code contents, math operators, and list numbering.
 * Does not implement the entire CommonMark specification.
 */
function inline(text){
  // Preserve inline code contents while removing their delimiters.
  const protectedCode=[];
  text=text.replace(/(`+)([^\n]*?)\1/g,(_,ticks,code)=>{const key=`\uE000${protectedCode.length}\uE001`;protectedCode.push(code);return key});
  // Images become their alternative text; links keep their readable label.
  text=text.replace(/!\[([^\]\n]*)\]\((?:<[^>\n]+>|[^)\n]*)\)/g,'$1');
  text=text.replace(/\[([^\]\n]+)\]\((?:<[^>\n]+>|[^)\n]*)\)/g,'$1');
  text=text.replace(/\[([^\]\n]+)\]\[[^\]\n]*\]/g,'$1');
  text=text.replace(/\*\*([^*\n]+)\*\*/g,'$1').replace(/__([^_\n]+)__/g,'$1');
  // Emphasis only when delimiters hug content; leave arithmetic 5 * 4 intact.
  text=text.replace(/(^|[^\w*])\*([^*\n]+)\*(?=$|[^\w*])/g,'$1$2');
  text=text.replace(/(^|[^\w_])_([^_\n]+)_(?=$|[^\w_])/g,'$1$2');
  text=text.replace(/~~([^~\n]+)~~/g,'$1');
  return text.replace(/\uE000(\d+)\uE001/g,(_,i)=>protectedCode[Number(i)]);
}
export function markdownToPlainText(value){
  if(typeof value!=='string')throw new TypeError('Expected text');
  const lines=value.replace(/\r\n?/g,'\n').split('\n');
  const output=[];let fence=null;
  for(const line of lines){
    const marker=line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
    if(marker){const sequence=marker[1];if(!fence){fence={char:sequence[0],length:sequence.length};continue}
      if(sequence[0]===fence.char&&sequence.length>=fence.length&&marker[2].trim()===''){fence=null;continue}}
    if(fence){output.push(line);continue}
    if(/^ {0,3}(?:-{3,}|\*{3,}|_{3,})\s*$/.test(line)){output.push('');continue}
    if(/^ {0,3}\[[^\]]+\]:\s+\S+/.test(line))continue;
    let result=line.replace(/^ {0,3}#{1,6}[ \t]+/,'').replace(/[ \t]+#+[ \t]*$/,'');
    result=result.replace(/^\s{0,3}(?:>\s?)+/,'');
    result=result.replace(/^(\s*)[-+*][ \t]+/,'$1• ');
    // Numbered lists retain their number and punctuation.
    result=result.replace(/^(\s*\d{1,9})[.)][ \t]+/,'$1. ');
    output.push(inline(result));
  }
  return output.join('\n').replace(/\n{3,}/g,'\n\n');
}
