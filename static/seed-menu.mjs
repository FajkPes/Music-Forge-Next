import {t,esc,getLang,onLangChange} from './i18n.mjs';
const $=id=>document.getElementById(id);
export async function initSeedMenu({api,getSettings,getPlayed,applySettings,toast}){
 let library={seeds:[],capacity:50,can_undo:false};
 function render(){
  const cap=library.capacity||50;
  $('saved-seed-count').textContent=`${library.seeds.length}/${cap}`;
  $('seed-library-count').textContent=t('seeds.countSaved',{count:library.seeds.length,capacity:cap});
  $('seed-undo').disabled=!library.can_undo;
  $('seed-save-played').disabled=!getPlayed();
  const locale=getLang();
  const query=$('seed-search').value.toLocaleLowerCase(locale);
  const visible=library.seeds.filter(item=>(item.name+' '+item.settings.seed+' '+item.settings.genre).toLocaleLowerCase(locale).includes(query));
  $('seed-list').innerHTML=visible.length?visible.map(item=>{
   const dur=Math.max(0,Math.floor(Number(item.settings.duration)||0));
   const safeId=esc(item.id);
   return `<div class="saved-seed-row"><button class="saved-seed-load" data-load-seed="${safeId}"><strong>${esc(item.name)}</strong><small>Seed ${esc(item.settings.seed)} · ${esc(item.settings.genre)} · ${Math.floor(dur/60)}:${String(dur%60).padStart(2,'0')} · ${esc(t('seeds.fillForm'))}</small></button><button class="quiet" data-delete-seed="${safeId}" aria-label="${esc(t('seeds.deleteAria',{name:item.name}))}">×</button></div>`;
  }).join(''):`<p class="hint">${esc(query?t('seeds.emptySearch'):t('seeds.emptyList'))}</p>`;
 }
 onLangChange(render);
 async function refresh(){library=await api('/api/seeds');render();}
 async function save(played=false){try{const settings=played?getPlayed():getSettings();if(!settings)return;library=await api('/api/seeds',{settings,name:$('seed-name').value.trim()||settings.title});render();toast(t('seeds.savedToast',{seed:settings.seed}));}catch(error){toast(error.message,true);}}
 $('open-seeds').addEventListener('click',async()=>{try{$('seed-name').value=$('title').value;await refresh();$('seed-library').showModal();}catch(error){toast(error.message,true);}});
 $('close-seeds').addEventListener('click',()=>$('seed-library').close());$('seed-save').addEventListener('click',()=>save());$('seed-save-played').addEventListener('click',()=>save(true));$('seed-search').addEventListener('input',render);
 $('seed-list').addEventListener('click',async event=>{
  const load=event.target.closest('[data-load-seed]'),remove=event.target.closest('[data-delete-seed]');
  if(load){const item=library.seeds.find(s=>s.id===load.dataset.loadSeed);applySettings(structuredClone(item.settings));$('seed-library').close();toast(t('seeds.loadedToast',{seed:item.settings.seed}));}
  if(remove)try{library=await api('/api/seeds/delete',{id:remove.dataset.deleteSeed});render();toast(t('seeds.deletedToast'));}catch(error){toast(error.message,true);}
 });
 $('seed-undo').addEventListener('click',async()=>{try{library=await api('/api/seeds/undo',{});render();}catch(error){toast(error.message,true);}});
 try{await refresh();}catch(error){toast(t('seeds.libraryErrorPrefix',{message:error.message}),true);}
}
