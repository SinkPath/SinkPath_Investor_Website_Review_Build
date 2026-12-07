(()=>{
 const root=document.documentElement;
 const themeInputs=[document.getElementById('theme-toggle'),document.getElementById('theme-toggle-mobile')].filter(Boolean);
 const nerdInputs=[document.getElementById('nerd-toggle'),document.getElementById('nerd-toggle-mobile')].filter(Boolean);
 const readSetting=(key)=>{try{return localStorage.getItem(key)}catch(e){return null}};
 const writeSetting=(key,value)=>{try{localStorage.setItem(key,value)}catch(e){}};
 const storedTheme=readSetting('sinkpath-theme');
 const prefersDark=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;
 const initialTheme=storedTheme||(prefersDark?'dark':'light');
 root.dataset.theme=initialTheme;
 themeInputs.forEach(input=>{input.checked=initialTheme==='dark';input.addEventListener('change',()=>{const theme=input.checked?'dark':'light';root.dataset.theme=theme;writeSetting('sinkpath-theme',theme);themeInputs.forEach(other=>other.checked=input.checked);});});
 const nerdOn=readSetting('sinkpath-nerd')==='on';
 document.querySelectorAll('[data-nerd]').forEach(el=>el.classList.toggle('is-visible',nerdOn));nerdInputs.forEach(input=>{input.checked=nerdOn;input.addEventListener('change',()=>{const on=input.checked;writeSetting('sinkpath-nerd',on?'on':'off');nerdInputs.forEach(other=>other.checked=on);document.querySelectorAll('[data-nerd]').forEach(el=>el.classList.toggle('is-visible',on));});});
 const menu=document.querySelector('.mobile-menu'),mobile=document.querySelector('.mobile-nav');
 if(menu&&mobile){menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));menu.setAttribute('aria-label',open?'Open navigation':'Close navigation');mobile.hidden=open;});}
 const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
})();(()=>{
 const opens=document.querySelectorAll('.member-open');
 if(!opens.length)return;
 let lastTrigger=null;
 opens.forEach(btn=>btn.addEventListener('click',()=>{
  const dlg=document.getElementById('profile-'+btn.dataset.profile);
  if(!dlg||typeof dlg.showModal!=='function')return;
  lastTrigger=btn;dlg.showModal();document.body.classList.add('dialog-open');
 }));
 document.querySelectorAll('.member-dialog').forEach(dlg=>{
  dlg.querySelector('.dialog-close').addEventListener('click',()=>dlg.close());
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close();});
  dlg.addEventListener('close',()=>{document.body.classList.remove('dialog-open');if(lastTrigger)lastTrigger.focus();});
 });
})();
