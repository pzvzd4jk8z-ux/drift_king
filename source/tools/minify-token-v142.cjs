/* Only remove comments/duplicate whitespace. Keep every JavaScript token
   lexeme and every possible line break (ASI, restricted grammar). Then prove
   the parsed AST is identical rather than using regex-based JS minification. */
const fs=require('fs'),assert=require('assert');
let acorn;try{acorn=require('acorn')}catch{acorn=require('internal/deps/acorn/acorn/dist/acorn')}
const input=fs.readFileSync(process.argv[2],'utf8'),re=/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g;
const rawJS=process.argv[2].endsWith('.js'),scripts=rawJS?[]:[...input.matchAll(re)],main=rawJS?null:scripts.reduce((a,b)=>a[1].length>b[1].length?a:b);
const opts={ecmaVersion:'latest',sourceType:'script',allowAwaitOutsideFunction:true};
const original=rawJS?input:main[1],tokens=[],ast=acorn.parse(original,{...opts,onToken:tokens});
let compact='',end=0;
for(const t of tokens){const gap=original.slice(end,t.start);if(gap.length)compact+=/[\r\n\u2028\u2029]/.test(gap)?'\n':' ';compact+=original.slice(t.start,t.end);end=t.end}
const rest=original.slice(end);if(rest.length)compact+='\n';
const next=acorn.parse(compact,opts),norm=x=>JSON.stringify(x,(k,v)=>['start','end','loc','range'].includes(k)?undefined:v);
assert(norm(ast)===norm(next),'minification changed AST');
const from=rawJS?0:main.index+main[0].indexOf(main[1]),out=rawJS?compact:input.slice(0,from)+compact+input.slice(from+original.length);
fs.writeFileSync(process.argv[3],out);
console.log('JS AST exact;',Buffer.byteLength(original),'→',Buffer.byteLength(compact),'bytes');
