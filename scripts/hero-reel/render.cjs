const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:960,height:540}});
await p.goto('file:///tmp/reel/reel.html');await p.evaluate(()=>document.fonts.ready);
await p.waitForFunction(()=>[...document.querySelectorAll('video')].every(v=>v.readyState>=2),null,{timeout:30000});
const T=await p.evaluate(()=>TOTAL);const F=24,N=Math.round(T*F);const only=process.env.ONLY?process.env.ONLY.split(',').map(Number):null;
for(let i=0;i<N;i++){if(only&&!only.includes(i))continue;await p.evaluate(t=>setT(t),i/F);await p.screenshot({path:`frames/f${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:92});}
console.log('T',T,'N',N);await b.close();})();
