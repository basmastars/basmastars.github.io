/* رسايل الإدارة جوه الـ CRM (المدير 31/12/2026). بيتحط سطر واحد في آخر صفحة الـ CRM: <script src="../crm-msgs.js" defer></script>
   بيستخدم دخول الموظف اللي الـ CRM بيستخدمه للحضور والتحركات (hrRpc, hrTok, AS). مابيلمسش أي حاجة تانية في الصفحة */
(()=>{
  const ok=()=>{try{return typeof hrRpc==='function'&&!!hrTok()&&!(typeof AS!=='undefined'&&AS)}catch{return false}};
  let at=0,busy=0,L=[],who='',off=0;
  const el=(t,css,x)=>{const e=document.createElement(t);if(css)e.style.cssText=css;if(x!=null)e.textContent=x;return e};
  function draw(){
    document.getElementById('hrMsgs')?.remove();if(!L.length)return;
    const m=L[0],bg=el('div','position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:16px;direction:rtl');
    bg.id='hrMsgs';bg.setAttribute('role','dialog');bg.setAttribute('aria-modal','true');bg.setAttribute('aria-labelledby','hrMsgT');
    const c=el('div','background:#fff;color:#151515;border-radius:14px;width:100%;max-width:460px;max-height:86vh;display:flex;flex-direction:column;overflow:hidden;font-size:17px;line-height:1.7');
    const h=el('div','padding:14px 16px;border-bottom:1px solid #ddd;font-weight:800;font-size:19px','📣 '+(m.title||'رسالة من الإدارة'));h.id='hrMsgT';
    const b=el('div','padding:14px 16px;overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere',m.body);
    const f=el('div','padding:12px 16px;border-top:1px solid #ddd');
    if(L.length>1)f.append(el('div','font-size:14px;color:#555;margin-bottom:8px','فيه '+(L.length===2?'رسالة تانية':(L.length-1)+' رسايل تانية')+' بعدها'));
    const k=el('button','width:100%;min-height:48px;border:0;border-radius:10px;background:#151515;color:#fff;font:inherit;font-weight:800;cursor:pointer','✓ تمام، شفتها');k.type='button';
    k.onclick=async()=>{k.disabled=true;try{await hrRpc('msg_read',{p_id:m.id});L=L.filter(x=>x.id!==m.id);draw()}catch{k.disabled=false;k.textContent='مفيش نت. جرّب تاني'}};
    f.append(k);c.append(h,b,f);bg.append(c);document.body.append(bg);k.focus({preventScroll:true});
  }
  async function tick(force){
    if(!ok()){if(L.length){L=[];draw()}who='';return}
    const t=hrTok();if(t!==who){who=t;L=[];draw();force=1}
    if(off||busy||document.hidden||!force&&Date.now()-at<115e3)return;busy=1;at=Date.now();
    try{const r=await hrRpc('crm_msgs');if(t===hrTok()){const n=Array.isArray(r)?r:[],same=JSON.stringify(n.map(x=>x.id))===JSON.stringify(L.map(x=>x.id));L=n;if(!same)draw()}}
    catch(e){if(e?.off)at=Date.now()+6e5}
    finally{busy=0}
  }
  addEventListener('visibilitychange',()=>document.hidden||tick(Date.now()-at>2e4));
  setInterval(tick,5e3);tick(1);
})();
