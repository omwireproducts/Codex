// Analytics placeholders
window.dataLayer = window.dataLayer || [];
function trackEvent(name, meta={}){ window.dataLayer.push({event:name, ...meta}); }

// RFQ form validation + honeypot
function initRFQ(){
  const form=document.querySelector('#rfqForm'); if(!form) return;
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const hp=form.querySelector('input[name="website"]');
    if(hp && hp.value.trim()!=='') return;
    const required=['name','company','designation','phone','email','state','category','message'];
    for(const id of required){
      const el=form.querySelector(`[name="${id}"]`);
      if(!el || !el.value.trim()){alert('Please fill all required fields.');el.focus();return;}
    }
    const email=form.querySelector('[name="email"]').value;
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){alert('Enter valid email');return;}
    trackEvent('rfq_submit');
    alert('Thank you. Your RFQ has been recorded.');
    form.reset();
  });
}

function wireCommonEvents(){
  document.querySelectorAll('[data-event]').forEach(el=>el.addEventListener('click',()=>trackEvent(el.dataset.event)));
}

function initAIChat(){
  const wrap=document.querySelector('#aiChat'); if(!wrap) return;
  let count=0;
  const out=wrap.querySelector('.chat-output'); const inp=wrap.querySelector('input');
  wrap.querySelector('button').addEventListener('click', async ()=>{
    const userMessage=inp.value.trim(); if(!userMessage) return;
    if(count>=3){out.textContent='Session limit reached. Contact hitesh@auroguard.in.';return;}
    count++;
    try{
      const res=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'Content-Type':'application/json','x-api-key':'[ANTHROPIC_API_KEY]','anthropic-version':'2023-06-01'},body:JSON.stringify({model:'claude-sonnet-4-20250514',max_tokens:500,system:'You are Auroguard product assistant. Help B2B buyers select road safety products. For quotes direct users to +91 90510 39176 or hitesh@auroguard.in.',messages:[{role:'user',content:userMessage}]})});
      const data=await res.json();
      out.textContent=(data.content&&data.content[0]&&data.content[0].text)||'Please contact hitesh@auroguard.in';
    }catch(e){out.textContent='Unable to respond now. Contact hitesh@auroguard.in';}
  });
}

document.addEventListener('DOMContentLoaded',()=>{initRFQ();wireCommonEvents();initAIChat();});
