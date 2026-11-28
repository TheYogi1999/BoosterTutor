/* v0.110 — cleanup discards, not a draw cap; real no-maximum-hand-size artifacts. */
const NO_MAX_HAND110=new Set(['Spellbook','Thought Vessel']);
for(const name of NO_MAX_HAND110)REVIEWED_PERMANENTS.add(name);
RELIC_MANA58['Thought Vessel']=1;
const baseVesselLabel110=permanentActivationLabel51;
permanentActivationLabel51=function(p){return p.card.name==='Thought Vessel'?p.tapped?'Tapped · untaps next turn':'Tap · add 1 mana':baseVesselLabel110(p);};
const baseHandEffects110=cardEffects,baseHandPermanent110=permanentEffect;
cardEffects=function(card,...args){return NO_MAX_HAND110.has(card.name)?[]:baseHandEffects110(card,...args);};
permanentEffect=function(card){return NO_MAX_HAND110.has(card.name)?{power:0,toughness:0,keywords:[]}:baseHandPermanent110(card);};
function maximumHandSize110(b=state.battle){
 if(!b)return HAND_SIZE;
 const sources=[...b.permanents,...b.lands,...b.creatures.filter(creatureAlive)];
 return sources.some(p=>/\byou have no maximum hand size\b/i.test(p.card.oracle_text||''))?Infinity:HAND_SIZE;
}
function cleanupBusy110(b){return Boolean(b.resolutionTask||b.choice||b.scry||b.libraryOrder||b.interruption||b.diceRoll||b.enemyCounterWindow||b.enemyCastCheck||b.wardCastWarning||b.librarySearch||jesterPending65(b));}
function cleanupValid110(b,job){return Boolean(b===state.battle&&b.handCleanup110===job&&!job.done&&job.run===state.finishRun59&&job.turn===b.turn&&b.phase!=='complete');}
function clearHandCleanup110(b){const job=b?.handCleanup110;if(!job)return;job.done=true;delete b.handCleanup110;}
function continueHandCleanup110(b,job){
 if(!cleanupValid110(b,job)||job.opened||cleanupBusy110(b))return;
 const excess=Math.max(0,b.hand.length-maximumHandSize110(b));
 if(!excess){clearHandCleanup110(b);job.resume();return;}
 job.opened=true;job.previousPhase=b.phase;b.phase='cleanup';b.priorityCallback=null;b.phaseTicket=(b.phaseTicket||0)+1;
 const hand=[...b.hand];
 const opened=openJesterChoice65({battle:b,handCleanup110:true,title:`Cleanup · discard ${excess}`,instruction:`Choose ${excess} card${excess===1?'':'s'} to discard. Keep 7; your next turn and normal draw follow.`,min:excess,max:excess,confirm:`Discard ${excess} → Next turn`,options:hand.map((card,index)=>({card,handIndex110:index,note:`Hand card ${index+1} · ${Math.ceil(card.cmc||0)} generic mana`})),
  validate:chosen=>cleanupValid110(b,job)&&maximumHandSize110(b)===HAND_SIZE&&b.hand.length===hand.length&&b.hand.every((c,i)=>c===hand[i])&&chosen.length===excess&&new Set(chosen.map(o=>o.handIndex110)).size===excess&&chosen.every(o=>hand[o.handIndex110]===o.card),
  accept:chosen=>{
   if(!cleanupValid110(b,job))return;
   const indices=new Set(chosen.map(o=>o.handIndex110)),discarded=b.hand.filter((_,i)=>indices.has(i));
   b.hand=b.hand.filter((_,i)=>!indices.has(i));b.graveyard.push(...discarded);b.phase=job.previousPhase;
   clearHandCleanup110(b);refreshPermanentEffects();addLog(`Cleanup: discard ${discarded.length} card${discarded.length===1?'':'s'}; keep ${HAND_SIZE}.`);playSfx('select');job.resume();
  }
 });
 if(!opened){job.opened=false;b.phase=job.previousPhase;return;}
 $('#jester-choice-grid').scrollTop=0;$('#jester-choice-grid').scrollLeft=0;
 renderBattle();
}
function beginHandCleanup110(b,resume){
 if(b.handCleanup110)return true;
 if(b.hand.length<=maximumHandSize110(b))return false;
 const job=b.handCleanup110={run:state.finishRun59,turn:b.turn,resume,opened:false,done:false};
 if(jesterPending65(b))afterJesters65(b,()=>continueHandCleanup110(b,job));
 else continueHandCleanup110(b,job);
 return true;
}
const baseHandDetails110=tokenActionDetails47,baseHandWindow110=renderTokenAction47;
tokenActionDetails47=function(p){return p?.card.name==='Thought Vessel'?{effect:'Tap: add 1 floating generic mana. You have no maximum hand size while this artifact is on the battlefield, even while tapped.',cost:'Tap · no mana cost · keep this artifact',action:'Tap → Add 1 mana'}:p?.card.name==='Spellbook'?{effect:'You have no maximum hand size while Spellbook is on the battlefield.',cost:'Passive ability · no activation cost',action:'No activated ability'}:baseHandDetails110(p);};
renderTokenAction47=function(){baseHandWindow110();const p=state.battle?.permanents.find(p=>p.id===state.tokenAction47?.id);if(p?.card.name==='Thought Vessel')$('#token-action-status').textContent=p.tapped?'Tapped. Your hand size is still unlimited.':canActivatePermanent(p)?'Confirm to add 1 floating generic mana. The Vessel stays on the battlefield.':'Finish the pending choice first.';};
const baseHandDescriptions110=effectDescriptions,baseHandSummary110=draftAbilitySummary;
effectDescriptions=function(card){return NO_MAX_HAND110.has(card.name)?[...(card.name==='Thought Vessel'?['Tap: add 1 floating generic mana. Click this artifact to review and confirm; it is not sacrificed.']:[]),'You have no maximum hand size while this artifact is on the battlefield, even while tapped.','Without such a source, choose excess cards to discard down to 7 at normal turn cleanup. Drawing extra cards is allowed.']:baseHandDescriptions110(card);};
draftAbilitySummary=function(card){return NO_MAX_HAND110.has(card.name)?(card.name==='Thought Vessel'?'Tap: add 1 generic mana. No maximum hand size.':'No maximum hand size.'):baseHandSummary110(card);};

function renderCleanupChoice110(){
 const q=visibleJesterChoice65,dialog=$('#jester-choice-dialog'),cleanup=Boolean(q?.handCleanup110);
 dialog.classList.toggle('hand-cleanup110',cleanup);dialog.classList.toggle('upgrade-picker108',cleanup);$('#jester-choice-grid').classList.toggle('upgrade-grid108',cleanup);
 if(!cleanup)return;
 $('#jester-choice-grid').innerHTML=q.options.map((o,i)=>`<button type="button" id="${q.id}-pick-${i}" data-jester-pick65="${i}" class="${q.selected.has(i)?'selected':''}" aria-pressed="${q.selected.has(i)}" aria-label="${escapeHtml(o.card.name)} · hand card ${i+1}"><span class="counter-card-face">${cardFace(o.card)}</span><b>${escapeHtml(o.card.name)}</b><small>${escapeHtml(o.note)}</small></button>`).join('');
}
const baseCleanupChoice110=renderJesterChoice65,baseCleanupCancel110=cancelJesterChoice65;
renderJesterChoice65=function(){const result=baseCleanupChoice110();renderCleanupChoice110();return result;};
cancelJesterChoice65=function(){if(visibleJesterChoice65?.handCleanup110){showActionError('Choose the excess cards to discard before the next turn.');return false;}return baseCleanupCancel110();};
function handLimitDisplay110(){
 const b=state.battle;if(!b)return;
 const max=maximumHandSize110(b),unlimited=max===Infinity,count=$('#hand-count');count.textContent=`${b.hand.length} / ${unlimited?'∞':max} CARDS`;count.title=unlimited?'No maximum hand size while your artifact stays on the battlefield.':'Maximum 7 at turn cleanup. Extra draws are allowed; choose excess cards to discard before the next turn.';count.setAttribute('aria-label',`${b.hand.length} cards in hand; ${unlimited?'no maximum hand size':'maximum 7 at cleanup'}`);
 const cleanup=b.phase==='cleanup';$('#phase-strip').toggleAttribute('data-cleanup110',cleanup);
 if(cleanup){
  for(const li of document.querySelectorAll('#phase-strip li')){li.classList.remove('current');li.removeAttribute('aria-current');}
  let li=$('#phase-strip [data-phase="cleanup"]');if(!li){li=document.createElement('li');li.dataset.phase='cleanup';$('#phase-strip').append(li);}
  li.className='current';li.setAttribute('aria-current','step');li.textContent='Cleanup';li.setAttribute('aria-label','Cleanup: choose excess cards to discard down to 7.');$('#global-phase').textContent='CLEANUP';$('#phase-status').textContent='Choose excess cards to discard down to 7. Your normal draw follows cleanup.';$('#end-turn-button').disabled=true;$('#end-turn-button').textContent='CHOOSE DISCARDS';
 }
}
const baseHandRender110=renderBattle,baseHandScreen110=showScreen;
renderBattle=function(){const result=baseHandRender110();if(typeof document.createElement==='function')handLimitDisplay110();const b=state.battle,job=b?.handCleanup110;if(job&&!job.opened&&!cleanupBusy110(b))continueHandCleanup110(b,job);return result;};
showScreen=function(id){if(id!=='combat-screen')clearHandCleanup110(state.battle);return baseHandScreen110(id);};
