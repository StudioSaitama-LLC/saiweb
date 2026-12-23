(() => {
  'use strict';
  const canvas = document.getElementById('companion-scene');
  const ctx = canvas.getContext('2d');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const action = document.getElementById('demo-action');
  const cancel = document.getElementById('demo-cancel');
  const progress = document.getElementById('demo-progress');
  const message = document.getElementById('demo-message');
  const guidance = document.getElementById('demo-guidance');
  const title = document.getElementById('demo-state');
  const value = document.getElementById('demo-value');
  const count = document.getElementById('demo-count');
  let state = 'home', interval = null, started = 0, frame = null, visible = true;
  const duration = 5000;
  function rect(x,y,w,h,color) {ctx.fillStyle=color;ctx.fillRect(Math.round(x),Math.round(y),w,h);}
  function draw(time) {
    const t = reduced.matches ? 0 : time / 1000;
    ctx.clearRect(0,0,240,150);
    for(let x=4;x<240;x+=5)for(let y=4;y<150;y+=5)rect(x,y,1,1,'rgba(51,69,49,.05)');
    [20,210].forEach((x,j)=>{for(let n=0;n<7;n++){const sway=reduced.matches?0:Math.round(Math.sin(t+n+j)*2);rect(x+sway,132-n*7,4,6,'#7f9b68');if(n%2===0)rect(x+sway+(j?4:-5),132-n*7,5,3,'#7f9b68');}});
    for(let n=0;n<15;n++)rect(n*17,139+(n%3)*3,7,2,'#99ad7a');
    const fish=window.MIZUBE_FISH.baby;
    const x=state==='measuring'?74+Math.sin(t)*12:74;
    const y=55+Math.sin(t*1.4)*(state==='measuring'?5:2);
    fish.forEach((row,yy)=>[...row].forEach((p,xx)=>{if(p!=='0')rect(x+xx*5,y+yy*5,5,5,p==='2'?'#f7f5e6':p==='3'?'#c9d69a':'#334531');}));
    for(let n=0;n<3;n++){const drift=reduced.matches?0:(t*7+n*15)%45;ctx.strokeStyle='#7f9b68';ctx.lineWidth=2;ctx.strokeRect(166+n*10,100-drift,5,5);}
    if(state==='found'){
      const drop=['0001000','0011100','0011100','0111110','1111111','1101111','0111110','0011100'];
      drop.forEach((r,y)=>[...r].forEach((p,x)=>{if(p==='1')rect(167+x*3,45+y*3,3,3,'#075466');}));
      [[167,31],[196,61]].forEach(([x,y])=>{rect(x,y-3,2,8,'#334531');rect(x-3,y,8,2,'#334531');});
    }
  }
  function loop(t){frame=null;draw(t);if(visible&&!document.hidden&&!reduced.matches)frame=requestAnimationFrame(loop);}
  function refreshAnimation(){if(frame!==null)cancelAnimationFrame(frame);frame=null;draw(performance.now());if(visible&&!document.hidden&&!reduced.matches)frame=requestAnimationFrame(loop);}
  const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;refreshAnimation();},{threshold:0.05});observer.observe(canvas);
  reduced.addEventListener('change',refreshAnimation);
  document.addEventListener('visibilitychange',refreshAnimation);
  function setState(next,interrupted=false){
    const restoreFocus = next === 'found' && document.activeElement === cancel;
    // 計測のあいだは action が使えなくなる。選んでいた所が消えないように、cancel へ移す
    const moveFocus = next === 'measuring' && document.activeElement === action;
    state=next;
    const messages={home:'きょうは、どこへいく？',ready:interrupted?'まだ途中。また、ふれてみよう。':'水辺に着いたよ。',measuring:'水となじむのを、待っています。',found:'きょうの水を、覚えたよ。'};
    const titles={home:'ちびうお',ready:'水にふれてみよう',measuring:'水をおぼえています',found:'水のかけら、ひとつ。'};
    const buttons={home:'デモをはじめる',ready:'水にふれる（デモ）',measuring:'ゆっくり、ゆっくり。',found:'もう一度あそぶ'};
    const helps={home:'ボタンを押すと、相棒とのおでかけがはじまります。',ready:interrupted?'今回はかけらを取得していません。もう一度遊べます。':'次のボタンで、架空の水温を覚える体験がはじまります。',measuring:'このデモでは約5秒待つと、かけらを受け取れます。',found:'デモのおもいでが、ひとつ増えました。実際の記録は保存されません。'};
    message.textContent=messages[next];title.textContent=titles[next];action.textContent=buttons[next];guidance.textContent=helps[next];
    action.disabled=next==='measuring';cancel.hidden=next!=='measuring';progress.hidden=next!=='measuring';value.hidden=next!=='found';count.textContent=next==='found'?'デモのおもいで 1':'おもいで 0';
    canvas.setAttribute('aria-label',next==='found'?'水のかけらを見つけた、魚の相棒ちびうお':next==='measuring'?'水のなかを泳ぐ、魚の相棒ちびうお':'水草のそばで待つ、魚の相棒ちびうお');draw(performance.now());
    if(restoreFocus) action.focus(); else if(moveFocus) cancel.focus();
  }
  function stop(){if(interval!==null)clearInterval(interval);interval=null;progress.value=0;}
  action.addEventListener('click',()=>{
    if(state==='home'){setState('ready');return;}
    if(state==='found'){stop();setState('home');return;}
    if(state!=='ready')return;
    stop();started=performance.now();setState('measuring');
    interval=setInterval(()=>{const elapsed=performance.now()-started;progress.value=Math.min(100,elapsed/duration*100);if(elapsed>=duration){stop();setState('found');}},100);
  });
  cancel.addEventListener('click',()=>{stop();setState('ready',true);action.focus();});
  const dialog=document.getElementById('screen-dialog');
  const dialogImage=document.getElementById('dialog-image');
  let previousFocus=null;
  document.querySelectorAll('[data-screen]').forEach(button=>button.addEventListener('click',()=>{
    previousFocus=button;dialogImage.src=button.dataset.screen;dialogImage.alt=button.querySelector('img').alt;document.getElementById('dialog-title').textContent=button.dataset.title;
    document.getElementById('dialog-caption').textContent=button.dataset.caption||'試作アプリの画面の見本です（シミュレーター）。数値は架空のものです。';dialog.showModal();
  }));
  document.getElementById('dialog-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const b=dialog.getBoundingClientRect();if(event.clientX<b.left||event.clientX>b.right||event.clientY<b.top||event.clientY>b.bottom)dialog.close();});
  dialog.addEventListener('close',()=>previousFocus?.focus());
  setState('home');refreshAnimation();
})();
