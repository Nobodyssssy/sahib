'use strict';
const widgetJsStart=performance.now();
let widgetOpenId=window.__SAHIB_PANEL_OPEN_ID__||0,widgetFetchMs=0,widgetReportedId=-1;
const widgetReportedPhases=new Set();
function reportPanelPhase(phase,renderStart=performance.now(),openId=widgetOpenId){
 if(openId!==widgetOpenId)return;
 if(widgetReportedId!==openId){widgetReportedId=openId;widgetReportedPhases.clear();}
 if(widgetReportedPhases.has(phase))return;widgetReportedPhases.add(phase);
 const metrics={documentReused:widgetOpenId!==(window.__SAHIB_PANEL_OPEN_ID__||0),jsStartMs:widgetJsStart,cssEndMs:Math.max(0,...performance.getEntriesByType('resource').filter(r=>r.name.includes('.css')).map(r=>r.responseEnd)),stateFetchMs:widgetFetchMs,renderMs:performance.now()-renderStart};
 window.__TAURI__.core.invoke('desktop_panel_phase',{id:widgetOpenId,phase,metrics}).catch(()=>{});
}

/* Linux: the panel takes the Plasma-native look (css/desktop-widget.css, html.lx-panel). */
if(/Linux/.test(navigator.userAgent)&&!/Android/.test(navigator.userAgent))document.documentElement.classList.add('lx-panel');
(async()=>{
 const invoke=window.__TAURI__.core.invoke,el=id=>document.getElementById(id);
 let timerEditing=false,timerKey="",presentationOffset=0,timerFinished=false;
 let widgetActive=!document.hidden,widgetIntervals=[];
 let state=null,remindersKey='',tickKey='',lastHeight=0,refreshTimer,drag=null,ignoreClick=false,movePending=false;
 const families={sahib:['green','tajawal'],aura:['mauve','dm-sans'],dracula:['mauve','inter'],catppuccin:['mauve','manrope'],'rose-pine':['pink','amiri'],'tokyo-night':['blue','cairo']};
 const icons={Fajr:'moon',Sunrise:'sunrise',Dhuhr:'sun',Asr:'cloud',Maghrib:'sunset',Isha:'moon'},action=action=>invoke('desktop_widget_action',{action});
 const icon=name=>{const svg=document.createElementNS('http://www.w3.org/2000/svg','svg'),use=document.createElementNS('http://www.w3.org/2000/svg','use');svg.setAttribute('class','wi');svg.setAttribute('aria-hidden','true');use.setAttribute('href','#wi-'+name);svg.append(use);return svg;};
 const put=(id,value)=>{if(el(id).textContent!==value)el(id).textContent=value;};
 let ackKey=0;
 function currentKey(){const {now,next,day}=moments(),previous=day?.prayers.filter(p=>p.at<=now).at(-1);return previous&&now-previous.at<15*60000?previous.at:next?.at;}
 document.addEventListener('pointerdown',()=>{if(state){ackKey=currentKey();tick();}},true);
 function moments(){const now=Date.now()+presentationOffset,s=state.schedule,days=s.widgetDays||[],markers=(days.length?days.flatMap(d=>d.prayers):s.prayers).sort((a,b)=>a.at-b.at);return {now,next:markers.find(p=>p.at>now),day:days.find(d=>d.start<=now&&d.end>now)};}
 function fit(){
  if(!state||document.body.dataset.mode==='taskbar'&&!state.widgetExpanded)return;
  const measure=()=>{const card=el('widget'),style=getComputedStyle(card),children=[...card.children].filter(child=>getComputedStyle(child).display!=='none');const height=Math.ceil(children.reduce((sum,child)=>sum+child.getBoundingClientRect().height,0)+parseFloat(style.paddingTop)+parseFloat(style.paddingBottom)+parseFloat(style.rowGap)*(children.length-1)+16);if(Math.abs(height-lastHeight)>=2){lastHeight=height;invoke('desktop_widget_size',{height}).catch(console.error);}};if(document.hidden)measure();else requestAnimationFrame(measure);
 }
 /* Same rule as formatCountdownDisplay (js/prayer.js) and countdown.rs: seconds round up, HH:MM(:SS) from 10 min,
    m:ss below, then Ns, so the last minute never reads 00:00 when seconds are hidden. */
 function leftText(ms,showSeconds){
  const pad=n=>String(n).padStart(2,'0'),secs=Math.ceil(ms/1000);
  if(secs<=0)return state.schedule.language==='ar'?'الآن':'Now';
  if(secs>=600)return pad(Math.floor(secs/3600))+':'+pad(Math.floor(secs%3600/60))+(showSeconds?':'+pad(secs%60):'');
  return secs>=60?Math.floor(secs/60)+':'+pad(secs%60):secs+'s';
 }
 function tick(){
  if(!state)return;const {now,next,day}=moments(),key=[next?.at,day?.start,state.schedule.validUntil<now].join(':');
  if(key!==tickKey){tickKey=key;renderContent();return;}
  renderTimerTick();
  const value=next?leftText(next.at-now,state.prefs.widgetShowSeconds!==false):'—';
  put('widget-countdown',value);put('compact-countdown',value);el('widget-countdown').setAttribute('aria-label',value+(state.schedule.language==='ar'?' متبقي':' remaining'));
  const previous=day?.prayers.filter(p=>p.at<=now).at(-1),progress=previous&&next?Math.max(0,Math.min(1,(now-previous.at)/(next.at-previous.at))):0;el('widget-compact').style.setProperty('--prayer-progress',String(Math.floor(progress*1000)/1000));
  const ar=state.schedule.language==='ar',since=previous?Math.floor((now-previous.at)/60000):-1,entered=!!previous&&since>=0&&since<15,soonNow=!entered&&!!next&&next.at-now<=state.prefs.widgetWarningMinutes*60000,awq=state.prefs.widgetStyle==='awqat';
  const agoLabel=entered?(ar?previous.nameAr:previous.name)+(ar?' · منذ '+since+' د':' · '+since+' min ago'):'';
  put('widget-label',entered?agoLabel:next?.name==='Sunrise'?(ar?'التالي · الشروق':'Next · Sunrise'):(ar?'الصلاة القادمة':'Next prayer'));
  if(awq){const secs=entered?Math.floor((now-previous.at)/1000):0,since3=[Math.floor(secs/3600),Math.floor(secs/60)%60,secs%60].slice(0,state.prefs.widgetShowSeconds===false?2:3).map(v=>String(v).padStart(2,'0')).join(':');
   put('compact-name',entered?(ar?previous.nameAr:previous.name):next?(ar?next.nameAr:next.name):(ar?'صاحب':'Sahib'));put('compact-clock',entered?previous.clock:next?.clock||'—');put('compact-label',entered?(ar?'منذ':'Since'):(ar?'بعد':'After'));put('compact-countdown',entered?'+'+since3:value);}
  else put('compact-label',entered?agoLabel:(ar?'المتبقي':'Remaining'));
  const curKey=entered?previous.at:next?.at,blink=state.prefs.widgetBlink!==false&&soonNow&&next.at-now<=(state.prefs.widgetBlinkMinutes??3)*60000&&ackKey!==curKey,mood=entered?'entered':soonNow?'soon':'idle';
  document.body.dataset.entered=String(entered);document.body.dataset.state=mood;document.body.dataset.blink=String(blink);
  const soon=String(soonNow);if(document.body.dataset.soon!==soon)document.body.dataset.soon=soon;
 }
 function renderContent(){
  if(!state)return;const {schedule:s,prefs:p}=state,ar=s.language==='ar',text=(en,arabic)=>ar?arabic:en,{now,next,day}=moments();
  const root=document.documentElement,theme=s.theme||{},family=p.widgetTheme==='app'?(theme.family||'sahib'):families[p.widgetTheme]?p.widgetTheme:'sahib';
  document.body.dataset.style=p.widgetStyle||'landmark';
  renderTimer();
  root.lang=ar?'ar':'en';root.dir=ar?'rtl':'ltr';root.dataset.theme=family;root.dataset.appearance=p.widgetTheme;root.dataset.mode=p.widgetTheme==='windows'?(state.systemLight?'light':'dark'):(theme.mode||'light');root.dataset.accent=p.widgetTheme==='app'?(theme.accent||'green'):families[family][0];root.dataset.font=p.widgetTheme==='windows'?'system':p.widgetTheme==='app'?(theme.font||'tajawal'):families[family][1];
  root.style.cssText='';
  if(p.widgetTheme==='app')for(const [key,value]of Object.entries(theme))if(key.startsWith('--'))root.style.setProperty(key,value);
  if(p.widgetTheme==='app')for(const [key,source]of Object.entries({surface:'--surface',soft:'--surface-2',text:'--text',muted:'--text-muted',line:'--border',accent:'--accent'}))if(theme[source])root.style.setProperty('--widget-'+key,theme[source]);
  root.style.setProperty('--widget-frame-opacity',p.widgetOpacity);
  document.body.dataset.mode=state.view?.effectiveMode||p.widgetMode;document.body.dataset.expanded=String(state.widgetExpanded);
  document.body.dataset.period=({Fajr:'night',Sunrise:'dawn',Dhuhr:'morning',Asr:'afternoon',Maghrib:'sunset',Isha:'evening'})[next?.name]||'night';
  const name=next?(ar?next.nameAr:next.name):text('Sahib','صاحب'),clock=next?.clock||'—';
  for(const id of ['widget-name','compact-name'])put(id,name);for(const id of ['widget-clock','compact-clock'])put(id,clock);
  put('widget-label',next?.name==='Sunrise'?text('Next · Sunrise','التالي · الشروق'):text('Next prayer','الصلاة القادمة'));
  put('practice-heading',text('Today’s practice','ورد اليوم'));put('practice-all',text('View all →','عرض الكل ←'));put('compact-label',text('Remaining','المتبقي'));
  put('widget-location',s.location||text('Choose your location in Sahib','اختر موقعك في صاحب'));
  put('widget-date',day?.label||'');put('widget-hijri',day?.hijri||'');
  put('widget-status',state.view?.fallback?text('No taskbar space · floating','لا مساحة في الشريط · عائمة'):s.validUntil<now?text('Open Sahib to refresh','افتح صاحب للتحديث'):text('Local prayer timetable','مواقيت الصلاة المحلية'));
  el('widget-status').dataset.warning=String(!!state.view?.fallback||s.validUntil<now);
  const timetable=next&&day?.prayers.every(p=>p.at<next.at)?(s.widgetDays||[]).find(d=>d.prayers.some(p=>p.at===next.at)):day;
  el('timetable-date').hidden=!timetable||timetable===day;put('timetable-date',timetable&&timetable!==day?text('Upcoming · ','القادم · ')+timetable.label:'');
  el('widget-timetable').replaceChildren();for(const prayer of timetable?.prayers||[]){const row=document.createElement('div');row.className='prayer-row'+(prayer.at<=now?' passed':'')+(prayer.at===next?.at?' next':'');const label=document.createElement('span'),time=document.createElement('time');label.append(icon(icons[prayer.name]||'clock'),document.createTextNode(ar?prayer.nameAr:prayer.name));time.textContent=prayer.clock;if(prayer.name==='Sunrise'){row.classList.add('sunrise');row.title=text('Sunrise · time marker, not an obligatory prayer','الشروق · علامة زمنية وليست صلاة مفروضة');row.setAttribute('role','group');row.setAttribute('aria-label',row.title+' · '+prayer.clock);const kind=document.createElement('small');kind.textContent=text('Marker','علامة');label.append(kind);}if(prayer.at===next?.at)row.setAttribute('aria-current','true');row.append(label,time);el('widget-timetable').append(row);}
  if(/Linux/.test(navigator.userAgent)&&!/Android/.test(navigator.userAgent)){const floats=el('practice-floats'),a=state.adhkar||{},part=x=>x&&x.total?(x.done>=x.total?'✓ ':'')+x.done+' / '+x.total:'—';floats.hidden=false;
   const rows={'adhkar:sabah':[text('Morning','الصباح'),a.morning],'adhkar:masaa':[text('Evening','المساء'),a.evening],'tasbih':[text('Tasbih','التسبيح'),null]};
   for(const b of floats.children){const [label,prog]=rows[b.dataset.float];b.firstChild.textContent=label;b.lastChild.textContent=prog?part(prog):text('Counter','العدّاد');b.lastChild.dataset.done=String(!!prog&&prog.total>0&&prog.done>=prog.total);b.title=text('Open in a floating window','فتح في نافذة عائمة');}}
  const reminders=p.widgetReminders?(day?.reminders||[]):[],key=JSON.stringify([s.language,reminders]);
  if(key!==remindersKey){remindersKey=key;el('widget-reminders').replaceChildren();
   for(const reminder of reminders.slice(0,3)){const button=document.createElement('button');button.className='widget-reminder';const title=document.createElement('strong'),detail=document.createElement('small');title.textContent=reminder.title;detail.textContent=reminder.detail;const copy=document.createElement('span');copy.className='reminder-copy';copy.append(title,detail);button.append(icon('calendar'),copy,icon('chevron'));button.onclick=()=>action('practice');el('widget-reminders').append(button);}
   if(!reminders.length){const empty=document.createElement('span');empty.className='widget-empty';empty.textContent=text('Your day, with a little more intention.','يومك بذكر ونيّة.');el('widget-reminders').append(empty);}
  }
  put('widget-details-label',text('Full timetable','مواقيت الصلاة'));put('widget-open-label',text('Open Sahib','فتح صاحب'));put('widget-settings-label',text('Settings','الإعدادات'));el('widget-stop').dataset.playing=String(state.audioPlaying);
  for(const [id,en,arabic]of [['widget-compact','Open timetable · drag to position','افتح المواقيت · اسحب لتحديد الموضع'],['widget-settings','Widget settings','إعدادات الأداة'],['widget-open','Open Sahib','فتح صاحب'],['widget-stop','Stop audio','إيقاف الصوت'],['widget-close',p.widgetMode==='taskbar'?'Collapse panel':'Hide widget',p.widgetMode==='taskbar'?'طيّ اللوحة':'إخفاء الأداة'],['widget-refresh','Refresh prayer times','تحديث المواقيت']]){el(id).title=text(en,arabic);el(id).setAttribute('aria-label',text(en,arabic));}
  for(const [target,source]of [['widget-open-top','widget-open'],['widget-settings-footer','widget-settings']]){el(target).title=el(source).title;el(target).setAttribute('aria-label',el(source).getAttribute('aria-label'));}
  el('widget-compact').setAttribute('aria-expanded',String(state.widgetExpanded));tickKey=[next?.at,day?.start,s.validUntil<now].join(':');tick();fit();
 }
 function renderTimerTick(){
  const t=state.timer||{},seconds=t.deadline?Math.max(0,Math.ceil((t.deadline-Date.now())/1000)):t.finished?0:(timerEditing?Number(el('timer-minutes').value)*60:(t.seconds||300));
  put('timer-countdown',[Math.floor(seconds/60),seconds%60].map(v=>String(v).padStart(2,'0')).join(':'));
 }
 function renderTimer(){
  const t=state.timer||{},ar=state.schedule.language==='ar',text=(en,arabic)=>ar?arabic:en;
  for(const [id,en,arabic]of [['timer-heading','Dhikr / reading timer','مؤقت الذكر والقراءة'],['timer-duration-label','Minutes','دقائق'],['timer-repeat-label','Repeat every interval','التكرار بعد كل مدة'],['timer-focus-label','Focus · allow prayer Adhan only','تركيز · السماح بأذان الصلاة فقط'],['timer-focus-note','Silences other Sahib reminders during the timer. Windows and other apps are unchanged.','يكتم تذكيرات صاحب الأخرى أثناء المؤقت فقط. لا يغيّر إعدادات ويندوز أو التطبيقات الأخرى.'],['timer-finished','Session finished','انتهت الجلسة'],['timer-start','Start / change time','بدء / تغيير المدة'],['timer-restart','Restart','إعادة التشغيل'],['timer-stop','Stop','إيقاف']])put(id,text(en,arabic));
  el('timer-minutes').setAttribute('aria-label',text('Timer duration in minutes','مدة المؤقت بالدقائق'));
  el('widget-timer-open').title=text('Session timer','مؤقت الجلسة');el('widget-timer-open').setAttribute('aria-label',el('widget-timer-open').title);
  el('timer-finished').hidden=!t.finished;timerFinished=!!t.finished;
  const key=JSON.stringify([t.seconds,t.repeat,t.focus]);
  if(key!==timerKey&&!timerEditing){timerKey=key;el('timer-minutes').value=Math.max(1,Math.round((t.seconds||300)/60));el('timer-repeat').checked=!!t.repeat;el('timer-focus').checked=!!t.focus;}
  document.querySelectorAll('[data-timer-minutes]').forEach(b=>b.textContent=b.dataset.timerMinutes+text(' min',' د'));
  el('timer-restart').disabled=!t.seconds;el('timer-stop').disabled=!t.deadline&&!t.finished;
  el('timer-sound').value=state.prefs.timerSound||'timer-gentle';
  el('timer-volume').value=Math.round((state.prefs.timerVolume??0.35)*100);
  el('timer-volume-value').textContent=el('timer-volume').value+'%';
  el('timer-custom-row').hidden=el('timer-sound').value!=='local-timer';
  put('timer-sound-label',text('Timer sound','صوت المؤقت'));put('timer-volume-label',text('Volume','مستوى الصوت'));
  put('timer-custom-label',text('Import WAV, MP3 or OGG · up to 20 MB','استيراد WAV أو MP3 أو OGG · حتى 20 م.ب'));
  const sounds=[['Gentle Chime · recommended','رنين لطيف · موصى به'],['Soft Bell','جرس هادئ'],['Wooden Tap','نقرة خشبية'],['Digital Beep','تنبيه رقمي'],['Silent','صامت'],['Custom Sound','صوت مخصص']];
  [...el('timer-sound').options].forEach((o,i)=>o.textContent=text(...sounds[i]));
  renderTimerTick();
 }
 async function saveTimerAudio(){
  try{await invoke('desktop_timer_audio',{sound:el('timer-sound').value,volume:Number(el('timer-volume').value)/100});await refresh();}
  catch(error){expandTimer(true);el('timer-finished').hidden=false;el('timer-finished').textContent=String(error);}
 }
 el('timer-sound').onchange=()=>{el('timer-custom-row').hidden=el('timer-sound').value!=='local-timer';saveTimerAudio();};
 el('timer-volume').oninput=()=>el('timer-volume-value').textContent=el('timer-volume').value+'%';
 el('timer-volume').onchange=saveTimerAudio;
 el('timer-custom').onchange=async event=>{
  const file=event.target.files[0];if(!file)return;
  try{
   if(file.size>20*1024*1024 || !/\.(wav|mp3|ogg)$/i.test(file.name))throw Error('Choose WAV, MP3 or OGG, up to 20 MB');
   const encoded=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result.split(',')[1]);r.onerror=reject;r.readAsDataURL(file);});
   await invoke('desktop_save_audio',{kind:'timer',encoded});await saveTimerAudio();
  }catch(error){expandTimer(true);el('timer-finished').hidden=false;el('timer-finished').textContent=String(error);}
 };
 async function timerAction(action){
  const minutes=Number(el('timer-minutes').value);
  if(action==='start'&&(!Number.isFinite(minutes)||minutes<1||minutes>1440)){expandTimer(true);el('timer-minutes').reportValidity();return;}
  try{await invoke('desktop_timer',{action,seconds:Math.round(minutes*60),repeat:el('timer-repeat').checked,focus:el('timer-focus').checked});timerEditing=false;timerKey='';await refresh();}catch(e){expandTimer(true);el('timer-finished').hidden=false;el('timer-finished').textContent=String(e);}
 }
 for(const field of ['timer-minutes','timer-repeat','timer-focus'])el(field).addEventListener('input',()=>{timerEditing=true;});
 function expandTimer(expanded){el('timer-controls').hidden=!expanded;el('timer-toggle').setAttribute('aria-expanded',String(expanded));put('timer-chevron',expanded?'⌃':'⌄');fit();}
 el('timer-toggle').onclick=()=>expandTimer(el('timer-controls').hidden);
 el('practice-all').onclick=()=>action('practice');for(const b of el('practice-floats').children)b.onclick=()=>invoke('desktop_open_float',{kind:b.dataset.float}).catch(console.error);
 el('widget-timer-open').onclick=()=>{expandTimer(true);el('widget-timer').scrollIntoView({block:'nearest'});el('timer-minutes').focus();};
 for(const action of ['start','restart','stop'])el('timer-'+action).onclick=()=>timerAction(action);
 document.querySelectorAll('[data-timer-minutes]').forEach(b=>b.onclick=()=>{timerEditing=true;el('timer-minutes').value=b.dataset.timerMinutes;put('timer-countdown',String(b.dataset.timerMinutes).padStart(2,'0')+':00');});
 async function refresh(){const start=performance.now();const snapshot=await invoke('desktop_widget_state');if((snapshot.panelOpenId||0)<widgetOpenId)return;state=snapshot;presentationOffset=snapshot.presentationNow?Math.round((snapshot.presentationNow-Date.now())/1000)*1000:0;widgetOpenId=state.panelOpenId||widgetOpenId;widgetFetchMs=performance.now()-start;const render=performance.now();renderContent();reportPanelPhase('hydratedMs',render);const openId=widgetOpenId;requestAnimationFrame(()=>requestAnimationFrame(()=>reportPanelPhase('paintedMs',render,openId)));}
 function queueRefresh(){if(!widgetActive)return;clearTimeout(refreshTimer);refreshTimer=setTimeout(()=>refresh().catch(console.error),0);}
 el('widget-open-top').onclick=()=>invoke('desktop_show_main');el('widget-settings-footer').onclick=()=>action('settings');
 el('widget-open').onclick=()=>invoke('desktop_show_main');el('widget-stop').onclick=()=>invoke('desktop_stop_audio').then(()=>setTimeout(queueRefresh,100));el('widget-close').onclick=()=>state?.prefs.widgetMode==='taskbar'?action('collapse'):invoke('desktop_hide_widget');el('widget-settings').onclick=()=>action('settings');el('widget-details').onclick=()=>action('timetable');el('widget-compact').onclick=()=>{if(ignoreClick){ignoreClick=false;return;}action('toggle');};el('widget-refresh').onclick=()=>action('refresh');
 const compact=el('widget-compact');
 compact.addEventListener('pointerdown',event=>{if(event.button!==0)return;drag={x:event.screenX};ignoreClick=false;compact.setPointerCapture(event.pointerId);invoke('desktop_widget_drag',{phase:'start'}).catch(console.error);});
 compact.addEventListener('pointermove',event=>{if(!drag||Math.abs(event.screenX-drag.x)<4&&!ignoreClick)return;ignoreClick=true;document.body.dataset.dragging='true';if(!movePending){movePending=true;setTimeout(()=>{movePending=false;if(drag)invoke('desktop_widget_drag',{phase:'move'}).catch(console.error);},40);}});
 compact.addEventListener('pointerup',()=>{if(!drag)return;drag=null;document.body.dataset.dragging='false';invoke('desktop_widget_drag',{phase:ignoreClick?'end':'cancel'}).catch(console.error);});
 compact.addEventListener('pointercancel',()=>{drag=null;document.body.dataset.dragging='false';invoke('desktop_widget_drag',{phase:'cancel'}).catch(console.error);});
 document.querySelector('header').addEventListener('mousedown',event=>{if(document.body.dataset.mode!=='taskbar'&&event.button===0&&!event.target.closest('button'))window.__TAURI__.window.getCurrentWindow().startDragging();});
 document.addEventListener('keydown',event=>{if(event.key==='Escape')action('collapse');});
 new ResizeObserver(fit).observe(el('widget'));
 function activate(active){
  widgetActive=active;widgetIntervals.forEach(clearInterval);widgetIntervals=[];clearTimeout(refreshTimer);
  if(active){tick();widgetIntervals=[setInterval(tick,1000),setInterval(queueRefresh,30000),setInterval(()=>{if(state?.audioPlaying)queueRefresh();},2000)];}
 }
 function paintSnapshot(snapshot){widgetFetchMs=0;state=snapshot;presentationOffset=snapshot.presentationNow?Math.round((snapshot.presentationNow-Date.now())/1000)*1000:0;widgetOpenId=state.panelOpenId||widgetOpenId;const render=performance.now();renderContent();reportPanelPhase('hydratedMs',render);const openId=widgetOpenId;requestAnimationFrame(()=>requestAnimationFrame(()=>reportPanelPhase('paintedMs',render,openId)));}
 if(window.__SAHIB_WIDGET_BOOTSTRAP__){paintSnapshot(window.__SAHIB_WIDGET_BOOTSTRAP__);delete window.__SAHIB_WIDGET_BOOTSTRAP__;}
 await Promise.all([
  window.__TAURI__.event.listen('sahib:desktop-state',queueRefresh),
  window.__TAURI__.event.listen('sahib:desktop-alert',()=>{if(widgetActive)setTimeout(queueRefresh,400);}),
  window.__TAURI__.event.listen('sahib:panel-hidden',()=>activate(false)),
  window.__TAURI__.event.listen('sahib:panel-open',event=>{widgetOpenId=event.payload.id;activate(true);paintSnapshot(event.payload.state);queueRefresh();})
 ]);
 document.addEventListener('visibilitychange',()=>{activate(!document.hidden);if(!document.hidden)queueRefresh();});
 if(!state)await refresh();else if(!document.hidden)queueRefresh();
 activate(!document.hidden);reportPanelPhase('readyMs');
})().catch(console.error);
