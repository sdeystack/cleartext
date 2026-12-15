import {markdownToPlainText} from './markdown.mjs';
const input=document.getElementById('input'),output=document.getElementById('output');
const clean=document.getElementById('clean'),status=document.getElementById('status');
if(input&&output&&clean){
  const box=document.createElement('label');box.className='small';box.style.cssText='display:inline-flex;align-items:center;gap:6px;margin:6px 0';
  const checkbox=document.createElement('input');checkbox.type='checkbox';checkbox.id='markdown-full';
  box.append(checkbox,document.createTextNode(' Convert Markdown to plain text'));
  const controls=document.querySelector('.controls');if(controls)controls.before(box);
  const legacy=document.getElementById('markdown');
  checkbox.addEventListener('change',()=>{if(checkbox.checked&&legacy)legacy.checked=false;clean.click()});
  if(legacy)legacy.addEventListener('change',()=>{if(legacy.checked)checkbox.checked=false});
  // Register after the existing cleaner's listener; modify only the cleaned result.
  clean.addEventListener('click',()=>{if(!checkbox.checked)return;output.value=markdownToPlainText(output.value);output.dispatchEvent(new Event('input',{bubbles:true}));if(status)status.textContent='Markdown converted to plain text locally. Review the result.'});
  // Existing automatic cleaning and preset clicks call clean.click(), so they inherit this option.
}
