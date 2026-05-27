(() => {
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => [...r.querySelectorAll(s)];
  const clone = (x) => JSON.parse(JSON.stringify(x));
  const esc = (s='') => String(s).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  const uid = () => Math.random().toString(36).slice(2,9) + Date.now().toString(36).slice(-4);
  const save = (k,v) => localStorage.setItem('mc1.'+k, JSON.stringify(v));
  const load = (k,f) => { try { const v=localStorage.getItem('mc1.'+k); return v?JSON.parse(v):clone(f); } catch { return clone(f); } };
  const openExternal = (url) => window.open(url, '_blank', 'noopener,noreferrer') || (location.href=url);
  const appRoot = $('#app');
  const desktop = $('#desktop');
  const windowsEl = $('#windows');
  const dockEl = $('#dock');
  const desktopIconsEl = $('#desktopIcons');
  const notificationsEl = $('#notifications');

  const gradients = ['linear-gradient(145deg,#75c8ff,#0a84ff)','linear-gradient(145deg,#fff0a6,#ff9f0a)','linear-gradient(145deg,#d5f5e7,#34c759)','linear-gradient(145deg,#ffd6e7,#ff2d55)','linear-gradient(145deg,#e9ddff,#7b61ff)','linear-gradient(145deg,#e8ecf3,#8e8e93)','linear-gradient(145deg,#d9fff7,#30d5c8)','linear-gradient(145deg,#ffd6a5,#fb5607)','linear-gradient(145deg,#caffbf,#2ec4b6)','linear-gradient(145deg,#ffadad,#d90429)'];
  const grad = (i) => gradients[i % gradients.length];

  const SYSTEM_APPS = [
    {id:'finder',name:'Finder',icon:'🗂️',cat:'Sistema',color:'linear-gradient(145deg,#e6f2ff,#61a8ff)',shortcut:'⌘1'},
    {id:'launchpad',name:'Launchpad',icon:'🚀',cat:'Sistema',color:'linear-gradient(145deg,#edf2ff,#a9b7ff)',special:'launchpad'},
    {id:'browser',name:'Safari',icon:'🧭',cat:'Sistema',color:'conic-gradient(#59d0ff,#0a84ff,#7b61ff,#59d0ff)',shortcut:'⌘2'},
    {id:'appstore',name:'App Store',icon:'🛍️',cat:'Sistema',color:'linear-gradient(145deg,#85d2ff,#0a84ff)',shortcut:'⌘A'},
    {id:'notes',name:'Notes',icon:'📝',cat:'Sistema',color:'linear-gradient(145deg,#fff9c9,#ffd85f)',shortcut:'⌘3'},
    {id:'calendar',name:'Calendar',icon:'📅',cat:'Sistema',color:'linear-gradient(145deg,#ffffff,#ff756c)'},
    {id:'photos',name:'Photos',icon:'🌈',cat:'Sistema',color:'conic-gradient(from 20deg,#ff4d6d,#ffd166,#06d6a0,#4cc9f0,#9b5de5,#ff4d6d)'},
    {id:'terminal',name:'Terminal',icon:'⌨️',cat:'Sistema',color:'linear-gradient(145deg,#2d3748,#0b1020)',shortcut:'⌘4'},
    {id:'calculator',name:'Calculator',icon:'🧮',cat:'Sistema',color:'linear-gradient(145deg,#f2f4f8,#a3adbd)'},
    {id:'settings',name:'Settings',icon:'⚙️',cat:'Sistema',color:'linear-gradient(145deg,#f8fafc,#a6b0c4)',shortcut:'⌘,'},
    {id:'quicklook',name:'Quick Look',icon:'👁️',cat:'Sistema',color:'linear-gradient(145deg,#dff3ff,#64748b)'},
    {id:'about',name:'About This Mac',icon:'ⓘ',cat:'Sistema',color:'linear-gradient(145deg,#ffffff,#8fb8ff)'},
    {id:'trash',name:'Trash',icon:'🗑️',cat:'Sistema',color:'linear-gradient(145deg,#ffffff,#b9c1d0)'}
  ];

  const WEB_APPS_RAW = [
    ['youtube','YouTube','Video','▶️','https://www.youtube.com/','https://apps.apple.com/app/youtube-watch-listen-stream/id544007664'],
    ['chatgpt','ChatGPT','AI','🤖','https://chatgpt.com/','https://apps.apple.com/app/chatgpt/id6448311069'],
    ['gmail','Gmail','Mail','✉️','https://mail.google.com/','https://apps.apple.com/app/gmail-email-by-google/id422689480'],
    ['icloud','iCloud','Cloud','☁️','https://www.icloud.com/','https://www.icloud.com/'],
    ['drive','Google Drive','Cloud','💾','https://drive.google.com/','https://apps.apple.com/app/google-drive/id507874739'],
    ['dropbox','Dropbox','Cloud','📦','https://www.dropbox.com/','https://apps.apple.com/app/dropbox-cloud-files-storage/id327630330'],
    ['mega','MEGA','Cloud','M','https://mega.nz/','https://apps.apple.com/app/mega/id706857885'],
    ['google','Google','Search','G','https://www.google.com/','https://apps.apple.com/app/google/id284815942'],
    ['perplexity','Perplexity','AI','🔎','https://www.perplexity.ai/','https://apps.apple.com/app/perplexity-ask-anything/id1668000334'],
    ['claude','Claude','AI','✹','https://claude.ai/','https://apps.apple.com/app/claude-by-anthropic/id6473753684'],
    ['gdocs','Google Docs','Produttività','📄','https://docs.google.com/','https://apps.apple.com/app/google-docs-sync-edit-share/id842842640'],
    ['gsheets','Google Sheets','Produttività','📊','https://sheets.google.com/','https://apps.apple.com/app/google-sheets/id842849113'],
    ['gslides','Google Slides','Produttività','📽️','https://slides.google.com/','https://apps.apple.com/app/google-slides/id879478102'],
    ['office','Microsoft 365','Produttività','📦','https://www.office.com/','https://apps.apple.com/app/microsoft-365-office/id541164041'],
    ['word','Word','Produttività','W','https://www.office.com/launch/word','https://apps.apple.com/app/microsoft-word/id586447913'],
    ['excel','Excel','Produttività','X','https://www.office.com/launch/excel','https://apps.apple.com/app/microsoft-excel/id586683407'],
    ['powerpoint','PowerPoint','Produttività','P','https://www.office.com/launch/powerpoint','https://apps.apple.com/app/microsoft-powerpoint/id586449534'],
    ['canva','Canva','Design','🎨','https://www.canva.com/','https://apps.apple.com/app/canva-design-photo-video/id897446215'],
    ['figma','Figma','Design','✦','https://www.figma.com/','https://apps.apple.com/app/figma/id1152747299'],
    ['notion','Notion','Produttività','N','https://www.notion.so/','https://apps.apple.com/app/notion-notes-docs-tasks/id1232780281'],
    ['github','GitHub','Sviluppo','⌘','https://github.com/','https://apps.apple.com/app/github/id1477376905'],
    ['codespaces','Codespaces','Sviluppo','{ }','https://github.com/codespaces','https://github.com/codespaces'],
    ['vscode','VS Code Web','Sviluppo','⌥','https://vscode.dev/','https://vscode.dev/'],
    ['replit','Replit','Sviluppo','R','https://replit.com/','https://apps.apple.com/app/replit-code-anything/id1614022293'],
    ['whatsapp','WhatsApp','Social','☎️','https://web.whatsapp.com/','https://apps.apple.com/app/whatsapp-messenger/id310633997'],
    ['telegram','Telegram','Social','✈️','https://web.telegram.org/','https://apps.apple.com/app/telegram-messenger/id686449807'],
    ['instagram','Instagram','Social','◎','https://www.instagram.com/','https://apps.apple.com/app/instagram/id389801252'],
    ['tiktok','TikTok','Social','♪','https://www.tiktok.com/','https://apps.apple.com/app/tiktok/id835599320'],
    ['x','X','Social','𝕏','https://x.com/','https://apps.apple.com/app/x/id333903271'],
    ['reddit','Reddit','Social','R','https://www.reddit.com/','https://apps.apple.com/app/reddit/id1064216828'],
    ['spotify','Spotify','Musica','♫','https://open.spotify.com/','https://apps.apple.com/app/spotify-music-and-podcasts/id324684580'],
    ['applemusic','Apple Music','Musica','🎵','https://music.apple.com/','https://apps.apple.com/app/apple-music/id1108187390'],
    ['netflix','Netflix','Video','N','https://www.netflix.com/','https://apps.apple.com/app/netflix/id363590051'],
    ['primevideo','Prime Video','Video','▶','https://www.primevideo.com/','https://apps.apple.com/app/amazon-prime-video/id545519333'],
    ['disney','Disney+','Video','✧','https://www.disneyplus.com/','https://apps.apple.com/app/disney/id1446075923'],
    ['maps','Maps','Viaggi','🗺️','https://maps.apple.com/','https://apps.apple.com/app/apple-maps/id915056765'],
    ['googlemaps','Google Maps','Viaggi','📍','https://maps.google.com/','https://apps.apple.com/app/google-maps/id585027354'],
    ['amazon','Amazon','Shopping','🛒','https://www.amazon.it/','https://apps.apple.com/app/amazon-shopping/id297606951'],
    ['paypal','PayPal','Finanza','P','https://www.paypal.com/','https://apps.apple.com/app/paypal/id283646709'],
    ['zoom','Zoom','Comunicazione','🎥','https://zoom.us/','https://apps.apple.com/app/zoom-workplace/id546505307'],
    ['meet','Google Meet','Comunicazione','🎦','https://meet.google.com/','https://apps.apple.com/app/google-meet/id1013231476'],
    ['teams','Microsoft Teams','Comunicazione','T','https://teams.microsoft.com/','https://apps.apple.com/app/microsoft-teams/id1113153706'],
    ['discord','Discord','Social','☽','https://discord.com/app','https://apps.apple.com/app/discord-chat-talk-hangout/id985746746'],
    ['pinterest','Pinterest','Social','P','https://www.pinterest.com/','https://apps.apple.com/app/pinterest/id429047995'],
    ['twitch','Twitch','Video','◐','https://www.twitch.tv/','https://apps.apple.com/app/twitch-live-streaming/id460177396'],
    ['capcut','CapCut','Video','✂️','https://www.capcut.com/','https://apps.apple.com/app/capcut-video-editor/id1500855883'],
    ['adobeexpress','Adobe Express','Design','Ae','https://new.express.adobe.com/','https://apps.apple.com/app/adobe-express-ai-photo-video/id1051937863'],
    ['proton','Proton Mail','Mail','🔐','https://mail.proton.me/','https://apps.apple.com/app/proton-mail-encrypted-email/id979659905'],
    ['outlook','Outlook','Mail','O','https://outlook.live.com/','https://apps.apple.com/app/microsoft-outlook/id951937596']
  ];
  const WEB_APPS = WEB_APPS_RAW.map((a,i)=>({id:'web-'+a[0],name:a[1],cat:a[2],icon:a[3],url:a[4],storeUrl:a[5],color:grad(i)}));

  const DEFAULT_FS = {id:'root',name:'McCloud',type:'folder',children:[
    {id:'desktop',name:'Desktop',type:'folder',children:[
      {id:'readme',name:'Read Me.txt',type:'text',content:'McCloud Ultra Definitive\n\nQuesta è la versione più completa possibile come PWA statica: desktop, finestre, dock, Finder locale, note, browser, App Store interno, app esterne, terminale e impostazioni.\n\nNon è macOS installato nell’iPad: è un ambiente desktop costruito dentro Safari/PWA, con funzioni vere dove iPadOS lo permette.'},
      {id:'appsdoc',name:'Apps.txt',type:'text',content:'Apri App Store per trovare YouTube, ChatGPT, Gmail, iCloud, Drive, Office, Canva, Notion, Figma, social, streaming e molto altro. Puoi aggiungere qualunque app manualmente inserendo nome, icona e link.'}
    ]},
    {id:'documents',name:'Documents',type:'folder',children:[{id:'doc1',name:'Document.txt',type:'text',content:'Documento locale. Modificalo e salvalo.'}]},
    {id:'downloads',name:'Downloads',type:'folder',children:[]},
    {id:'pictures',name:'Pictures',type:'folder',children:[]},
    {id:'applications',name:'Applications',type:'folder',children:[]},
    {id:'trashfolder',name:'Trash',type:'folder',children:[]}
  ]};

  const DEFAULT_NOTES = [
    {id:uid(),title:'Benvenuta in McCloud',body:'Apri Spotlight con ⌘K. Usa Launchpad per le app. Usa App Store per aggiungere app al Dock. Usa Finder per file locali.',updated:Date.now()},
    {id:uid(),title:'Scorciatoie',body:'⌘K Spotlight\n⌘1 Finder\n⌘2 Safari\n⌘3 Notes\n⌘4 Terminal\n⌘A App Store\n⌘, Settings\n⌘W chiudi finestra\n⌘M minimizza\n⌘Tab cambia finestra',updated:Date.now()}
  ];

  const state = {
    fs: load('fs', DEFAULT_FS),
    notes: load('notes', DEFAULT_NOTES),
    customApps: load('customApps', []),
    dock: load('dock', ['finder','browser','notes','appstore','launchpad','web-youtube','web-chatgpt','web-gmail','terminal','settings','trash']),
    settings: load('settings', {theme:'dark',wallpaper:'aurora',name:'McCloud',avatar:'M',focus:false,dockVisible:true,scale:100,brightness:100}),
    windows: [], active:null, z:50, finderPath:['root','desktop'], selectedFile:null, termLines:[], calc:'0'
  };

  const allApps = () => [...SYSTEM_APPS, ...WEB_APPS, ...state.customApps];
  const findApp = (id) => allApps().find(a=>a.id===id);
  const roots = () => state.fs;
  const getNode = (id, node=state.fs) => { if(node.id===id) return node; if(node.children) for(const c of node.children){ const r=getNode(id,c); if(r) return r; } return null; };
  const getNodeByPath = (path) => path.reduce((n,id)=> n?.id===id ? n : n?.children?.find(c=>c.id===id), state.fs);
  const findParent = (id, node=state.fs, parent=null) => { if(node.id===id) return parent; if(node.children) for(const c of node.children){ const r=findParent(id,c,node); if(r) return r; } return null; };
  const persist = () => { save('fs', state.fs); save('notes', state.notes); save('customApps', state.customApps); save('dock', state.dock); save('settings', state.settings); };

  function applySettings(){
    appRoot.className = `${state.settings.theme==='light'?'theme-light':'theme-dark'} wallpaper-${state.settings.wallpaper} density-comfort`;
    document.documentElement.style.setProperty('--scale', (state.settings.scale||100)/100);
    $('.wallpaper-layer').style.filter = `brightness(${(state.settings.brightness||100)/100})`;
    $('#loginName').textContent = state.settings.name || 'McCloud';
    $('#avatar').textContent = (state.settings.avatar || 'M').slice(0,2);
    $('#focusStatus').textContent = state.settings.focus ? 'Focus On' : 'Focus';
    $('#dock').classList.toggle('hidden-dock', state.settings.dockVisible===false);
    persist();
  }

  function notify(title, body=''){
    if(state.settings.focus) return;
    const el = document.createElement('div'); el.className='notification glass-heavy';
    el.innerHTML = `<strong>${esc(title)}</strong>${body?`<span>${esc(body)}</span>`:''}`;
    notificationsEl.appendChild(el); setTimeout(()=>{el.style.opacity='0'; el.style.transform='translateY(-8px)'; setTimeout(()=>el.remove(),180)}, 3300);
  }

  function iconHTML(app, cls='') { return `<div class="${cls}" style="background:${app.color||grad(0)}">${esc(app.icon||'●')}</div>`; }

  function renderDock(){
    dockEl.innerHTML='';
    state.dock.forEach((id, idx)=>{
      if(id==='sep'){ const sep=document.createElement('div'); sep.className='dock-sep'; dockEl.appendChild(sep); return; }
      const app = findApp(id); if(!app) return;
      const item=document.createElement('button'); item.className='dock-item'; item.dataset.app=id; item.draggable=true;
      if(state.windows.some(w=>w.appId===id && !w.minimized)) item.classList.add('running');
      item.innerHTML = `${iconHTML(app,'dock-icon')}<span class="dock-tooltip">${esc(app.name)}</span>`;
      item.onclick=()=>openApp(id);
      item.ondragstart=e=>e.dataTransfer.setData('text/dock-index', idx);
      item.ondragover=e=>e.preventDefault();
      item.ondrop=e=>{e.preventDefault(); const from=+e.dataTransfer.getData('text/dock-index'); if(Number.isFinite(from)){ const [m]=state.dock.splice(from,1); state.dock.splice(idx,0,m); persist(); renderDock(); }};
      item.oncontextmenu=e=>{e.preventDefault(); showContext(e.clientX,e.clientY,[['Apri',()=>openApp(id)],['Rimuovi dal Dock',()=>{state.dock=state.dock.filter(x=>x!==id);persist();renderDock();}],['Info',()=>openAboutApp(app)]]);};
      dockEl.appendChild(item);
    });
  }

  function renderDesktopIcons(){
    const apps = ['finder','appstore','browser','web-youtube','web-chatgpt','settings','trash'].map(findApp).filter(Boolean);
    const folderApps = [
      {id:'desk-docs',name:'Documents',icon:'📁',color:'linear-gradient(145deg,#89c9ff,#2477ff)',open:()=>{state.finderPath=['root','documents']; openApp('finder');}},
      {id:'desk-apps',name:'Applications',icon:'🧩',color:'linear-gradient(145deg,#f8fafc,#7dd3fc)',open:()=>showLaunchpad()}
    ];
    desktopIconsEl.innerHTML='';
    [...folderApps,...apps].forEach(x=>{
      const el=document.createElement('button'); el.className='desktop-icon';
      el.innerHTML=`<div class="desk-icon-img" style="background:${x.color}">${esc(x.icon)}</div><span>${esc(x.name)}</span>`;
      el.ondblclick=()=>x.open?x.open():openApp(x.id);
      el.onclick=()=>{$$('.desktop-icon').forEach(i=>i.classList.remove('selected')); el.classList.add('selected');};
      el.oncontextmenu=e=>{e.preventDefault(); showContext(e.clientX,e.clientY,[['Apri',()=>x.open?x.open():openApp(x.id)],['Quick Look',()=>quickLookText(x.name, `${x.name}\nTipo: elemento desktop`)],['Cambia wallpaper',()=>openApp('settings')]]);};
      desktopIconsEl.appendChild(el);
    });
  }

  function openApp(id, opts={}){
    if(id==='launchpad') return showLaunchpad();
    if(id==='quicklook') return quickLookText('Quick Look','Seleziona un file in Finder e premi Spazio.');
    const app = findApp(id); if(!app) return;
    if(app.url && opts.external){ openExternal(app.url); return; }
    if(app.url && !['browser'].includes(id)) return openWebApp(app);
    const openExisting = state.windows.find(w=>w.appId===id && !opts.newWindow);
    if(openExisting){ focusWindow(openExisting.id); openExisting.minimized=false; openExisting.el.classList.remove('minimized'); return; }
    const body = renderAppBody(id, app, opts);
    createWindow({appId:id,title:app.name,body,width:opts.width||app.defaultW||820,height:opts.height||app.defaultH||560});
    $('#activeAppName').textContent = app.name;
  }

  function openWebApp(app){
    createWindow({appId:app.id,title:app.name,width:860,height:600,body:`
      <div class="browser">
        <div class="browser-bar">
          <button data-action="back">‹</button><button data-action="reload">↻</button>
          <input value="${esc(app.url)}" />
          <button data-action="external">Apri app</button>
        </div>
        <div class="browser-view">
          <iframe src="${esc(app.url)}" referrerpolicy="no-referrer" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-top-navigation-by-user-activation"></iframe>
        </div>
      </div>`});
    setTimeout(()=>{
      const w=state.windows.at(-1); if(!w) return; const body=w.el.querySelector('.window-body');
      body.querySelector('[data-action="external"]').onclick=()=>openExternal(app.url);
      body.querySelector('[data-action="reload"]').onclick=()=>{ const f=body.querySelector('iframe'); f.src=f.src; };
      body.querySelector('input').addEventListener('keydown', e=>{ if(e.key==='Enter'){ let u=e.target.value.trim(); if(!/^https?:\/\//.test(u)) u='https://'+u; body.querySelector('iframe').src=u; }});
    },0);
  }

  function createWindow({appId,title,body,width=820,height=560,x,y}){
    const tmpl=$('#windowTemplate').content.firstElementChild.cloneNode(true);
    const id=uid(); const isSmall=innerWidth<800;
    x = x ?? Math.max(10, Math.min(120 + state.windows.length*28, innerWidth - width - 20));
    y = y ?? Math.max(42, Math.min(60 + state.windows.length*24, innerHeight - height - 120));
    Object.assign(tmpl.style,{left:x+'px',top:y+'px',width:(isSmall?innerWidth-20:width)+'px',height:(isSmall?innerHeight-142:height)+'px',zIndex:++state.z});
    tmpl.dataset.windowId=id; tmpl.querySelector('.window-title').textContent=title; tmpl.querySelector('.window-body').innerHTML=body;
    windowsEl.appendChild(tmpl);
    const w={id,appId,title,el:tmpl,minimized:false,maximized:false}; state.windows.push(w); bindWindow(w); focusWindow(id); renderDock(); return w;
  }

  function bindWindow(w){
    const el=w.el, bar=el.querySelector('.titlebar');
    el.addEventListener('pointerdown',()=>focusWindow(w.id));
    el.querySelector('.close').onclick=(e)=>{e.stopPropagation(); closeWindow(w.id);};
    el.querySelector('.minimize').onclick=(e)=>{e.stopPropagation(); minimizeWindow(w.id);};
    el.querySelector('.zoom').onclick=(e)=>{e.stopPropagation(); toggleMax(w.id);};
    let sx,sy,ox,oy,drag=false;
    bar.addEventListener('pointerdown',e=>{ if(e.target.closest('button')) return; drag=true; sx=e.clientX; sy=e.clientY; ox=parseFloat(el.style.left); oy=parseFloat(el.style.top); bar.setPointerCapture(e.pointerId); });
    bar.addEventListener('pointermove',e=>{ if(!drag||w.maximized) return; el.style.left=Math.max(0, ox+e.clientX-sx)+'px'; el.style.top=Math.max(32, oy+e.clientY-sy)+'px'; });
    bar.addEventListener('pointerup',()=>drag=false);
    const rh=el.querySelector('.resize-handle'); let rs=false,sw,sh;
    rh.addEventListener('pointerdown',e=>{rs=true;sx=e.clientX;sy=e.clientY;sw=el.offsetWidth;sh=el.offsetHeight;rh.setPointerCapture(e.pointerId);e.stopPropagation();});
    rh.addEventListener('pointermove',e=>{ if(!rs||w.maximized) return; el.style.width=Math.max(330, sw+e.clientX-sx)+'px'; el.style.height=Math.max(230, sh+e.clientY-sy)+'px'; });
    rh.addEventListener('pointerup',()=>rs=false);
  }
  function focusWindow(id){ state.active=id; state.windows.forEach(w=>w.el.classList.toggle('active', w.id===id)); const w=state.windows.find(w=>w.id===id); if(w){w.el.style.zIndex=++state.z; const app=findApp(w.appId); $('#activeAppName').textContent=app?.name||w.title;} renderDock(); }
  function closeWindow(id){ const i=state.windows.findIndex(w=>w.id===id); if(i>-1){state.windows[i].el.remove(); state.windows.splice(i,1); state.active=state.windows.at(-1)?.id||null; if(state.active) focusWindow(state.active); else $('#activeAppName').textContent='Finder'; renderDock();} }
  function minimizeWindow(id){ const w=state.windows.find(w=>w.id===id); if(w){w.minimized=true;w.el.classList.add('minimized');renderDock();} }
  function toggleMax(id){ const w=state.windows.find(w=>w.id===id); if(w){w.maximized=!w.maximized;w.el.classList.toggle('maximized',w.maximized);} }

  function renderAppBody(id, app, opts){
    if(id==='finder') return finderHTML();
    if(id==='browser') return browserHTML(opts.url||'');
    if(id==='notes') return notesHTML();
    if(id==='appstore') return appStoreHTML();
    if(id==='terminal') return terminalHTML();
    if(id==='settings') return settingsHTML();
    if(id==='calendar') return calendarHTML();
    if(id==='photos') return photosHTML();
    if(id==='calculator') return calcHTML();
    if(id==='about') return aboutHTML();
    if(id==='trash') { state.finderPath=['root','trashfolder']; return finderHTML(); }
    return `<div class="empty-state"><div><h2>${esc(app.name)}</h2><p>App interna McCloud.</p></div></div>`;
  }

  function finderHTML(){
    const node=getNodeByPath(state.finderPath)||state.fs;
    const pathNames=state.finderPath.map(id=>getNode(id)?.name).filter(Boolean).join(' › ');
    return `<div class="split-app finder">
      <aside class="sidebar">
        <div class="sidebar-title">Preferiti</div>
        ${[['desktop','Desktop','🖥️'],['documents','Documents','📄'],['downloads','Downloads','⬇️'],['pictures','Pictures','🌄'],['applications','Applications','🧩'],['trashfolder','Trash','🗑️']].map(([id,n,ic])=>`<button class="side-item ${state.finderPath.includes(id)?'active':''}" data-go="${id}"><span>${ic}</span>${n}</button>`).join('')}
        <div class="sidebar-title">Azioni</div>
        <button class="side-item" data-finder="backup">💾 Backup</button><button class="side-item" data-finder="restore">↩️ Restore</button><button class="side-item" data-finder="new-text">📝 Nuovo file</button><button class="side-item" data-finder="new-folder">📁 Nuova cartella</button>
      </aside>
      <section class="main-pane">
        <div class="toolbar"><button data-finder="back">‹</button><button data-finder="new-folder">Nuova cartella</button><button data-finder="new-text">Nuovo file</button><button data-finder="import">Importa</button><input data-finder-search placeholder="Cerca in questa cartella"></div>
        <div class="content-area"><div class="pathbar">${esc(pathNames)}</div><div class="file-grid" id="finderGrid">${(node.children||[]).map(fileCard).join('')}</div></div>
        <div class="finder-status">${(node.children||[]).length} elementi · locale nel browser</div>
      </section>
    </div>`;
  }
  function fileCard(n){ const ic=n.type==='folder'?'📁':n.type==='image'?'🖼️':'📄'; return `<button class="file-card" data-file="${esc(n.id)}"><div class="big">${ic}</div><div class="name">${esc(n.name)}</div></button>`; }
  function bindFinder(win){
    const body=win.el.querySelector('.window-body');
    body.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{state.finderPath=['root',b.dataset.go]; refreshWindow(win,'finder');});
    body.querySelectorAll('[data-file]').forEach(b=>{ b.onclick=()=>{body.querySelectorAll('.file-card').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');state.selectedFile=b.dataset.file;}; b.ondblclick=()=>openNode(b.dataset.file); b.oncontextmenu=e=>{e.preventDefault(); const id=b.dataset.file; showContext(e.clientX,e.clientY,[['Apri',()=>openNode(id)],['Quick Look',()=>quickLookNode(id)],['Rinomina',()=>renameNode(id, win)],['Sposta nel cestino',()=>trashNode(id, win)]]);}; });
    body.querySelectorAll('[data-finder]').forEach(b=>b.onclick=()=>finderAction(b.dataset.finder, win));
    const search=body.querySelector('[data-finder-search]'); if(search) search.oninput=()=>{ const q=search.value.toLowerCase(); body.querySelectorAll('.file-card').forEach(c=>c.style.display=c.textContent.toLowerCase().includes(q)?'':'none'); };
  }
  function refreshWindow(win, appId=win.appId){ win.el.querySelector('.window-body').innerHTML=renderAppBody(appId, findApp(appId)); setTimeout(()=>bindAppWindow(win),0); persist(); }
  function openNode(id){ const n=getNode(id); if(!n) return; if(n.type==='folder'){ state.finderPath=[...pathToNode(id)]; const w=state.windows.find(w=>w.appId==='finder'); if(w) refreshWindow(w,'finder'); else openApp('finder'); } else openTextEditor(n); }
  function pathToNode(id, node=state.fs, path=[]){ if(node.id===id) return [...path,node.id]; if(node.children) for(const c of node.children){ const r=pathToNode(id,c,[...path,node.id]); if(r) return r; } return null; }
  function openTextEditor(node){ createWindow({appId:'textedit', title:node.name, width:720, height:540, body:`<div class="editor"><div class="toolbar"><button data-save-text="${esc(node.id)}">Salva</button><button data-ql="${esc(node.id)}">Quick Look</button></div><textarea>${esc(node.content||'')}</textarea></div>`}); }
  function bindTextEdit(win){ const body=win.el.querySelector('.window-body'); const saveBtn=body.querySelector('[data-save-text]'); if(saveBtn) saveBtn.onclick=()=>{ const n=getNode(saveBtn.dataset.saveText); if(n){n.content=body.querySelector('textarea').value; persist(); notify('File salvato', n.name);} }; const q=body.querySelector('[data-ql]'); if(q) q.onclick=()=>quickLookNode(q.dataset.ql); }
  function finderAction(action, win){
    const folder=getNodeByPath(state.finderPath) || state.fs;
    if(action==='back' && state.finderPath.length>1){state.finderPath.pop(); refreshWindow(win,'finder');}
    if(action==='new-folder'){ const name=prompt('Nome cartella','Nuova cartella'); if(name){folder.children=folder.children||[]; folder.children.push({id:uid(),name,type:'folder',children:[]}); refreshWindow(win,'finder');}}
    if(action==='new-text'){ const name=prompt('Nome file','Nuovo documento.txt'); if(name){folder.children=folder.children||[]; folder.children.push({id:uid(),name,type:'text',content:''}); refreshWindow(win,'finder');}}
    if(action==='import') importFile(folder, win);
    if(action==='backup') exportBackup();
    if(action==='restore') restoreBackup();
  }
  function renameNode(id, win){ const n=getNode(id); if(!n) return; const name=prompt('Nuovo nome', n.name); if(name){n.name=name; refreshWindow(win,'finder');}}
  function trashNode(id, win){ const p=findParent(id); const t=getNode('trashfolder'); if(!p||!t) return; const idx=p.children.findIndex(x=>x.id===id); if(idx>-1){t.children.push(p.children.splice(idx,1)[0]); refreshWindow(win,'finder'); notify('Spostato nel cestino');}}
  function importFile(folder, win){ const input=document.createElement('input'); input.type='file'; input.multiple=true; input.onchange=async()=>{ for(const f of input.files){ if(f.type.startsWith('image/')){ const data=await fileToDataURL(f); folder.children.push({id:uid(),name:f.name,type:'image',content:data}); } else { const text=await f.text().catch(()=>`File importato: ${f.name}`); folder.children.push({id:uid(),name:f.name,type:'text',content:text}); } } refreshWindow(win,'finder'); }; input.click(); }
  const fileToDataURL = f => new Promise(res=>{const r=new FileReader(); r.onload=()=>res(r.result); r.readAsDataURL(f);});
  function quickLookNode(id){ const n=getNode(id); if(!n) return; if(n.type==='image') quickLookHTML(n.name, `<img src="${n.content}" style="max-width:100%;max-height:100%;object-fit:contain">`); else quickLookText(n.name, n.content || `${n.name}\n${n.type}`); }
  function quickLookText(title, text){ quickLookHTML(title, `<div class="quicklook-body">${esc(text)}</div>`); }
  function quickLookHTML(title, html){ const q=$('#quickLook'); q.className='quicklook'; q.innerHTML=`<div class="quicklook-card glass-heavy"><div class="quicklook-head"><strong>${esc(title)}</strong><button>Chiudi</button></div>${html.includes('quicklook-body')?html:`<div class="quicklook-body">${html}</div>`}</div>`; q.querySelector('button').onclick=()=>q.classList.add('hidden'); q.onclick=e=>{if(e.target===q)q.classList.add('hidden');}; }

  function browserHTML(url=''){
    const src=url || 'about:blank';
    return `<div class="browser"><div class="browser-bar"><button data-browser="home">⌂</button><button data-browser="reload">↻</button><input value="${esc(url)}" placeholder="Cerca o inserisci indirizzo"><button data-browser="go">Vai</button><button data-browser="external">Apri fuori</button></div><div class="browser-view">${url?`<iframe src="${esc(src)}" referrerpolicy="no-referrer" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-top-navigation-by-user-activation"></iframe>`:`<div class="browser-placeholder"><div><h2>Safari</h2><p>Scrivi un indirizzo o apri una web app dal Launchpad.</p><div class="cards">${WEB_APPS.slice(0,8).map(a=>`<button class="card app-card" data-openweb="${a.id}">${iconHTML(a,'app-card-icon')}<span><strong>${esc(a.name)}</strong><span>${esc(a.cat)}</span></span></button>`).join('')}</div></div></div>`}</div></div>`;
  }
  function bindBrowser(win){ const body=win.el.querySelector('.window-body'), input=body.querySelector('.browser-bar input'); const go=()=>{ let v=input.value.trim(); if(!v) return; if(!/^https?:\/\//.test(v)){ if(v.includes('.')&&!v.includes(' ')) v='https://'+v; else v='https://www.google.com/search?q='+encodeURIComponent(v); } refreshBrowser(body, v); }; body.querySelector('[data-browser="go"]').onclick=go; input.addEventListener('keydown',e=>{if(e.key==='Enter')go();}); body.querySelector('[data-browser="external"]').onclick=()=>{let v=input.value.trim(); if(v) openExternal(/^https?:\/\//.test(v)?v:'https://'+v);}; body.querySelector('[data-browser="home"]').onclick=()=>refreshWindow(win,'browser'); body.querySelector('[data-browser="reload"]').onclick=()=>{const f=body.querySelector('iframe'); if(f) f.src=f.src;}; body.querySelectorAll('[data-openweb]').forEach(b=>b.onclick=()=>openApp(b.dataset.openweb)); }
  function refreshBrowser(body, url){ body.querySelector('.browser-view').innerHTML=`<iframe src="${esc(url)}" referrerpolicy="no-referrer" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-top-navigation-by-user-activation"></iframe>`; body.querySelector('.browser-bar input').value=url; }

  function notesHTML(){ const current=state.notes[0] || {id:'',title:'',body:''}; return `<div class="notes-app"><aside class="notes-list"><button class="secondary-btn" data-note-new>+ Nuova nota</button>${state.notes.map(n=>`<button class="note-row ${n.id===current.id?'active':''}" data-note="${n.id}"><strong>${esc(n.title||'Senza titolo')}</strong><span>${new Date(n.updated).toLocaleString('it-IT')}</span></button>`).join('')}</aside><section class="note-editor"><div class="toolbar"><button data-note-new>Nuova</button><button data-note-save>Salva</button><button data-note-delete>Elimina</button></div><input id="noteTitle" value="${esc(current.title)}" placeholder="Titolo"><textarea id="noteBody" placeholder="Scrivi…">${esc(current.body)}</textarea></section></div>`; }
  function bindNotes(win){ const body=win.el.querySelector('.window-body'); let selected=body.querySelector('.note-row.active')?.dataset.note || state.notes[0]?.id; const loadNote=id=>{ selected=id; const n=state.notes.find(n=>n.id===id); if(n){body.querySelector('#noteTitle').value=n.title; body.querySelector('#noteBody').value=n.body; body.querySelectorAll('.note-row').forEach(r=>r.classList.toggle('active',r.dataset.note===id));}}; body.querySelectorAll('[data-note]').forEach(b=>b.onclick=()=>loadNote(b.dataset.note)); body.querySelectorAll('[data-note-new]').forEach(b=>b.onclick=()=>{const n={id:uid(),title:'Nuova nota',body:'',updated:Date.now()}; state.notes.unshift(n); persist(); refreshWindow(win,'notes');}); body.querySelector('[data-note-save]').onclick=()=>{let n=state.notes.find(n=>n.id===selected); if(!n){n={id:uid(),title:'Nuova nota',body:'',updated:Date.now()};state.notes.unshift(n);} n.title=body.querySelector('#noteTitle').value||'Senza titolo'; n.body=body.querySelector('#noteBody').value; n.updated=Date.now(); persist(); notify('Nota salvata', n.title); refreshWindow(win,'notes');}; body.querySelector('[data-note-delete]').onclick=()=>{state.notes=state.notes.filter(n=>n.id!==selected); persist(); refreshWindow(win,'notes');}; }

  function appStoreHTML(){ const cats=['Tutte',...new Set(allApps().map(a=>a.cat||'Altro'))]; return `<div class="store"><div class="store-toolbar"><input id="storeSearch" placeholder="Cerca qualsiasi app"><select id="storeCat">${cats.map(c=>`<option>${esc(c)}</option>`).join('')}</select><button data-store="add">+ App personalizzata</button><button data-store="allipad">Collega app iPad</button></div><div class="store-grid" id="storeGrid">${storeCards(allApps())}</div></div>`; }
  function storeCards(apps){ return apps.map(app=>`<article class="store-card"><div class="app-card-icon" style="background:${app.color||grad(0)}">${esc(app.icon||'●')}</div><div><strong>${esc(app.name)}</strong><div class="muted small">${esc(app.cat||'App')} ${app.shortcut?`· ${esc(app.shortcut)}`:''}</div></div><div class="store-actions"><button class="primary" data-open="${app.id}">Apri</button>${app.url?`<button data-ext="${app.id}">Apri app/link</button>`:''}${app.storeUrl?`<button data-storeurl="${app.id}">App Store</button>`:''}<button data-dock="${app.id}">${state.dock.includes(app.id)?'Nel Dock':'Aggiungi Dock'}</button></div></article>`).join(''); }
  function bindAppStore(win){ const body=win.el.querySelector('.window-body'); const grid=body.querySelector('#storeGrid'); const render=()=>{ const q=body.querySelector('#storeSearch').value.toLowerCase(); const cat=body.querySelector('#storeCat').value; const apps=allApps().filter(a=>(cat==='Tutte'||a.cat===cat)&&(`${a.name} ${a.cat}`.toLowerCase().includes(q))); grid.innerHTML=storeCards(apps); bindActions(); }; const bindActions=()=>{ grid.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>openApp(b.dataset.open)); grid.querySelectorAll('[data-ext]').forEach(b=>b.onclick=()=>openExternal(findApp(b.dataset.ext).url)); grid.querySelectorAll('[data-storeurl]').forEach(b=>b.onclick=()=>openExternal(findApp(b.dataset.storeurl).storeUrl)); grid.querySelectorAll('[data-dock]').forEach(b=>b.onclick=()=>{const id=b.dataset.dock; if(!state.dock.includes(id)) state.dock.splice(Math.max(0,state.dock.length-2),0,id); persist(); renderDock(); render(); notify('Aggiunta al Dock', findApp(id).name);}); }; body.querySelector('#storeSearch').oninput=render; body.querySelector('#storeCat').onchange=render; body.querySelector('[data-store="add"]').onclick=()=>showAddApp(win); body.querySelector('[data-store="allipad"]').onclick=()=>quickLookText('Collega app iPad','iPadOS non permette a una PWA di leggere automaticamente tutte le app installate. Qui puoi collegarle manualmente: nome app + link web/app store/sito. Se iPadOS riconosce il link, aprirà l’app installata.'); bindActions(); }
  function showAddApp(win){ createWindow({appId:'addapp',title:'Aggiungi app',width:520,height:420,body:`<div class="form-grid"><label>Nome<input id="caName" placeholder="Es. Procreate"></label><label>Icona/emoji<input id="caIcon" placeholder="🎨"></label><label>Categoria<input id="caCat" placeholder="Creatività"></label><label>Colore<select id="caColor">${gradients.map((g,i)=>`<option value="${esc(g)}">Colore ${i+1}</option>`).join('')}</select></label><label class="full">Link app o sito<input id="caUrl" placeholder="https://..."></label><label class="full">Link App Store opzionale<input id="caStore" placeholder="https://apps.apple.com/..."></label></div><div class="modal-actions"><button class="secondary-btn" data-save-custom>Salva app</button></div>`}); }
  function bindAddApp(win){ const body=win.el.querySelector('.window-body'); body.querySelector('[data-save-custom]').onclick=()=>{ const name=body.querySelector('#caName').value.trim(); if(!name) return alert('Metti il nome'); const app={id:'custom-'+uid(),name,icon:body.querySelector('#caIcon').value.trim()||'◇',cat:body.querySelector('#caCat').value.trim()||'Personalizzate',url:body.querySelector('#caUrl').value.trim(),storeUrl:body.querySelector('#caStore').value.trim(),color:body.querySelector('#caColor').value}; state.customApps.push(app); persist(); notify('App aggiunta',name); closeWindow(win.id); renderLaunchpad(); const store=state.windows.find(w=>w.appId==='appstore'); if(store) refreshWindow(store,'appstore'); }; }

  function terminalHTML(){ if(!state.termLines.length) state.termLines=['McCloud Terminal 1.0','Digita help per i comandi.']; return `<div class="terminal" id="terminalLines">${state.termLines.map(l=>`<div class="terminal-line">${esc(l)}</div>`).join('')}<div class="terminal-input"><span>mccloud %</span><input id="termInput" autofocus></div></div>`; }
  function bindTerminal(win){ const body=win.el.querySelector('.window-body'); const input=body.querySelector('#termInput'); input.focus(); input.onkeydown=e=>{ if(e.key==='Enter'){ runCommand(input.value); refreshWindow(win,'terminal'); }}; }
  function runCommand(cmd){ const c=cmd.trim(); state.termLines.push('mccloud % '+c); const [base,...args]=c.split(' '); if(!c) return; if(base==='help') state.termLines.push('Comandi: help, apps, open <nome>, ls, clear, theme light/dark, backup, about'); else if(base==='apps') state.termLines.push(allApps().map(a=>a.name).join(', ')); else if(base==='open'){ const q=args.join(' ').toLowerCase(); const app=allApps().find(a=>a.name.toLowerCase().includes(q)||a.id.includes(q)); if(app){state.termLines.push('Apro '+app.name); setTimeout(()=>openApp(app.id),0);} else state.termLines.push('App non trovata'); } else if(base==='ls'){ const n=getNodeByPath(state.finderPath)||state.fs; state.termLines.push((n.children||[]).map(x=>x.name).join('\n')||'(vuoto)'); } else if(base==='clear') state.termLines=[]; else if(base==='theme'){ state.settings.theme=args[0]==='light'?'light':'dark'; applySettings(); state.termLines.push('Tema cambiato'); } else if(base==='backup'){ exportBackup(); state.termLines.push('Backup generato'); } else if(base==='about') state.termLines.push('McCloud Ultra Definitive: desktop PWA Mac-like per iPad.'); else state.termLines.push('Comando non riconosciuto: '+base); persist(); }

  function settingsHTML(){ return `<div class="settings"><aside class="sidebar"><div class="sidebar-title">Impostazioni</div><button class="side-item active">⚙️ Generali</button><button class="side-item">🖥️ Desktop</button><button class="side-item">⌨️ Tastiera</button><button class="side-item">💾 Backup</button></aside><section class="settings-section"><div class="setting-row"><label><strong>Nome utente</strong><span class="muted small">Mostrato nella schermata login</span></label><input id="setName" value="${esc(state.settings.name)}"></div><div class="setting-row"><label><strong>Avatar</strong><span class="muted small">Lettera o emoji</span></label><input id="setAvatar" value="${esc(state.settings.avatar)}"></div><div class="setting-row"><label><strong>Tema</strong></label><select id="setTheme"><option value="dark">Scuro</option><option value="light">Chiaro</option></select></div><div class="setting-row"><label><strong>Wallpaper</strong></label><select id="setWallpaper">${['aurora','ventura','graphite','minimal','sunset'].map(w=>`<option value="${w}">${w}</option>`).join('')}</select></div><div class="setting-row"><label><strong>Scala UI</strong></label><input id="setScale" type="range" min="90" max="116" value="${state.settings.scale}"></div><div class="setting-row"><label><strong>Modalità Focus</strong><span class="muted small">Nasconde notifiche</span></label><button class="secondary-btn" id="setFocus">${state.settings.focus?'Disattiva':'Attiva'}</button></div><div class="setting-row"><label><strong>Backup completo</strong><span class="muted small">Esporta file, app, note e impostazioni</span></label><button class="secondary-btn" id="setBackup">Esporta</button></div><div class="setting-row"><label><strong>Reset</strong><span class="muted small">Cancella dati locali McCloud</span></label><button class="secondary-btn" id="setReset">Reset</button></div></section></div>`; }
  function bindSettings(win){ const body=win.el.querySelector('.window-body'); body.querySelector('#setTheme').value=state.settings.theme; body.querySelector('#setWallpaper').value=state.settings.wallpaper; const update=()=>{ state.settings.name=body.querySelector('#setName').value||'McCloud'; state.settings.avatar=body.querySelector('#setAvatar').value||'M'; state.settings.theme=body.querySelector('#setTheme').value; state.settings.wallpaper=body.querySelector('#setWallpaper').value; state.settings.scale=+body.querySelector('#setScale').value; applySettings(); }; ['#setName','#setAvatar','#setTheme','#setWallpaper','#setScale'].forEach(sel=>body.querySelector(sel).oninput=update); body.querySelector('#setFocus').onclick=()=>{state.settings.focus=!state.settings.focus; applySettings(); refreshWindow(win,'settings');}; body.querySelector('#setBackup').onclick=exportBackup; body.querySelector('#setReset').onclick=()=>{ if(confirm('Cancellare tutti i dati McCloud locali?')){ Object.keys(localStorage).filter(k=>k.startsWith('mc1.')).forEach(k=>localStorage.removeItem(k)); location.reload(); } }; }
  function calendarHTML(){ const d=new Date(); const y=d.getFullYear(), m=d.getMonth(); const first=new Date(y,m,1); const start=(first.getDay()+6)%7; const days=new Date(y,m+1,0).getDate(); const cells=[]; for(let i=0;i<start;i++) cells.push('<div></div>'); for(let day=1;day<=days;day++) cells.push(`<div class="calendar-day ${day===d.getDate()?'today':''}"><strong>${day}</strong></div>`); return `<div class="content-area"><h1>${d.toLocaleString('it-IT',{month:'long',year:'numeric'})}</h1><div class="calendar-grid">${['Lun','Mar','Mer','Gio','Ven','Sab','Dom'].map(x=>`<strong>${x}</strong>`).join('')}${cells.join('')}</div></div>`; }
  function photosHTML(){ return `<div class="content-area"><div class="toolbar"><button data-photo-import>Importa foto</button></div><div class="photos-grid"><div class="photo-card">🌄</div><div class="photo-card">🌈</div><div class="photo-card">✨</div><div class="photo-card">🖼️</div></div></div>`; }
  function calcHTML(){ return `<div class="calc"><div class="calc-shell"><div class="calc-display" id="calcDisplay">${esc(state.calc)}</div><div class="calc-grid">${['AC','±','%','÷','7','8','9','×','4','5','6','-','1','2','3','+','0','.','='].map(x=>`<button class="${['÷','×','-','+','='].includes(x)?'op':''} ${x==='0'?'wide':''}" data-calc="${x}">${x}</button>`).join('')}</div></div></div>`; }
  function bindCalc(win){ win.el.querySelectorAll('[data-calc]').forEach(b=>b.onclick=()=>{ const v=b.dataset.calc; if(v==='AC') state.calc='0'; else if(v==='='){ try{ state.calc=String(Function('return '+state.calc.replace(/×/g,'*').replace(/÷/g,'/'))()); }catch{state.calc='Errore';} } else if(v==='±') state.calc=String(-Number(state.calc||0)); else if(v==='%') state.calc=String(Number(state.calc)/100); else state.calc=(state.calc==='0'||state.calc==='Errore')?v:state.calc+v; refreshWindow(win,'calculator'); }); }
  function aboutHTML(){ return `<div class="about"><h1>McCloud Ultra</h1><h2>Definitive v1.0</h2><p>Ambiente desktop Mac-like per iPad: finestre, Dock, Launchpad, Finder locale, App Store interno, app web, app personalizzate, note, terminale, backup e scorciatoie.</p><p><strong>Limite reale:</strong> non è macOS installato sull’iPad e non può leggere automaticamente tutte le app installate. Le app esterne si aprono via link/app link quando iPadOS lo consente.</p><p><code>⌘K</code> Spotlight · <code>⌘A</code> App Store · <code>⌘Tab</code> cambia finestra</p></div>`; }

  function bindAppWindow(win){
    if(win.appId==='finder'||win.appId==='trash') bindFinder(win);
    if(win.appId==='textedit') bindTextEdit(win);
    if(win.appId==='browser') bindBrowser(win);
    if(win.appId==='notes') bindNotes(win);
    if(win.appId==='appstore') bindAppStore(win);
    if(win.appId==='terminal') bindTerminal(win);
    if(win.appId==='settings') bindSettings(win);
    if(win.appId==='addapp') bindAddApp(win);
    if(win.appId==='calculator') bindCalc(win);
  }

  // Patch createWindow to bind app after insertion
  const oldCreate = createWindow;
  createWindow = function(args){ const w=oldCreate(args); setTimeout(()=>bindAppWindow(w),0); return w; };

  function renderLaunchpad(){ const q=($('#launchpadSearch')?.value||'').toLowerCase(); const apps=allApps().filter(a=>`${a.name} ${a.cat}`.toLowerCase().includes(q)); $('#launchpadGrid').innerHTML=apps.map(a=>`<button class="launch-app" data-launch="${a.id}">${iconHTML(a,'launch-icon')}<span>${esc(a.name)}</span></button>`).join(''); $$('#launchpadGrid [data-launch]').forEach(b=>b.onclick=()=>{hideLaunchpad(); openApp(b.dataset.launch);}); }
  function showLaunchpad(){ $('#launchpad').classList.remove('hidden'); $('#launchpadSearch').value=''; renderLaunchpad(); setTimeout(()=>$('#launchpadSearch').focus(),30); }
  function hideLaunchpad(){ $('#launchpad').classList.add('hidden'); }

  function showSpotlight(){ $('#spotlight').classList.remove('hidden'); $('#spotlightInput').value=''; renderSpotlight(''); setTimeout(()=>$('#spotlightInput').focus(),30); }
  function hideSpotlight(){ $('#spotlight').classList.add('hidden'); }
  function renderSpotlight(q){ q=q.toLowerCase(); const commands=[{name:'Mostra Launchpad',sub:'Comando',icon:'🚀',run:showLaunchpad},{name:'Esporta backup',sub:'Comando',icon:'💾',run:exportBackup},{name:'Cambia tema',sub:'Comando',icon:'🌓',run:()=>{state.settings.theme=state.settings.theme==='dark'?'light':'dark';applySettings();}},{name:'Nascondi/mostra Dock',sub:'Comando',icon:'📌',run:()=>{state.settings.dockVisible=!state.settings.dockVisible;applySettings();}}]; const files=[]; collectFiles(state.fs,files); const items=[...allApps().map(a=>({name:a.name,sub:a.cat||'App',icon:a.icon,color:a.color,run:()=>openApp(a.id)})),...files.map(f=>({name:f.name,sub:'File',icon:f.type==='folder'?'📁':'📄',run:()=>openNode(f.id)})),...state.notes.map(n=>({name:n.title,sub:'Nota',icon:'📝',run:()=>openApp('notes')})),...commands].filter(i=>`${i.name} ${i.sub}`.toLowerCase().includes(q)).slice(0,12); $('#spotlightResults').innerHTML=items.map((i,idx)=>`<button class="spotlight-result ${idx===0?'active':''}" data-spot="${idx}"><span class="result-icon" style="background:${i.color||'rgba(255,255,255,.12)'}">${esc(i.icon)}</span><span><span class="result-title">${esc(i.name)}</span><span class="result-sub">${esc(i.sub)}</span></span></button>`).join(''); $$('#spotlightResults [data-spot]').forEach((b,idx)=>b.onclick=()=>{hideSpotlight();items[idx].run();}); $('#spotlight')._items=items; }
  function collectFiles(n, arr){ if(n!==state.fs) arr.push(n); (n.children||[]).forEach(c=>collectFiles(c,arr)); }

  function showContext(x,y,items){ const cm=$('#contextMenu'); cm.innerHTML=items.map((it,i)=>`<button data-i="${i}">${esc(it[0])}</button>`).join(''); cm.style.left=Math.min(x, innerWidth-240)+'px'; cm.style.top=Math.min(y, innerHeight-220)+'px'; cm.classList.remove('hidden'); cm.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{cm.classList.add('hidden'); items[i][1]();}); }

  function exportBackup(){ const data={version:'1.0',date:new Date().toISOString(),fs:state.fs,notes:state.notes,customApps:state.customApps,dock:state.dock,settings:state.settings}; const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}); const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='mccloud-backup.json'; a.click(); URL.revokeObjectURL(a.href); notify('Backup esportato','File JSON scaricato.'); }
  function restoreBackup(){ const input=document.createElement('input'); input.type='file'; input.accept='application/json'; input.onchange=async()=>{ try{ const data=JSON.parse(await input.files[0].text()); if(data.fs) state.fs=data.fs; if(data.notes) state.notes=data.notes; if(data.customApps) state.customApps=data.customApps; if(data.dock) state.dock=data.dock; if(data.settings) state.settings=data.settings; persist(); location.reload(); }catch{alert('Backup non valido');}}; input.click(); }
  function openAboutApp(app){ quickLookText(app.name, `${app.name}\nCategoria: ${app.cat||'App'}\n${app.url?'Link: '+app.url:''}`); }

  function bindGlobal(){
    $('#unlockBtn').onclick=unlock;
    document.addEventListener('keydown', e=>{
      if(!$('#login').classList.contains('hidden') && e.key==='Enter') unlock();
      const mod=e.metaKey||e.ctrlKey;
      if(mod && ['k',' '].includes(e.key.toLowerCase())){ e.preventDefault(); showSpotlight(); }
      if(mod && e.key==='1'){e.preventDefault();openApp('finder');}
      if(mod && e.key==='2'){e.preventDefault();openApp('browser');}
      if(mod && e.key==='3'){e.preventDefault();openApp('notes');}
      if(mod && e.key==='4'){e.preventDefault();openApp('terminal');}
      if(mod && e.key.toLowerCase()==='a'){e.preventDefault();openApp('appstore');}
      if(mod && e.key===','){e.preventDefault();openApp('settings');}
      if(mod && e.key.toLowerCase()==='w' && state.active){e.preventDefault();closeWindow(state.active);}
      if(mod && e.key.toLowerCase()==='m' && state.active){e.preventDefault();minimizeWindow(state.active);}
      if(mod && e.key==='Tab'){e.preventDefault();cycleWindow();}
      if(e.key==='Escape'){hideSpotlight();hideLaunchpad();$('#controlCenter').classList.add('hidden');$('#contextMenu').classList.add('hidden');}
      if(e.key===' ' && state.selectedFile && document.activeElement.tagName!=='INPUT' && document.activeElement.tagName!=='TEXTAREA'){e.preventDefault();quickLookNode(state.selectedFile);}
    });
    $('#spotlightInput').oninput=e=>renderSpotlight(e.target.value);
    $('#spotlightInput').onkeydown=e=>{ if(e.key==='Enter'){ const items=$('#spotlight')._items||[]; if(items[0]){hideSpotlight();items[0].run();}} };
    $('#spotlight').onclick=e=>{if(e.target.id==='spotlight')hideSpotlight();};
    $('#launchpadSearch').oninput=renderLaunchpad; $('#launchpad').onclick=e=>{if(e.target.id==='launchpad')hideLaunchpad();};
    $('#controlCenterBtn').onclick=()=>$('#controlCenter').classList.toggle('hidden');
    $('#themeToggle').onclick=()=>{state.settings.theme=state.settings.theme==='dark'?'light':'dark';applySettings();};
    $('#focusToggle').onclick=()=>{state.settings.focus=!state.settings.focus;applySettings();};
    $('#dockLock').onclick=()=>{state.settings.dockVisible=!state.settings.dockVisible;applySettings();};
    $('#uiScale').oninput=e=>{state.settings.scale=+e.target.value;applySettings();};
    $('#brightness').oninput=e=>{state.settings.brightness=+e.target.value;applySettings();};
    $('#systemBtn').onclick=e=>showContext(e.clientX,e.clientY,[['About This Mac',()=>openApp('about')],['System Settings',()=>openApp('settings')],['App Store',()=>openApp('appstore')],['Launchpad',showLaunchpad],['Esporta backup',exportBackup],['Blocca schermo',lock]]);
    document.addEventListener('pointerdown',e=>{ if(!e.target.closest('#contextMenu')) $('#contextMenu').classList.add('hidden'); });
    desktop.addEventListener('contextmenu',e=>{ if(e.target.closest('.window,.dock,.desktop-icon')) return; e.preventDefault(); showContext(e.clientX,e.clientY,[['Nuova cartella',()=>{state.finderPath=['root','desktop']; const folder=getNode('desktop'); folder.children.push({id:uid(),name:'Nuova cartella',type:'folder',children:[]}); persist(); notify('Cartella creata');}],['Nuovo documento',()=>{state.finderPath=['root','desktop']; getNode('desktop').children.push({id:uid(),name:'Nuovo documento.txt',type:'text',content:''}); persist(); notify('Documento creato');}],['Cambia wallpaper',()=>openApp('settings')],['Mostra Launchpad',showLaunchpad]]); });
  }
  function cycleWindow(){ if(!state.windows.length) return; const idx=state.windows.findIndex(w=>w.id===state.active); const next=state.windows[(idx+1)%state.windows.length]; next.minimized=false; next.el.classList.remove('minimized'); focusWindow(next.id); }
  function lock(){ desktop.classList.add('hidden'); $('#login').classList.remove('hidden'); }
  function unlock(){ $('#login').classList.add('hidden'); desktop.classList.remove('hidden'); notify('Benvenuta in McCloud Ultra','Premi ⌘K per iniziare.'); if(!state.windows.length) openApp('finder'); }

  function tick(){ const d=new Date(); const time=d.toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit'}); $('#desktopClock').textContent=time; $('#loginClock').textContent=time; $('#loginDate').textContent=d.toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long'}); $('#batteryStatus').textContent = navigator.getBattery ? $('#batteryStatus').textContent : '100%'; }
  if(navigator.getBattery) navigator.getBattery().then(b=>{ const upd=()=>$('#batteryStatus').textContent=Math.round(b.level*100)+'%'; upd(); b.addEventListener('levelchange',upd); });

  function init(){
    applySettings(); renderDock(); renderDesktopIcons(); bindGlobal(); tick(); setInterval(tick,1000*20);
    setTimeout(()=>{$('#boot').classList.add('hidden'); $('#login').classList.remove('hidden');}, 1200);
    if('serviceWorker' in navigator) navigator.serviceWorker.register('service-worker.js').catch(()=>{});
  }
  init();
})();
