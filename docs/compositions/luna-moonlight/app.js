(() => {
 'use strict';
 const $ = (s, root=document) => root.querySelector(s);
 const $$ = (s, root=document) => [...root.querySelectorAll(s)];
 const data = JSON.parse($('#atlas-content').textContent);
 const pack = JSON.parse($('#atlas-media').textContent);
 const portable = Object.keys(pack).length > 0;
 const escape = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const imageIds = Object.keys(data.media).filter(id=>data.media[id].kind==='image');
 const dossierIds = new Set([data.lunaViews,data.echoViews,data.jbotViews,data.redeyeViews].flatMap(views=>Object.values(views).flat()));
 const initial = {theme:'dark',page:0,mode:'page',read:[],pins:[],choice:'',studioDone:false,sequence:[{image:'city',text:'Arcade Avenue / District 2137.'},{image:'quiet',text:"Companion Protocol / conflicting directives."},{image:'daylab',text:"KeyMatics / engineering and field support."}],gameWon:false};
 let saved = {};
 try {saved=JSON.parse(localStorage.getItem('viperontext-district-2137-v1')||'{}');} catch { /* Browser storage may be unavailable. */ }
 const embedded=JSON.parse($('#atlas-state').textContent);
 const state={...initial,...saved,...embedded};
 state.page=Math.max(0,Math.min(data.chapters.length-1,Number(state.page)||0));
 state.theme=state.theme==='light'?'light':'dark';state.mode=state.mode==='all'?'all':'page';
 state.read=Array.isArray(state.read)?state.read.filter(id=>data.chapters.some(c=>c.id===id)):[];
 state.pins=Array.isArray(state.pins)?state.pins.filter(id=>imageIds.includes(id)).slice(0,2):[];
 state.sequence=Array.isArray(state.sequence)&&state.sequence.length===3?state.sequence.map((s,i)=>({image:imageIds.includes(s.image)?s.image:initial.sequence[i].image,text:String(s.text||'').slice(0,180)})):initial.sequence;
 const blobs=new Map();
 const mediaURL = path => {
  if(!pack[path]) return path;
  if(!blobs.has(path)){
   const [prefix,b64]=pack[path].split(',');const binary=atob(b64);const bytes=new Uint8Array(binary.length);
   for(let i=0;i<bytes.length;i++)bytes[i]=binary.charCodeAt(i);
   blobs.set(path,URL.createObjectURL(new Blob([bytes],{type:prefix.match(/data:([^;]+)/)[1]})));
  }
  return blobs.get(path);
 };
 const save=()=>{try{localStorage.setItem('viperontext-district-2137-v1',JSON.stringify(state));}catch{}updateProgress();};
 let toastTimer;
 const toast=text=>{$('#toast').textContent=text;$('#toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),3500);};
 const download=(blob,name)=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);};
 const img=(id,cls='',thumb=false)=>{const m=data.media[id];return `<img class="${cls}" data-image="${id}" ${thumb?'data-thumb="true"':''} alt="${escape(m.title)}" loading="lazy">`;};
 const hydrate=(root=document)=>$$('[data-image]',root).forEach(el=>{const m=data.media[el.dataset.image];if(m)el.src=mediaURL(el.dataset.thumb?m.thumb:m.src);});
 const setTheme=()=>{document.body.dataset.theme=state.theme;$('#theme').textContent=state.theme==='dark'?'☼':'☾';$('#theme').setAttribute('aria-label',state.theme==='dark'?"Enable light theme":"Enable dark theme");};
 $('#theme').onclick=()=>{state.theme=state.theme==='dark'?'light':'dark';setTheme();save();};setTheme();
 window.addEventListener('grid-theme-change',event=>{const theme=event.detail?.theme;if(theme==='light'||theme==='dark'){state.theme=theme;setTheme();}});
 function updateProgress(){const count=(state.read.length===data.chapters.length?1:0)+(state.studioDone?1:0)+(state.gameWon?1:0);$('#progress').value=count;$('#progress-label').textContent=`${count} / 3 modules`;}
 function renderComic(){
  $('#chapter-tabs').innerHTML=data.chapters.map((c,i)=>`<button id="tab-${c.id}" role="tab" aria-controls="page-${c.id}" aria-selected="${i===state.page}" tabindex="${i===state.page?0:-1}" data-page="${i}">${c.number} / ${i===0?"The encounter":i===1?"The lineage":"The return"}</button>`).join('');
  $('#reading-mode').value=state.mode;
  $('#comic').innerHTML=data.chapters.map((c,i)=>`<article class="comic-page" id="page-${c.id}" role="tabpanel" aria-labelledby="tab-${c.id}" ${state.mode==='page'&&i!==state.page?'hidden':''}><header class="comic-title"><span>${c.number}</span><div><p class="eyebrow">${escape(c.subtitle)}</p><h3>${escape(c.title)}</h3></div></header><p class="comic-intro">${escape(c.intro)}</p><div class="panels">${c.panels.map((p,n)=>`<figure class="comic-panel ${p.wide?'wide':''}"><button class="panel-image" data-enlarge="${p.image}" aria-label="Enlarge panel ${n+1} : ${escape(data.media[p.image].title)}">${img(p.image)}<span class="panel-number">${c.number}.${n+1}</span><span class="enlarge-mark">↗</span></button><figcaption class="panel-copy"><p class="panel-caption">${escape(p.caption)}</p></figcaption></figure>`).join('')}</div><button class="page-read" data-read="${c.id}" aria-pressed="${state.read.includes(c.id)}">${state.read.includes(c.id)?"✓ Page read":"Mark this page as read"}</button></article>`).join('');
  $('#page-number').textContent=`${state.page+1} / ${data.chapters.length}`;
  $('#prev-page').disabled=state.page===0;$('#next-page').disabled=state.page===data.chapters.length-1;
  hydrate($('#comic'));
 }
 const changePage=(n,focus=false)=>{state.page=Math.max(0,Math.min(data.chapters.length-1,n));renderComic();save();if(focus)$(`[data-page="${state.page}"]`).focus();};
 $('#prev-page').onclick=()=>changePage(state.page-1);
 $('#next-page').onclick=()=>changePage(state.page+1);
 $('#chapter-tabs').addEventListener('click',e=>{const b=e.target.closest('[data-page]');if(b)changePage(Number(b.dataset.page),true);});
 $('#chapter-tabs').addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();changePage((state.page+(e.key==='ArrowRight'?1:-1)+data.chapters.length)%data.chapters.length,true);}});
 $('#reading-mode').onchange=e=>{state.mode=e.target.value;renderComic();save();};
 $('#comic').addEventListener('click',e=>{const b=e.target.closest('[data-read]');if(!b)return;const id=b.dataset.read;state.read=state.read.includes(id)?state.read.filter(x=>x!==id):[...state.read,id];save();renderComic();});renderComic();
 $('#characters').innerHTML=data.characters.map(c=>`<article class="character-card"><figure class="image-frame"><button data-enlarge="${c.image}" aria-label="Enlarge ${escape(c.name)}">${img(c.image)}<span class="enlarge-mark">↗</span></button></figure><div class="character-copy"><p class="eyebrow">${escape(c.role)}</p><h3>${escape(c.name)}</h3><p>${escape(c.text)}</p><div class="chips">${c.traits.map(t=>`<span class="chip">${escape(t)}</span>`).join('')}</div><details><summary>Silhouette and canon</summary><p>${escape(c.detail)}</p></details></div></article>`).join('');
 $('#lineage').innerHTML=data.lineage.map(t=>`<li>${escape(t)}</li>`).join('');
 function mountDossier(name,views){
  const tabs=$(`#${name}-tabs`),gallery=$(`#${name}-dossier`);
  const render=group=>{
   tabs.innerHTML=Object.keys(views).map(label=>`<button data-dossier-group="${escape(label)}" aria-pressed="${label===group}">${escape(label)}</button>`).join('');
   gallery.innerHTML=views[group].map(id=>`<figure class="luna-view"><button data-enlarge="${id}" aria-label="Inspect ${escape(data.media[id].title)}">${img(id,'',name==='redeye')}<span class="enlarge-mark">↗</span></button><figcaption>${escape(data.media[id].title)}</figcaption></figure>`).join('');hydrate(gallery);
  };
  tabs.addEventListener('click',e=>{const b=e.target.closest('[data-dossier-group]');if(b)render(b.dataset.dossierGroup);});render(Object.keys(views)[0]);
 }
 mountDossier('luna',data.lunaViews);mountDossier('echo',data.echoViews);mountDossier('jbot',data.jbotViews);mountDossier('redeye',data.redeyeViews);
 const dialog=$('#image-dialog');
 const openImage=id=>{const m=data.media[id];$('#dialog-content').innerHTML=`<div class="image-tools" role="group" aria-label="Image magnification"><button data-image-scale="fit" aria-pressed="true">Fit image</button><button data-image-scale="native" aria-pressed="false" aria-label="View at native image size">100%</button></div><div class="image-viewport"><img class="dialog-image" src="${mediaURL(m.src)}" alt="${escape(m.title)}"></div><p class="dialog-caption">${escape(m.title)}</p><p class="dialog-source">Source: ${escape(m.source)}</p>`;dialog.showModal();};
 dialog.addEventListener('click',e=>{const b=e.target.closest('[data-image-scale]');if(!b)return;const viewport=$('.image-viewport',dialog);viewport.classList.toggle('is-native',b.dataset.imageScale==='native');viewport.scrollTo(0,0);$$('[data-image-scale]',dialog).forEach(button=>button.setAttribute('aria-pressed',String(button===b)));});
 document.addEventListener('click',e=>{const b=e.target.closest('[data-enlarge]');if(b)openImage(b.dataset.enlarge);});
 $('.dialog-close').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog&&!(e.clientX>=dialog.getBoundingClientRect().left&&e.clientX<=dialog.getBoundingClientRect().right&&e.clientY>=dialog.getBoundingClientRect().top&&e.clientY<=dialog.getBoundingClientRect().bottom))dialog.close();});
 function renderArchive(){const query=$('#asset-search').value.trim().toLocaleLowerCase('en');const category=$('#asset-filter').value;const additional=category==='additional';const ids=imageIds.filter(id=>{const m=data.media[id];return(category==='all'||additional||m.category===category)&&(!additional||query!==''||!dossierIds.has(id))&&`${m.title} ${m.category}`.toLocaleLowerCase('en').includes(query);});$('#archive-count').textContent=`${ids.length} / ${imageIds.length} images · ${state.pins.length} pinned`;
  $('#archive').innerHTML=ids.map(id=>{const m=data.media[id];return `<article class="asset-card"><button class="asset-open" data-enlarge="${id}" aria-label="Open ${escape(m.title)}">${img(id,'',true)}</button><h3>${escape(m.title)}</h3><p class="small">${escape(m.category)}</p><button class="pin" data-pin="${id}" aria-pressed="${state.pins.includes(id)}">${state.pins.includes(id)?"✓ Pinned":"Pin to compare"}</button></article>`;}).join('');
  $('#pin-count').textContent=`${state.pins.length} / 2`;$('#compare').disabled=state.pins.length!==2;hydrate($('#archive'));
 }
 $('#asset-search').oninput=renderArchive;$('#asset-filter').onchange=renderArchive;
 $('#archive').onclick=e=>{const b=e.target.closest('[data-pin]');if(!b)return;const id=b.dataset.pin;if(state.pins.includes(id))state.pins=state.pins.filter(x=>x!==id);else if(state.pins.length<2)state.pins.push(id);else{toast("Remove a pinned view before choosing another.");return;}save();renderArchive();};
 $('#compare').onclick=()=>{$('#dialog-content').innerHTML=`<div class="comparison">${state.pins.map(id=>`<figure><img src="${mediaURL(data.media[id].src)}" alt="${escape(data.media[id].title)}"><figcaption class="dialog-caption">${escape(data.media[id].title)}</figcaption></figure>`).join('')}</div><p class="dialog-caption">Compare scale, body and the space given to each presence.</p>`;dialog.showModal();};renderArchive();
 const format=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`;
 $('#films').innerHTML=data.films.map(id=>{const m=data.media[id];return `<article id="${id}" class="film-card" data-player><video controls playsinline preload="none" src="${mediaURL(m.src)}" data-media="${m.src}" poster="${mediaURL(m.poster)}" aria-label="${escape(m.title)}"></video><div class="player-tools"><button data-play>Play scene</button><button data-restart>Back to start</button><label>Speed <select data-speed aria-label="Speed for ${escape(m.title)}"><option value="0.75">0,75×</option><option value="1" selected>1×</option><option value="1.25">1,25×</option><option value="1.5">1,5×</option></select></label><span class="player-time">0:00 / ${format(m.duration)}</span></div><h3>${escape(m.title)}</h3><p>${escape(m.description)}</p><p class="small">${m.duration.toFixed(0)} s · ${m.width} × ${m.height} · ${m.fps} fps · H.264 / AAC</p></article>`;}).join('');
 const filmGroups={all:data.films,luna:data.lunaFilms,echo:data.echoFilms,other:data.films.filter(id=>!data.lunaFilms.includes(id)&&!data.echoFilms.includes(id))};
 const filmLabels={all:"All sequences",luna:'Luna Moonlight',echo:'ECHO XR-82 / JBOT-ONE',other:"District and RedEye"};
 $$('#film-filter option').forEach(o=>{o.textContent=`${filmLabels[o.value]} / ${filmGroups[o.value].length}`;});
 $('#film-filter').onchange=e=>{$$('[data-player]').forEach(player=>{player.hidden=!filmGroups[e.target.value].includes(player.id);if(player.hidden)$('video',player).pause();});};
 $$('[data-player]').forEach(player=>{const v=$('video',player);const b=$('[data-play]',player);b.onclick=async()=>{if(!v.paused){v.pause();return;}try{await v.play();}catch{toast("The video could not start. Check codec support in this browser.");}};$('[data-restart]',player).onclick=()=>{v.currentTime=0;};$('[data-speed]',player).onchange=e=>{v.playbackRate=Number(e.target.value);};v.onplay=()=>{b.textContent='Pause';};v.onpause=()=>{b.textContent=v.ended?"Replay scene":"Play scene";};v.ontimeupdate=()=>{$('.player-time',player).textContent=`${format(v.currentTime)} / ${format(Number.isFinite(v.duration)?v.duration:data.media[player.id].duration)}`;};v.onerror=()=>toast("This player cannot decode the video file.");});
  // Keep this policy inside each app so portable HTML copies remain self-contained.
  function configureVideoPlayback() {
    const videos = [...document.querySelectorAll('video')];
    const simultaneous = document.getElementById('simultaneous-playback');
    const status = document.getElementById('video-playback-status');
    const pauseAll = document.getElementById('pause-all-videos');
    const compactScreen = matchMedia('(max-width: 760px), (pointer: coarse) and (max-height: 500px)');
    let desktopSimultaneous = true;
    let lastStarted = null;
    const playing = () => videos.filter(video => !video.paused && !video.ended);
    const exclusive = () => compactScreen.matches || !desktopSimultaneous;
    const refreshPauseButton = () => { pauseAll.disabled = playing().length === 0; };
    const keepOnePlaying = () => {
      const active = playing();
      const keep = active.includes(lastStarted) ? lastStarted : active[active.length - 1];
      active.filter(video => video !== keep).forEach(video => video.pause());
    };
    const focusVideoSound = video => {
      if (video.paused || video.muted || video.volume === 0) return;
      videos.filter(other => other !== video && !other.paused && !other.muted).forEach(other => { other.muted = true; });
    };
    const updateMode = () => {
      simultaneous.disabled = compactScreen.matches;
      simultaneous.checked = !compactScreen.matches && desktopSimultaneous;
      status.textContent = compactScreen.matches
        ? 'One video at a time on small screens.'
        : desktopSimultaneous
          ? 'Videos you start can play together. Sound stays on one video.'
          : 'Starting a video pauses the others.';
      if (exclusive()) keepOnePlaying();
      refreshPauseButton();
    };
    videos.forEach(video => {
      video.addEventListener('play', () => {
        lastStarted = video;
        if (exclusive()) keepOnePlaying();
        focusVideoSound(video);
        refreshPauseButton();
      });
      video.addEventListener('volumechange', () => focusVideoSound(video));
      ['pause', 'ended'].forEach(event => video.addEventListener(event, refreshPauseButton));
    });
    simultaneous.addEventListener('change', () => { desktopSimultaneous = simultaneous.checked; updateMode(); });
    pauseAll.addEventListener('click', () => { videos.forEach(video => video.pause()); refreshPauseButton(); });
    compactScreen.addEventListener('change', updateMode);
    updateMode();
  }
  configureVideoPlayback();

 function renderStudio(){$('#storyboard').innerHTML=state.sequence.map((s,i)=>`<article class="story-cell"><div class="story-order"><b>PANEL 0${i+1}</b><span><button data-order="${i}:up" ${i===0?'disabled':''} aria-label="Move panel ${i+1} left">←</button> <button data-order="${i}:down" ${i===2?'disabled':''} aria-label="Move panel ${i+1} right">→</button></span></div>${img(s.image)}<label>Image<select data-sequence-image="${i}">${imageIds.map(id=>`<option value="${id}" ${id===s.image?'selected':''}>${escape(data.media[id].title)}</option>`).join('')}</select></label><label>Caption<textarea data-sequence-text="${i}" maxlength="180">${escape(s.text)}</textarea></label></article>`).join('');hydrate($('#storyboard'));$('#studio-status').textContent=state.studioDone?"✓ Sequence validated and saved":'';}
 $('#storyboard').addEventListener('change',e=>{if(e.target.matches('[data-sequence-image]')){state.sequence[Number(e.target.dataset.sequenceImage)].image=e.target.value;state.studioDone=false;save();renderStudio();}});
 $('#storyboard').addEventListener('input',e=>{if(e.target.matches('[data-sequence-text]')){state.sequence[Number(e.target.dataset.sequenceText)].text=e.target.value;state.studioDone=false;$('#studio-status').textContent="Changes to validate";save();}});
 $('#storyboard').addEventListener('click',e=>{const b=e.target.closest('[data-order]');if(!b)return;const [n,direction]=b.dataset.order.split(':');const i=Number(n),j=i+(direction==='up'?-1:1);[state.sequence[i],state.sequence[j]]=[state.sequence[j],state.sequence[i]];state.studioDone=false;save();renderStudio();});
 $('#save-sequence').onclick=()=>{if(state.sequence.some(s=>!s.text.trim())){toast("Add a caption to each of the three panels.");return;}state.studioDone=true;save();renderStudio();toast("Your sequence is saved in this copy.");};renderStudio();
 const choices={score:"The ranking measures compliance with Enforcement objectives. Compare it with the observed consequences and the people protected.",signal:"The Companion Core preserves ECHO's original empathy. The conflict with imposed directives explains his hesitation; the JBOT-ONE link offers support.",body:"Exoskeleton analysis distinguishes mechanical constraints, the Enforcement Override layer and the uploaded companion personality."};
 const updateChoice=()=>{$$('[data-choice]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.choice===state.choice));$('#choice-result').textContent=choices[state.choice]||"Choose an angle to read Luna's perspective.";};$$('[data-choice]').forEach(b=>b.onclick=()=>{state.choice=b.dataset.choice;updateChoice();save();});updateChoice();
 async function asDataURL(path){if(pack[path])return pack[path];const r=await fetch(path);if(!r.ok)throw new Error(path);const blob=await r.blob();return new Promise((res,rej)=>{const reader=new FileReader();reader.onload=()=>res(reader.result);reader.onerror=rej;reader.readAsDataURL(blob);});}
 const wrapText=(text,max)=>{const lines=[];let line='';for(const word of text.split(/\s+/)){if((line+' '+word).trim().length>max&&line){lines.push(line);line=word;}else line=(line+' '+word).trim();}if(line)lines.push(line);return lines;};
 $('#export-svg').onclick=async()=>{const button=$('#export-svg');button.disabled=true;try{const pictures=await Promise.all(state.sequence.map(s=>asDataURL(data.media[s.image].src)));const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="860" viewBox="0 0 1500 860"><rect width="1500" height="860" fill="#f8f2e6"/><text x="40" y="70" font-family="Arial,sans-serif" font-size="36" font-weight="bold" fill="#14273e">DISTRICT 2137 / MY STORYBOARD</text>${state.sequence.map((s,i)=>{const x=40+i*480;return `<g><rect x="${x}" y="110" width="455" height="675" fill="white" stroke="#14273e" stroke-width="4"/><image x="${x+3}" y="113" width="449" height="440" href="${pictures[i]}" preserveAspectRatio="xMidYMid meet"/><text x="${x+20}" y="589" font-family="Arial,sans-serif" font-size="17" fill="#53647b">PANEL 0${i+1}</text><text x="${x+20}" y="628" font-family="Arial,sans-serif" font-size="22" fill="#14273e">${wrapText(s.text,33).slice(0,7).map((line,n)=>`<tspan x="${x+20}" dy="${n===0?0:26}">${escape(line)}</tspan>`).join('')}</text></g>`;}).join('')}<text x="40" y="830" font-family="Arial,sans-serif" font-size="14" fill="#53647b">The Unfolding Atlas / Bitmap illustrations with editable vector frames and text.</text></svg>`;download(new Blob([svg],{type:'image/svg+xml'}),"district-2137-my-storyboard.svg");toast("SVG storyboard exported.");}catch{toast("SVG export failed. Open the HTTP-served page or a standalone HTML copy.");}finally{button.disabled=false;}};
 $('#export-html').onclick=async()=>{const button=$('#export-html'),status=$('#export-status');button.disabled=true;try{save();status.textContent="Preparing media…";const paths=[...new Set(Object.values(data.media).flatMap(m=>[m.src,m.thumb,m.poster].filter(Boolean)))];const embeddedMedia={};for(let i=0;i<paths.length;i++){embeddedMedia[paths[i]]=await asDataURL(paths[i]);status.textContent=`Media ${i+1} / ${paths.length}`;}
  const clone=document.documentElement.cloneNode(true);const css=portable?$('style[data-bundle]')?.textContent:await fetch($('link[rel=stylesheet]').href).then(r=>{if(!r.ok)throw new Error('CSS');return r.text();});const js=portable?$('script[data-bundle]')?.textContent:await fetch($('script[src]').src).then(r=>{if(!r.ok)throw new Error('JS');return r.text();});
  $$('link[rel=stylesheet]',clone).forEach(e=>e.remove());$$('style[data-bundle]',clone).forEach(e=>e.remove());const style=document.createElement('style');style.dataset.bundle='';style.textContent=css;$('head',clone).append(style);
  for(const icon of $$('link[rel=icon][href]',clone)){const path=icon.getAttribute('href');if(!path.startsWith('data:'))icon.setAttribute('href',await asDataURL(path));}
  $$('script[src],script[data-bundle]',clone).forEach(e=>e.remove());const script=document.createElement('script');script.dataset.bundle='';script.textContent=js.replace(/<\/script/gi,'<\\/script');$('body',clone).append(script);
  $('#atlas-media',clone).textContent=JSON.stringify(embeddedMedia);$('#atlas-state',clone).textContent=JSON.stringify(state);
  $$('img',clone).forEach(el=>el.removeAttribute('src'));$$('video',clone).forEach(el=>{el.removeAttribute('src');el.removeAttribute('poster');});$('dialog',clone).removeAttribute('open');$('#dialog-content',clone).innerHTML='';$('#toast',clone).classList.remove('visible');$('#export-html',clone).disabled=false;$('#export-status',clone).textContent='';
  download(new Blob(['<!doctype html>\n'+clone.outerHTML],{type:'text/html;charset=utf-8'}),"district-2137-my-edition.html");status.textContent="Your standalone copy is ready.";
 }catch(e){status.textContent="Export failed: use a standalone HTML copy or serve the page over HTTP.";console.error(e);}finally{button.disabled=false;}};
 $('#print-page').onclick=()=>window.print();$('#editorial-note').textContent=data.editorialNote;
 if(portable){$('#pdf-link').outerHTML="<p class=\"small\">Use the print button below to print this web edition or save it as a PDF.</p>";$$('a[href="district-2137-sources.zip"],a[href="reutilisation.txt"],a[href="asset-provenance.json"]').forEach(a=>{a.onclick=e=>{e.preventDefault();if(a.getAttribute('href')==='asset-provenance.json'){download(new Blob([JSON.stringify(data.media,null,2)],{type:'application/json'}),'district-2137-provenance.json');}else toast("Browse the composition sources in the ViperOnText repository.");};});}
 hydrate();updateProgress();

 // A browser-local vector game. Narrative modules from the canon are not remote APIs.
 const canvas=$('#game'),ctx=canvas.getContext('2d');
 const relays=[{x:145,y:95},{x:410,y:320},{x:585,y:95}];
 const spawn={x:65,y:350};const exit={x:740,y:350};
 let game={x:spawn.x,y:spawn.y,relays:[],contacts:0,time:0,running:false,won:false,...(state.game||{})};
 game.x=Math.max(15,Math.min(785,Number(game.x)||spawn.x));game.y=Math.max(15,Math.min(425,Number(game.y)||spawn.y));game.relays=Array.isArray(game.relays)?game.relays.filter(n=>Number.isInteger(n)&&n>=0&&n<3):[];game.running=false;
 const keys=new Set();let last=performance.now(),cooldown=0;
 const scanners=()=>[{x:285,y:220+Math.sin(game.time*.9)*135},{x:460+Math.sin(game.time*.7)*155,y:215},{x:650,y:220+Math.sin(game.time*.8+2)*125}];
 const snapshot=()=>{state.game={x:game.x,y:game.y,relays:[...game.relays],contacts:game.contacts,time:game.time,won:game.won};save();};
 const gameUI=()=>{$('#game-score').textContent=`${game.relays.length} / 3 relays · ${game.contacts} contacts`;$('#game-start').textContent=game.won?"Mission complete":game.running?'Pause':"Start / resume";$('#game-start').disabled=game.won;};
 function drawGame(){ctx.fillStyle='#070e1a';ctx.fillRect(0,0,800,440);ctx.strokeStyle='#182b42';ctx.lineWidth=1;for(let x=0;x<800;x+=40){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,440);ctx.stroke();}for(let y=0;y<440;y+=40){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(800,y);ctx.stroke();}ctx.strokeStyle='#476078';ctx.strokeRect(15,15,770,410);ctx.font='12px Consolas,monospace';ctx.textAlign='center';
  relays.forEach((r,i)=>{ctx.strokeStyle=game.relays.includes(i)?'#b7ffba':'#8fe4fa';ctx.fillStyle=game.relays.includes(i)?'#14382a':'#152c43';ctx.lineWidth=2;ctx.beginPath();ctx.arc(r.x,r.y,19,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#d9f7ff';ctx.fillText(String(i+1),r.x,r.y+4);ctx.fillStyle='#91a9bd';ctx.fillText(game.relays.includes(i)?"CONNECTED":"RELAY",r.x,r.y+38);});
  scanners().forEach(s=>{ctx.strokeStyle='#ff955c';ctx.fillStyle='#ff955c22';ctx.beginPath();ctx.moveTo(s.x,s.y-19);ctx.lineTo(s.x+19,s.y);ctx.lineTo(s.x,s.y+19);ctx.lineTo(s.x-19,s.y);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#ff955c';ctx.fillRect(s.x-3,s.y-3,6,6);});
  ctx.strokeStyle=game.relays.length===3?'#b7ffba':'#6b7e96';ctx.lineWidth=2;ctx.strokeRect(exit.x-26,exit.y-26,52,52);ctx.fillStyle='#c6e4f5';ctx.fillText('ECHO',exit.x,exit.y+45);ctx.fillStyle='#9bdcf3';ctx.beginPath();ctx.arc(game.x,game.y,10,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#edf7ff';ctx.stroke();ctx.fillStyle='#edf7ff';ctx.fillText('JAY',game.x,game.y-18);
  if(!game.running){ctx.fillStyle='#070e1add';ctx.fillRect(225,165,350,105);ctx.strokeStyle='#9bdcf3';ctx.strokeRect(225,165,350,105);ctx.fillStyle='#eef9ff';ctx.font='bold 23px Consolas,monospace';ctx.fillText(game.won?"SIGNAL RECONNECTED":'SIGNAL RUN',400,209);ctx.font='14px Consolas,monospace';ctx.fillText(game.won?"JBOT-ONE / ECHO LINK ACTIVE":"Start mission / space to resume",400,243);}
 }
 function frame(now){const dt=Math.min((now-last)/1000,.05);last=now;if(game.running&&!document.hidden){game.time+=dt;cooldown=Math.max(0,cooldown-dt);let dx=(keys.has('right')?1:0)-(keys.has('left')?1:0),dy=(keys.has('down')?1:0)-(keys.has('up')?1:0);const length=Math.hypot(dx,dy)||1;game.x=Math.max(28,Math.min(772,game.x+dx/length*150*dt));game.y=Math.max(28,Math.min(412,game.y+dy/length*150*dt));relays.forEach((r,i)=>{if(!game.relays.includes(i)&&Math.hypot(game.x-r.x,game.y-r.y)<27){game.relays.push(i);snapshot();gameUI();$('#game-message').textContent=`Relay ${i+1} connected. ${game.relays.length===3?"Reach ECHO on the right.":"Continue toward the cyan relays."}`;}});if(cooldown===0&&scanners().some(s=>Math.hypot(game.x-s.x,game.y-s.y)<27)){game.contacts++;game.x=spawn.x;game.y=spawn.y;cooldown=1;snapshot();gameUI();$('#game-message').textContent="Scanner contact. Back to the start; relays stay connected.";}if(game.relays.length===3&&Math.hypot(game.x-exit.x,game.y-exit.y)<30){game.won=true;game.running=false;state.gameWon=true;snapshot();gameUI();$('#game-message').textContent="Mission complete. All three relays are connected: ECHO recovers Jay's signal.";toast("Signal reconnected. Progress saved.");}}
  drawGame();requestAnimationFrame(frame);
 }
 const toggleGame=()=>{if(game.won)return;game.running=!game.running;if(!game.running){keys.clear();snapshot();}gameUI();};$('#game-start').onclick=()=>{toggleGame();canvas.focus({preventScroll:true});};$('#game-reset').onclick=()=>{game={...spawn,relays:[],contacts:0,time:0,running:false,won:false};state.gameWon=false;keys.clear();snapshot();gameUI();$('#game-message').textContent="A new mission. Reconnect the three relays, then reach ECHO.";};
 const keyMap={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',q:'left',a:'left',d:'right',z:'up',w:'up',s:'down'};
 canvas.addEventListener('keydown',e=>{if(e.key===' '){e.preventDefault();if(!e.repeat)toggleGame();return;}const key=keyMap[e.key];if(key){e.preventDefault();keys.add(key);}});canvas.addEventListener('keyup',e=>{const key=keyMap[e.key];if(key){e.preventDefault();keys.delete(key);}});canvas.addEventListener('blur',()=>keys.clear());window.addEventListener('blur',()=>{keys.clear();if(game.running){game.running=false;snapshot();gameUI();}});document.addEventListener('visibilitychange',()=>{if(document.hidden&&game.running){game.running=false;keys.clear();snapshot();gameUI();}});
 $$('[data-move]').forEach(b=>{b.onpointerdown=e=>{e.preventDefault();if(game.won)return;if(!game.running){game.running=true;gameUI();}b.setPointerCapture(e.pointerId);keys.add(b.dataset.move);};const release=()=>keys.delete(b.dataset.move);b.onpointerup=release;b.onpointercancel=release;b.onlostpointercapture=release;});
 window.addEventListener('pagehide',snapshot);gameUI();requestAnimationFrame(frame);
document.querySelectorAll('[data-print-page]').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();window.print();}));
})();
