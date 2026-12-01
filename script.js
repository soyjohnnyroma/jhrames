const menuButton=document.getElementById('menuButton');
const mobileNav=document.getElementById('mobileNav');
if(menuButton&&mobileNav){
  menuButton.addEventListener('click',()=>{
    const isOpen=menuButton.getAttribute('aria-expanded')==='true';
    menuButton.setAttribute('aria-expanded',String(!isOpen));
    mobileNav.hidden=isOpen;
  });
  mobileNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
    mobileNav.hidden=true;menuButton.setAttribute('aria-expanded','false');
  }));
}
let deferredPrompt;
const installButton=document.getElementById('installButton');
window.addEventListener('beforeinstallprompt',event=>{
  event.preventDefault();deferredPrompt=event;
  if(installButton)installButton.hidden=false;
});
if(installButton){
  installButton.addEventListener('click',async()=>{
    if(!deferredPrompt)return;
    deferredPrompt.prompt();await deferredPrompt.userChoice;
    deferredPrompt=null;installButton.hidden=true;
  });
}
if('serviceWorker' in navigator && location.protocol.startsWith('http')){
  window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
}
