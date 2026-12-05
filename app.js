const $=id=>document.getElementById(id);
const storeKey='rep_data_v2';
const defaultData={projects:[],tasks:[],reports:[],stock:[],machines:[],smartPlans:[],boqItems:[],crossSections:[],crossSectionFactors:{swell:0,shrink:0},roadMasterPoints:[],qualityRecords:[],ncrRecords:[],priceAnalyses:[],paymentCertificates:[],materialUsage:[],interlockJobs:[],quality:{},hse:{},adsClient:''};
let data=loadData();
function loadData(){try{return {...defaultData,...JSON.parse(localStorage.getItem(storeKey)||'{}')}}catch(e){return {...defaultData}}}
function saveData(){localStorage.setItem(storeKey,JSON.stringify(data));}
function toast(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2300)}
function num(id){const v=Number($(id)?.value);return Number.isFinite(v)?v:NaN}
function validPositive(ids){for(const id of ids){const v=num(id);if(!Number.isFinite(v)||v<0){toast('راجع القيم المدخلة؛ يجب أن تكون أرقاماً غير سالبة.');return false}}return true}
function fmt(n,d=2){return Number(n).toLocaleString('en-US',{maximumFractionDigits:d,minimumFractionDigits:0})}
function out(id,s){$(id).textContent=s}
function go(page){document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id===page));document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.page===page));window.scrollTo({top:0,behavior:'smooth'})}
document.addEventListener('click',e=>{const p=e.target.closest('[data-page]');if(p)go(p.dataset.page);const g=e.target.closest('[data-go]');if(g)go(g.dataset.go)});
$('asphaltBtn').onclick=()=>{if(!validPositive(['aLen','aWid','aThk','aDen','aWaste','aTruck']))return;const area=num('aLen')*num('aWid'),vol=area*num('aThk')/100,mass=vol*num('aDen'),gross=mass*(1+num('aWaste')/100),trucks=num('aTruck')>0?Math.ceil(gross/num('aTruck')):null;out('asphaltResult',`المساحة: ${fmt(area)} م²\nالحجم الهندسي: ${fmt(vol)} م³\nالوزن النظري: ${fmt(mass)} طن\nالكمية بعد الهالك: ${fmt(gross)} طن${trucks?`\nعدد حمولات النقل (${fmt(num('aTruck'))} طن): ${trucks} حمولة`:''}\nملاحظة: الكثافة والهالك يؤخذان من تصميم الخلطة وواقع الموقع.`)};
$('sprayBtn').onclick=()=>{if(!validPositive(['sArea','sRate','sWaste']))return;out('sprayResult',`الكمية: ${fmt(num('sArea')*num('sRate')*(1+num('sWaste')/100))} لتر`)};
$('volumeBtn').onclick=()=>{if(!validPositive(['vLen','vWid','vThk']))return;out('volumeResult',`المساحة: ${fmt(num('vLen')*num('vWid'))} م²\\nالحجم: ${fmt(num('vLen')*num('vWid')*num('vThk'))} م³`)};
$('earthBtn').onclick=()=>{if(!validPositive(['eA1','eA2','eDist']))return;const a1=num('eA1'),a2=num('eA2'),L=num('eDist'),avg=(a1+a2)/2*L,midRaw=$('eAm').value.trim(),mid=midRaw===''?null:Number(midRaw);if(mid!==null&&(!Number.isFinite(mid)||mid<0)){toast('مساحة القطاع الأوسط يجب أن تكون رقماً غير سالب');return}const prism=mid===null?null:L/6*(a1+4*mid+a2);out('earthResult',`طريقة متوسط المساحتين: ${fmt(avg)} م³${prism!==null?`\nطريقة سيمبسون (القطاع الأوسط): ${fmt(prism)} م³\nالفرق بين الطريقتين: ${fmt(prism-avg)} م³`:''}\nتنبيه: استخدم طريقة القياس المعتمدة بالمواصفات، وافصل الحفر عن الردم ومناطق المواد المختلفة.`)};
$('layerBtn').onclick=()=>{if(!validPositive(['lLen','lWid','lThk','lFactor','lDen','lWaste','lTruck'])||num('lFactor')<=0||num('lTruck')<=0)return;const area=num('lLen')*num('lWid'),comp=area*num('lThk')/100,loose=comp*num('lFactor'),baseMass=comp*num('lDen'),mass=baseMass*(1+num('lWaste')/100),loads=Math.ceil(mass/num('lTruck'));out('layerResult',`المساحة: ${fmt(area)} م²\nالحجم بعد الدمك: ${fmt(comp)} م³\nالحجم المفكك التقديري: ${fmt(loose)} م³\nالوزن النظري: ${fmt(baseMass)} طن\nالكمية مع الهالك: ${fmt(mass)} طن\nعدد حمولات القلاب: ${loads} حمولة\nملاحظة: معامل التحويل والكثافة والهالك تُضبط من نتائج المصدر والاختبارات الفعلية.`)};
$('concreteBtn').onclick=()=>{if(!validPositive(['bLen','bWid','bThk','bWaste']))return;const volume=num('bLen')*num('bWid')*num('bThk')/100,withWaste=volume*(1+num('bWaste')/100);out('concreteResult',`الحجم الصافي: ${fmt(volume)} م³\nالكمية بعد الهالك: ${fmt(withWaste)} م³\nراجع أبعاد القطاع الفعلية وخصومات الفتحات وفواصل الصب.`)};
$('curbBtn').onclick=()=>{if(!validPositive(['cLen','cWaste'])||!Number.isFinite(num('cUnit'))||num('cUnit')<=0){toast('طول الوحدة يجب أن يكون أكبر من صفر');return}out('curbResult',`العدد قبل الهالك: ${fmt(num('cLen')/num('cUnit'),0)}\\nالعدد بعد الهالك: ${fmt(Math.ceil(num('cLen')/num('cUnit')*(1+num('cWaste')/100)),0)} بردورة`)};
$('markBtn').onclick=()=>{if(!validPositive(['mLen','mWid','mRate']))return;out('markResult',`المساحة: ${fmt(num('mLen')*num('mWid'))} م²\\nكمية الدهان: ${fmt(num('mLen')*num('mWid')*num('mRate'))} كجم`)};
$('gradeBtn').onclick=()=>{if(!validPositive(['gDist'])||!Number.isFinite(num('gZ1'))||!Number.isFinite(num('gZ2'))||num('gDist')===0)return;const diff=num('gZ2')-num('gZ1');out('gradeResult',`فرق المنسوب: ${fmt(diff,3)} م\\nالميل: ${fmt(diff/num('gDist')*100,3)} %`)};
$('crossBtn').onclick=()=>{if(!validPositive(['crossH'])||!Number.isFinite(num('crossW'))||num('crossW')<=0)return;out('crossResult',`الميل العرضي: ${fmt(num('crossH')/100/num('crossW')*100,3)} %`)};
$('coordBtn').onclick=()=>{const dx=num('x2')-num('x1'),dy=num('y2')-num('y1');if(![dx,dy].every(Number.isFinite))return;out('coordResult',`المسافة: ${fmt(Math.hypot(dx,dy))} م\\nزاوية الاتجاه من محور X: ${fmt((Math.atan2(dy,dx)*180/Math.PI+360)%360)}°`)};
$('curveBtn').onclick=()=>{const r=num('curveR'),d=num('curveD');if(!Number.isFinite(r)||!Number.isFinite(d)||r<=0||d<=0||d>=180){toast('أدخل نصف قطر موجباً وزاوية بين 0 و180');return}const rad=d*Math.PI/180;out('curveResult',`طول المنحنى L: ${fmt(r*rad)} م\\nطول المماس T: ${fmt(r*Math.tan(rad/2))} م\\nطول الوتر الطويل: ${fmt(2*r*Math.sin(rad/2))} م\\nالإزاحة الخارجية E: ${fmt(r*(1/Math.cos(rad/2)-1))} م`)};
$('prodBtn').onclick=()=>{if(!validPositive(['pCap','pCycle','pEff','pHours','pCount'])||num('pCycle')<=0)return;const rate=num('pCap')*60/num('pCycle')*num('pEff')/100*num('pCount');out('prodResult',`الإنتاجية بالساعة: ${fmt(rate)} وحدة/ساعة\\nإنتاجية الوردية: ${fmt(rate*num('pHours'))} وحدة/وردية`)};
$('trucksBtn').onclick=()=>{if(!validPositive(['paverRate','truckCap','truckCycle','truckEff'])||num('truckCap')<=0||num('truckCycle')<=0||num('truckEff')<=0)return;const capacity=num('truckCap')*60/num('truckCycle')*num('truckEff')/100;out('trucksResult',`إنتاجية القلاب الواحد: ${fmt(capacity)} طن/ساعة\\nالعدد النظري المطلوب: ${Math.ceil(num('paverRate')/capacity)} قلاب`)};
$('profitBtn').onclick=()=>{if(!validPositive(['fRevenue','fMaterials','fLabor','fEquip','fOther']))return;const cost=num('fMaterials')+num('fLabor')+num('fEquip')+num('fOther'),profit=num('fRevenue')-cost;out('profitResult',`إجمالي التكلفة: ${fmt(cost)}\\nصافي الربح/الخسارة: ${fmt(profit)}\\nهامش الربح: ${num('fRevenue')?fmt(profit/num('fRevenue')*100):0}%`)};
$('claimBtn').onclick=()=>{if(!validPositive(['contractVal','completePct','previousVal','deductPct'])||num('completePct')>100||num('deductPct')>100)return;const earned=num('contractVal')*num('completePct')/100,net=(earned-num('previousVal'))*(1-num('deductPct')/100);out('claimResult',`قيمة الأعمال حتى تاريخه: ${fmt(earned)}\\nقيمة المستخلص الحالي بعد السابق والاستقطاعات: ${fmt(net)}`)};
const qualityItems=['مراجعة الرسومات والمناسيب المعتمدة','التأكد من صلاحية المواد وشهادات المصدر','مراجعة السمك والعرض والمناسيب','اختبار الدمك والكثافة طبقاً للمواصفات','مراجعة الميول العرضية والطولية','توثيق نتائج الاختبارات ومحاضر الاستلام'];
const hseItems=['توافر مهمات الوقاية الشخصية','تأمين منطقة العمل والتحويلات المرورية','فحص المعدات قبل التشغيل','توافر اللوحات والتحذيرات والإضاءة','تحديد مسارات حركة المعدات والأفراد','توافر الإسعافات الأولية وخطة الطوارئ'];
function buildChecks(container,items,key,bar,textId){const el=$(container);el.innerHTML='';items.forEach((s,i)=>{const l=document.createElement('label');l.className='check';const c=document.createElement('input');c.type='checkbox';c.checked=!!data[key][i];c.onchange=()=>{data[key][i]=c.checked;saveData();update()};l.append(c,document.createTextNode(s));el.append(l)});function update(){const n=el.querySelectorAll('input:checked').length,p=Math.round(n/items.length*100);$(bar).style.width=p+'%';$(textId).textContent=`${p}% مكتمل (${n}/${items.length})`}update()}
function refreshChecks(){buildChecks('qualityChecks',qualityItems,'quality','qualityBar','qualityText');buildChecks('hseChecks',hseItems,'hse','hseBar','hseText')}
$('resetQuality').onclick=()=>{data.quality={};data.hse={};saveData();refreshChecks();toast('تمت إعادة ضبط قوائم الفحص')};
function renderProjects(){$('projectList').innerHTML=data.projects.length?'':'لا توجد مشروعات بعد.';data.projects.forEach((p,i)=>{const d=document.createElement('div');d.className='list-item';d.innerHTML=`<span><b>${escapeHtml(p.name)}</b><small>${escapeHtml(p.location||'')} · ${escapeHtml(p.contractor||'')}</small></span><button data-delete-project="${i}">حذف</button>`;$('projectList').append(d)});$('projectCount').textContent=data.projects.length}
$('addProject').onclick=()=>{const name=$('prName').value.trim();if(!name){toast('اكتب اسم المشروع أولاً');return}data.projects.push({name,location:$('prLocation').value,contractor:$('prContractor').value,start:$('prStart').value,end:$('prEnd').value});saveData();renderProjects();$('prName').value='';toast('تم حفظ المشروع')};
function renderTasks(){$('taskList').innerHTML=data.tasks.length?'':'لا توجد مهام مسجلة.';data.tasks.forEach((t,i)=>{const d=document.createElement('div');d.className='list-item';d.innerHTML=`<span>${escapeHtml(t.name)}<small>${escapeHtml(t.date||'بدون تاريخ')} · ${escapeHtml(t.project||'')}</small></span><button data-delete-task="${i}">تم / حذف</button>`;$('taskList').append(d)})}
$('addTask').onclick=()=>{const name=$('taskName').value.trim();if(!name){toast('اكتب وصف المهمة');return}data.tasks.push({name,date:$('taskDate').value,project:$('taskProject').value});saveData();renderTasks();$('taskName').value='';toast('تمت إضافة المهمة')};
function renderReports(){$('reportList').innerHTML=data.reports.length?'':'لا توجد تقارير محفوظة.';data.reports.forEach((r,i)=>{const d=document.createElement('div');d.className='list-item';d.innerHTML=`<span><b>${escapeHtml(r.project||'تقرير موقع')}</b><small>${escapeHtml(r.date||'')} · ${escapeHtml(r.weather||'')}</small></span><button data-delete-report="${i}">حذف</button>`;$('reportList').append(d)});$('reportCount').textContent=data.reports.length}
$('saveReport').onclick=()=>{if(!$('dProject').value.trim()){toast('اكتب اسم المشروع');return}data.reports.unshift({project:$('dProject').value,date:$('dDate').value,weather:$('dWeather').value,workers:$('dWorkers').value,machines:$('dMachines').value,work:$('dWork').value,notes:$('dNotes').value});saveData();renderReports();toast('تم حفظ التقرير اليومي')};
$('printReport').onclick=()=>{const content=`<h1>التقرير اليومي للموقع</h1><p>المشروع: ${escapeHtml($('dProject').value)}</p><p>التاريخ: ${escapeHtml($('dDate').value)}</p><p>الطقس: ${escapeHtml($('dWeather').value)}</p><p>العمالة: ${escapeHtml($('dWorkers').value)} · المعدات: ${escapeHtml($('dMachines').value)}</p><h3>الأعمال المنفذة</h3><p>${escapeHtml($('dWork').value).replaceAll('\\n','<br>')}</p><h3>الملاحظات</h3><p>${escapeHtml($('dNotes').value).replaceAll('\\n','<br>')}</p>`;const w=window.open('','_blank');if(!w){toast('اسمح بفتح نافذة الطباعة');return}w.document.write(`<html dir="rtl"><meta charset="utf-8"><title>تقرير الموقع</title><body style="font-family:Arial;padding:30px">${content}<script>window.print()<\/script></body></html>`);w.document.close()};
function renderStock(){const totals={};data.stock.forEach(x=>{totals[x.item]??={qty:0,unit:x.unit};totals[x.item].qty+=(x.move==='in'?1:-1)*x.qty});$('stockList').innerHTML=Object.keys(totals).length?'':'لا توجد حركات.';Object.entries(totals).forEach(([k,v])=>{const d=document.createElement('div');d.className='list-item';d.innerHTML=`<span>${escapeHtml(k)}<small>الرصيد الحالي</small></span><b>${fmt(v.qty)} ${escapeHtml(v.unit)}</b>`;$('stockList').append(d)})}
$('addStock').onclick=()=>{const item=$('sItem').value.trim(),qty=num('sQty');if(!item||!Number.isFinite(qty)||qty<=0){toast('أدخل الصنف وكمية صحيحة');return}data.stock.push({item,qty,move:$('sMove').value,unit:$('sUnit').value});saveData();renderStock();toast('تم تسجيل حركة المخزون')};
$('addMachine').onclick=()=>{const machine=$('mMachine').value.trim();if(!machine||!validPositive(['mHours','mFuel']))return;data.machines.unshift({machine,hours:num('mHours'),fuel:num('mFuel'),service:$('mService').value});saveData();renderMachines();toast('تم حفظ سجل المعدة')};
function renderMachines(){$('machineList').innerHTML=data.machines.length?'':'لا توجد سجلات.';data.machines.forEach(m=>{const d=document.createElement('div');d.className='list-item';d.innerHTML=`<span>${escapeHtml(m.machine)}<small>${m.hours} ساعة · ${m.fuel} لتر وقود · صيانة: ${escapeHtml(m.service||'غير محدد')}</small></span>`;$('machineList').append(d)});updateV4Dashboard()}

// Smart site-planning tools: haul fleet, pavement quantity/cost, and duration forecast.
let lastSmartPlan=null;
const smartBilingual=(ar,en)=>window.REP_I18N?.getLanguage()==='en'?en:ar;
$('spCalc').onclick=()=>{
  if(!validPositive(['spLen','spWid','spThk','spDen','spWaste','spRate'])||num('spDen')<=0)return;
  const area=num('spLen')*num('spWid'),volume=area*num('spThk')/100,mass=volume*num('spDen'),withWaste=mass*(1+num('spWaste')/100),cost=withWaste*num('spRate');
  lastSmartPlan={type:'pavement',name:$('spLayer').value.trim()||'Pavement layer',createdAt:new Date().toISOString(),summary:`${fmt(area)} m² · ${fmt(withWaste)} t · ${fmt(cost)} cost`};
  out('spResult',smartBilingual(`المساحة: ${fmt(area)} م²\nالحجم: ${fmt(volume)} م³\nالكمية بعد الهالك: ${fmt(withWaste)} طن\nالتكلفة التقديرية: ${fmt(cost)}`,`Area: ${fmt(area)} m²\nVolume: ${fmt(volume)} m³\nQuantity incl. waste: ${fmt(withWaste)} t\nEstimated cost: ${fmt(cost)}`));$('spSave').disabled=false;
};
$('spSave').onclick=()=>{if(!lastSmartPlan){toast('احسب الخطة أولاً');return}data.smartPlans??=[];data.smartPlans.unshift(lastSmartPlan);saveData();renderSmartPlans();$('spSave').disabled=true;toast('تم حفظ خطة الطبقة')};
$('hfCalc').onclick=()=>{
  const ids=['hfDist','hfLoaded','hfEmpty','hfLoad','hfDump','hfWait','hfCap','hfEff','hfTarget'];if(!validPositive(ids)||num('hfLoaded')<=0||num('hfEmpty')<=0||num('hfCap')<=0||num('hfEff')<=0||num('hfEff')>100)return;
  const travelLoaded=num('hfDist')/num('hfLoaded')*60,travelEmpty=num('hfDist')/num('hfEmpty')*60,cycle=travelLoaded+travelEmpty+num('hfLoad')+num('hfDump')+num('hfWait'),perTruck=num('hfCap')*60/cycle*num('hfEff')/100,required=num('hfTarget')/perTruck,withReserve=Math.ceil(required*1.1);
  out('hfResult',smartBilingual(`زمن الرحلة محملاً: ${fmt(travelLoaded)} دقيقة\nزمن العودة فارغاً: ${fmt(travelEmpty)} دقيقة\nزمن الدورة الكلي: ${fmt(cycle)} دقيقة\nإنتاجية القلاب: ${fmt(perTruck)} طن/ساعة\nالعدد النظري: ${Math.ceil(required)} قلاب\nالعدد المقترح مع احتياطي 10%: ${withReserve} قلاب`,`Loaded travel: ${fmt(travelLoaded)} min\nEmpty return: ${fmt(travelEmpty)} min\nTotal cycle: ${fmt(cycle)} min\nProductivity per truck: ${fmt(perTruck)} t/h\nTheoretical fleet: ${Math.ceil(required)} trucks\nSuggested fleet incl. 10% reserve: ${withReserve} trucks`));
};
$('dpCalc').onclick=()=>{
  if(!validPositive(['dpQty','dpRate','dpHours','dpEff','dpDays'])||num('dpRate')<=0||num('dpHours')<=0||num('dpEff')<=0||num('dpEff')>100||num('dpDays')<1||num('dpDays')>7)return;
  const daily=num('dpRate')*num('dpHours')*num('dpEff')/100,days=num('dpQty')/daily,calendarWeeks=Math.floor(days/num('dpDays')),remainingDays=Math.ceil(days%num('dpDays'));
  out('dpResult',smartBilingual(`الإنتاجية اليومية الفعلية: ${fmt(daily)} وحدة/يوم\nأيام العمل المطلوبة: ${fmt(Math.ceil(days),0)} يوم\nالمدة التقريبية: ${calendarWeeks} أسبوع + ${remainingDays} يوم عمل`,`Effective daily production: ${fmt(daily)} units/day\nRequired working days: ${fmt(Math.ceil(days),0)} days\nApproximate duration: ${calendarWeeks} weeks + ${remainingDays} working days`));
};
function renderSmartPlans(){const el=$('smartPlanList');if(!el)return;const plans=data.smartPlans||[];el.innerHTML=plans.length?'':'لا توجد خطط محفوظة.';plans.forEach((p,i)=>{const d=document.createElement('div');d.className='list-item';const span=document.createElement('span');const b=document.createElement('b');b.textContent=p.name||'خطة';const sm=document.createElement('small');sm.textContent=(p.summary||'')+' · '+new Date(p.createdAt).toLocaleDateString();span.append(b,sm);const del=document.createElement('button');del.textContent='حذف';del.dataset.deleteSmartPlan=String(i);d.append(span,del);el.append(d)})}
$('printSmart').onclick=()=>{const plans=data.smartPlans||[];const rows=plans.map(p=>`<tr><td>${escapeHtml(p.name)}</td><td>${escapeHtml(p.summary)}</td><td>${escapeHtml(new Date(p.createdAt).toLocaleString())}</td></tr>`).join('');const w=window.open('','_blank');if(!w){toast('اسمح بفتح نافذة الطباعة');return}w.document.write(`<html><meta charset="utf-8"><title>Smart Plans</title><body style="font-family:Arial;padding:24px"><h1>ROAD ENGINEERING PRO — Smart Plans</h1><table border="1" cellpadding="8" cellspacing="0"><tr><th>Plan</th><th>Summary</th><th>Date</th></tr>${rows}</table><script>window.print()<\/script></body></html>`);w.document.close()};

const library = [
  {title:"التربة الطبيعية وطبقة التأسيس (Subgrade)", description:"تربة الموقع أو التربة المحسنة التي تحمل طبقات الرصف وتنقل الأحمال إلى التربة الطبيعية.", execution:"تُراجع صلاحية التربة ومنسوب التأسيس والصرف، وتُزال المناطق الضعيفة والمواد العضوية، ثم تُفكك وتُضبط رطوبتها وتُفرش وتُدمك على طبقات حسب السمك المعتمد.", tests:"تصنيف التربة والتحليل المنخلي وحدود أتربرج عند اللزوم، بروكتور لتحديد OMC وMDD، CBR أو معامل التحمل، والكثافة الحقلية/درجة الدمك، واختبار المناسيب والسماكة.", equipment:"جريدر، بلدوزر، قلابات، وايت مياه، مدحلة مناسبة، ميزان/جهاز مساحة، ومعدات أخذ العينات.", acceptance:"مطابقة نوع التربة وحدود اللدونة وCBR والكثافة والرطوبة والمناسيب للمواصفات المعتمدة. لا تعتمد قيمة عامة بدل مواصفة المشروع."},
  {title:"إحلال التربة (Selected Fill / Replacement)", description:"استبدال التربة غير الصالحة بخامة مختارة معتمدة لتحسين قدرة التحمل والانتظام.", execution:"تحديد حدود وعمق الإحلال بتوجيه الاستشاري، الحفر حتى منسوب التأسيس، اعتماد قاع الحفر، توريد خامة مختارة، فرش طبقات منتظمة، ضبط الرطوبة والدمك، ثم الرفع المساحي.", tests:"اعتماد مصدر الخامة، تدرج وحدود أتربرج، بروكتور، CBR حسب التصميم، كثافة حقلية لكل طبقة، ومراجعة المناسيب والسماكات.", equipment:"حفار، قلابات، لودر، جريدر، وايت مياه، مداحل، معدات اختبارات التربة.", acceptance:"لا يُغطى قاع الإحلال قبل استلامه، وتُعالج المياه والجيوب الضعيفة، وتوثق نتائج كل طبقة."},
  {title:"الردم الترابي (Earth Fill)", description:"مواد ردم مختارة تستخدم للوصول إلى المناسيب التصميمية حول الطريق أو داخله.", execution:"اعتماد المصدر والعينات، تجهيز السطح، نقل وفرش الردم بسماكات مفككة مناسبة للمعدة والخامة، ضبط الرطوبة، الدمك من الحواف للداخل وفق خطة المرور، ثم فحص كل طبقة.", tests:"تدرج/تصنيف، حدود أتربرج عند الحاجة، بروكتور، محتوى رطوبة، كثافة حقلية، ومناسيب وسمك الطبقة.", equipment:"قلابات، لودر، بلدوزر، جريدر، وايت مياه، مداحل قدم غنم أو ملساء حسب نوع التربة.", acceptance:"تُرفض المواد العضوية أو المتجمدة أو غير المطابقة، ولا تُفرش طبقة جديدة قبل قبول السابقة."},
  {title:"طبقة ما تحت الأساس (Subbase)", description:"خليط حبيبي متدرج بين التأسيس والأساس لتوزيع الأحمال وتحسين الصرف والمنصة.", execution:"اعتماد المحجر والتدرج، تجهيز السطح واستلامه، نقل وفرش الخامة دون انفصال حبيبي، ضبط السمك والرطوبة، التسوية والدمك، ثم استلام السطح والمناسيب.", tests:"تحليل منخلي، حدود أتربرج، مكافئ رملي/نسبة مواد ناعمة حسب المواصفة، تآكل لوس أنجلوس عند الطلب، بروكتور، CBR، كثافة حقلية، سمك ومناسيب.", equipment:"كسارة/غربال بالمحجر، لودر، قلابات، جريدر، وايت مياه، مدحلة اهتزازية/هوائية حسب التصميم.", acceptance:"تُراجع حدود التدرج واللدونة والتحمل والدمك والسماكة طبقاً لجداول المواصفات الخاصة بالمشروع."},
  {title:"طبقة الأساس الحبيبي (Aggregate Base Course)", description:"طبقة إنشائية عالية الجودة أسفل الرصف الأسفلتي أو الخرساني.", execution:"اعتماد الخامة والتدرج، تنظيف واستلام ما تحت الأساس، فرش الخلطة الحبيبية، منع الانفصال، ضبط الرطوبة، الدمك والتسوية، معالجة أي مناطق رخوة وإعادة فحصها.", tests:"تحليل منخلي، لوس أنجلوس، مكافئ رملي/لدونة، امتصاص وكثافة الركام عند اشتراطها، بروكتور معدل أو المحدد، CBR، كثافة حقلية، سمك واستواء.", equipment:"كسارة وغرابيل، لودر، قلابات، جريدر، وايت مياه، مداحل اهتزازية ومداحل كاوتش.", acceptance:"تُقبل بعد تحقق التدرج والتحمل والدمك والسماكة والاستواء والمناسيب وفق العقد."},
  {title:"الركام (Aggregates)", description:"مواد حصوية ناعمة أو خشنة تدخل في طبقات الرصف والخلطات الأسفلتية والخرسانية.", execution:"فصل المقاسات وتخزينها على أرضية نظيفة، منع التلوث والاختلاط، أخذ عينات ممثلة من السيور/الأكوام، ومراقبة ثبات المصدر والتدرج.", tests:"تحليل منخلي، تدرج، لوس أنجلوس، المتانة/الصودا أو كبريتات المغنيسيوم عند الطلب، شكل الحبيبات والاستطالة، الامتصاص والكثافة النوعية، المواد الناعمة والطين.", equipment:"كسارة، غرابيل، سيور، لودر، ميزان شاحنات، معدات أخذ عينات ومناخل ومعمل.", acceptance:"تُراجع خصائص كل مقاس ومصدر على حدة ولا يُخلط ركام مرفوض بخامة مقبولة."},
  {title:"البيتومين والأسفلت السائل", description:"مواد رابطة نفطية تستخدم في الخلطات أو الرش حسب النوع والدرجة المعتمدة.", execution:"التحقق من شهادة المورد والدرجة، معاينة الخزانات والتسخين الآمن، قياس الحرارة قبل الضخ والرش/الخلط، ومنع التلوث أو خلط الدرجات.", tests:"اختبارات الاختراق أو اللزوجة أو نقطة الليونة/الوميض حسب نوع الرابط، الكثافة، الاستحلاب/الاستقرار للمواد المستحلبة، ومحتوى المتبقي عند اللزوم.", equipment:"خزانات معزولة ومسخنة، صهريج بيتومين، مضخات، ميزان حرارة ومعمل بيتومين.", acceptance:"الدرجة والخصائص ودرجات التشغيل تُؤخذ من مواصفة المشروع ونشرة المنتج؛ يمنع التسخين فوق الحدود الآمنة."},
  {title:"طبقة التشريب (Prime Coat)", description:"رش مادة بيتومينية مناسبة على سطح أساس حبيبي لتهيئته واستقبال طبقة الأسفلت.", execution:"تنظيف السطح وتجفيفه بالقدر المطلوب، إصلاح التفكك، معايرة الرشاشة والفونية والسرعة، رش منتظم بالمعدل المعتمد، حماية الطبقة وترك زمن المعالجة المحدد قبل المرور أو الفرش.", tests:"فحص نوع المادة وشهادة المطابقة، معايرة معدل الرش باختبار مساحة/وزن أو طريقة المشروع، فحص انتظام التغطية ودرجة الحرارة وزمن المعالجة.", equipment:"مكنسة ميكانيكية/هواء، صهريج رشاش بمعايرة، ترمومتر، أدوات قياس المساحة والوزن.", acceptance:"لا يُرش على سطح ملوث أو به مياه راكدة، ويُمنع المرور حتى السماح طبقاً للمواصفة."},
  {title:"طبقة اللصق (Tack Coat)", description:"غشاء رقيق يحقق الترابط بين طبقات الأسفلت أو بين سطح قديم وطبقة جديدة.", execution:"كنس السطح وإزالة الأتربة والمواد المفككة، معالجة الحفر والفواصل، معايرة الرش، توزيع منتظم دون تجمعات، انتظار زمن كسر المستحلب/الجفاف المحدد ثم فرش الطبقة التالية.", tests:"نوع المستحلب/الرابط، معدل الرش المتبقي، معايرة الرشاشة، فحص التغطية وعدم وجود برك أو مناطق جافة.", equipment:"مكنسة، صهريج رشاش، أدوات معايرة، معدات حماية وتحذير مروري.", acceptance:"الزيادة قد تسبب انزلاقاً والنقص يسبب انفصال الطبقات؛ المعدل حسب حالة السطح والمواصفة."},
  {title:"الخلطة الأسفلتية الساخنة (HMA)", description:"خليط ركام متدرج ورابط بيتوميني ينتج في محطة الخلط ويفرش ويدمك ساخناً.", execution:"اعتماد التصميم الخلطي JMF ومصادر المواد، ضبط المغذيات والتجفيف والحرارة والخلط، نقل بأغطية، فحص السطح والطقس، فرش دون توقفات غير مبررة، الدمك ضمن نافذة الحرارة، تنفيذ الفواصل ومعالجة العيوب.", tests:"تصميم مارشال أو Superpave حسب العقد، تدرج الركام، محتوى البيتومين بالاستخلاص/الاشتعال، الكثافة والفراغات، درجات الحرارة، عينات لبية وسماكة ونعومة السطح.", equipment:"محطة أسفلت، قلابات مغطاة، فرادة، مداحل حديدية اهتزازية/استاتيكية، مدحلة كاوتش، ترمومترات، أجهزة كثافة.", acceptance:"تُراجع JMF وحدود الحرارة والدمك والكثافة والفراغات والسماكة والاستواء وفق المواصفة؛ لا توجد نافذة حرارة موحدة لكل الخلطات."},
  {title:"اختبار مارشال (Marshall)", description:"طريقة لتقييم ثبات وانسياب عينات الخلطة الأسفلتية وتحديد محتوى الرابط الأمثل وفق منهج التصميم المعتمد.", execution:"تحضير عينات بأوزان ونسب بيتومين مختلفة، تسخين وخلط ودمك بعدد ضربات محدد للطريقة، تكييف العينات، قياس الكثافة والفراغات، ثم اختبار الثبات والانسياب.", tests:"الثبات، الانسياب، الكثافة الحجمية، VMA وVFA والفراغات الهوائية، مع التحقق من متطلبات طريقة الاختبار.", equipment:"جهاز دمك مارشال، قوالب، حمام مائي، جهاز ثبات وانسياب، ميزان، فرن وأدوات تحضير.", acceptance:"عدد الضربات ودرجة التكييف ومعايير القبول حسب إصدار طريقة الاختبار ومواصفة المشروع."},
  {title:"الخرسانة الأسمنتية (Concrete)", description:"خليط أسمنت وماء وركام وقد يحتوي إضافات، يستخدم في البلاطات والبردورات والمنشآت.", execution:"اعتماد تصميم الخلطة والمواد، فحص الشدات والتسليح والمنسوب، ضبط نسب الخلط، اختبار الهبوط ودرجة الحرارة، الصب والدمك بالهزاز، التشطيب والمعالجة ومنع التحميل المبكر.", tests:"اختبارات الأسمنت والركام والماء، هبوط الخرسانة، درجة الحرارة، عينات مقاومة الضغط أو الانحناء حسب العنصر، الكثافة ومحتوى الهواء عند الطلب.", equipment:"خلاطة/محطة خرسانة، مضخة، هزازات، قوالب مكعبات/أسطوانات، مخروط هبوط، ميزان حرارة، معدات معالجة.", acceptance:"تُحدد مقاومة الخرسانة والعمر المرجعي وأبعاد العينات والمعالجة وحدود الهبوط من التصميم والمواصفة."},
  {title:"الأسمنت", description:"مادة رابطة هيدروليكية تدخل في الخرسانة والمونة ومواد التثبيت.", execution:"استلام شهادات المصنع والدفعات، تخزين جاف على طبالي وبعيداً عن الرطوبة، تطبيق FIFO، منع استخدام الأكياس المتكتلة أو المتصلدة.", tests:"النعومة، زمن الشك، الثبات/التمدد، مقاومة الضغط للمونة، الفحص الكيميائي عند اشتراطه.", equipment:"صوامع أو مخازن جافة، ميزان، مناخل/أجهزة فيكات، جهاز نعومة ومكعبات مونة.", acceptance:"مطابقة النوع والرتبة وتاريخ الإنتاج ونتائج الاختبارات للمواصفة المعتمدة."},
  {title:"الحديد والتسليح", description:"قضبان أو شبكات فولاذية لمقاومة الشد في العناصر الخرسانية.", execution:"مراجعة شهادات الصهر والقطر والدرجة، التخزين فوق الأرض، القص والثني طبقاً للرسومات، تركيب الكراسي والبسكوت والغطاء، ربط التسليح واستلامه قبل الصب.", tests:"اختبار الشد والاستطالة، الثني وإعادة الثني عند الطلب، الوزن/القطر، الفحص البصري والعلامات والشهادات.", equipment:"ماكينة قص وثني، معدات قياس، كاليبر، ميزان، أدوات ربط ورفع.", acceptance:"لا يُسمح بتغيير الأقطار أو الوصلات أو الغطاء دون اعتماد المصمم/الاستشاري."},
  {title:"البردورات والإنترلوك", description:"عناصر خرسانية مسبقة الصب لتحديد الحواف أو رصف الأرصفة والساحات.", execution:"تجهيز طبقة التأسيس والفرشة، ضبط الخيط والمناسيب، تركيب البردورات على خرسانة تثبيت حسب التفاصيل، أو رص الإنترلوك بنمط معتمد، ملء الفواصل بالرمل والدمك بلوح مطاطي.", tests:"الأبعاد والتفاوتات، مقاومة الضغط/الكسر، الامتصاص، التآكل عند اشتراطه، استواء ومناسيب وانتظام الفواصل.", equipment:"حفار صغير، قاطع، ميزان، خيوط، مطرقة مطاطية، دكاك لوحي بقاعدة مطاطية.", acceptance:"تُراجع الرسومات والتفاصيل المعتمدة، وتُستبدل الوحدات المكسورة أو غير المطابقة."},
  {title:"الجيوتكستايل والجيوجريد", description:"مواد جيوتركيبية للفصل أو الترشيح أو التصريف أو التسليح وتحسين استقرار الطبقات.", execution:"اعتماد النوع والخواص، تجهيز سطح خالٍ من الأجسام الحادة، فرد دون تجاعيد، تنفيذ التراكبات/الوصلات حسب المصنع، تثبيت الغطاء وعدم مرور المعدات مباشرة قبل التغطية.", tests:"قوة الشد والاستطالة، النفاذية وحجم الفتحات، مقاومة الثقب، الوزن/السماكة، شهادات المصنع وفحص الوصلات.", equipment:"معدات فرد ورفع، أدوات قص وتثبيت، قلابات ومعدات فرش الردم بحذر.", acceptance:"الخواص المطلوبة تختلف حسب الوظيفة والتصميم؛ لا يستبدل نوع بآخر لمجرد تشابه الوزن."},
  {title:"الدهانات والعلامات المرورية", description:"مواد تخطيط الطريق مثل الدهانات الباردة أو الحرارية أو الشرائط العاكسة.", execution:"اعتماد المادة واللون والخرز الزجاجي، تنظيف وتجفيف السطح، توقيع المحاور والعروض، ضبط ماكينة التخطيط والسمك ومعدل الخرز، حماية الخطوط حتى الجفاف.", tests:"سمك الفيلم، عرض الخط، معدل التطبيق، الانعكاسية الليلية، مقاومة الانزلاق/الالتصاق وزمن الجفاف حسب النظام.", equipment:"ماكينة تخطيط، ضاغط/سخان للحراري، جهاز قياس سمك، مقياس انعكاسية، أدوات توقيع وتحذير.", acceptance:"تُراجع الأبعاد واللون والانعكاسية وموقع العلامات طبقاً للمخططات وكود المرور المعتمد."},
  {title:"المعدات: الجريدر (Motor Grader)", description:"معدة تسوية دقيقة لتشكيل الميول العرضية والطولية وتسوية طبقات التربة والمواد الحبيبية.", execution:"فحص يومي للزيوت والإطارات والشفرة والإنذارات، تحديد مناسيب وأوتاد التحكم، ضبط زاوية الشفرة وسرعة التشغيل، تنفيذ تمريرات متدرجة، مراجعة السطح بالمساحة.", tests:"متابعة الإنتاجية والمساحة المنفذة، دقة المناسيب والميول، استهلاك الوقود وساعات التشغيل، فحص ما بعد التشغيل.", equipment:"جريدر، جهاز ميزان/ليزر أو GPS معتمد، أوتاد وخيوط.", acceptance:"لا تعتمد الإنتاجية النظرية؛ تتأثر بعرض الشفرة والسمك ونوع الخامة وعدد التمريرات والمناورة."},
  {title:"المعدات: المدحلة (Roller)", description:"معدات دمك حديدية أو هوائية أو قدم غنم لتحقيق الكثافة المطلوبة حسب طبيعة المادة.", execution:"اختيار نوع المدحلة للخامة، تنفيذ قطاع تجريبي لتحديد السرعة والسعة وعدد التمريرات، ضبط الرطوبة، الدمك بنمط منتظم مع تداخل المسارات، قياس الكثافة وتعديل الخطة.", tests:"كثافة حقلية ونسبة الدمك، رطوبة، سمك الطبقة، عدد التمريرات وسرعة المدحلة وتوثيق القطاع التجريبي.", equipment:"مدحلة اهتزازية، ملساء، كاوتش أو قدم غنم حسب الطبقة، جهاز كثافة ومقياس رطوبة.", acceptance:"زيادة الاهتزاز أو الدمك قد تسبب تكسير الركام أو تموج السطح؛ اتبع القطاع التجريبي وتعليمات المصنع."},
  {title:"المعدات: فرادة الأسفلت (Paver)", description:"معدة استقبال الخلطة وتوزيعها بسماكة وعرض وميل منتظم قبل الدمك.", execution:"تسخين وضبط القدة والسكريد، التأكد من انتظام تغذية الخلطة، ضبط السرعة والسمك الأولي والميل، تقليل التوقفات، تنفيذ الفواصل ومعالجة الحواف.", tests:"سماكة مفروشة، عرض وميل، انتظام السطح، درجة حرارة الخلطة، سرعة الفرادة ومعدل الإنتاج.", equipment:"فرادة، قلابات مغطاة، ترمومتر بالأشعة/مسبار، مسطرة استواء، معدات فواصل.", acceptance:"يجب التنسيق بين المحطة والنقل والفرادة والمداحل للحفاظ على استمرارية الفرش ونافذة الدمك."},
  {title:"المعدات: القلابات وأسطول النقل", description:"نقل التربة والركام والأسفلت بين المصدر والموقع.", execution:"تحديد الحمولة القانونية ومسار النقل وزمن الدورة، فحص الصندوق والأغطية، تنظيم الدخول والتفريغ، منع التلوث وفقد الخامة، موازنة عدد الشاحنات مع إنتاج المعدة المستقبلة.", tests:"تذاكر الوزن، زمن الدورة، الحمولة، عدد الرحلات، استهلاك الوقود، حرارة الأسفلت عند الوصول.", equipment:"قلاب، ميزان بسكول، غطاء حراري للأسفلت، لودر/حفار للتحميل، نظام تتبع عند توفره.", acceptance:"تُمنع الحمولة الزائدة والرجوع العشوائي، ويُفصل مسار المشاة عن حركة الشاحنات."},
  {title:"اختبار بروكتور (Proctor)", description:"اختبار معملي يحدد علاقة الرطوبة بالكثافة الجافة ويستخرج الرطوبة المثلى والكثافة الجافة العظمى.", execution:"تجفيف وتجهيز عينة ممثلة، تقسيمها وخلطها بنسب مياه مختلفة، دمك كل جزء بطاقة الطريقة المحددة، قياس الكثافة والرطوبة، رسم منحنى الكثافة الجافة مقابل الرطوبة.", tests:"OMC وMDD ومنحنى الدمك، مع توثيق طريقة بروكتور القياسية أو المعدلة ونوع القالب والطاقة.", equipment:"قالب بروكتور، مطرقة، ميزان، فرن، أدوات خلط وقياس رطوبة.", acceptance:"تُستخدم نتيجة نفس نوع الخامة ومصدرها؛ تغير المصدر أو التدرج قد يستلزم إعادة الاختبار."},
  {title:"اختبار الكثافة الحقلية (Field Density)", description:"قياس كثافة التربة/الطبقة المنفذة للتحقق من الدمك مقارنة بالمرجع المعملي.", execution:"اختيار نقطة ممثلة وفق خطة أخذ العينات، تجهيز سطح الاختبار، تنفيذ طريقة المخروط الرملي أو الجهاز النووي وفق الاعتماد، قياس الرطوبة وحساب الكثافة الجافة ونسبة الدمك.", tests:"الكثافة الرطبة والجافة، المحتوى المائي، نسبة الدمك = الكثافة الجافة الحقلية ÷ MDD × 100.", equipment:"عدة مخروط رملي ورمل معاير وميزان وفرن، أو جهاز نووي بمشغل مرخص ومعايرة.", acceptance:"تكرار الاختبار ومواقع النقاط وحدود القبول حسب ITP والمواصفة؛ الجهاز النووي يتطلب إجراءات إشعاعية وترخيصاً."},
  {title:"اختبار CBR", description:"اختبار نسبة تحمل كاليفورنيا لتقييم مقاومة اختراق التربة أو مواد الطبقات الحبيبية.", execution:"تحضير العينة ودمكها بطاقة محددة، الغمر أو عدمه حسب المواصفة، تركيب المكبس، تطبيق الحمل بمعدل الاختبار، تسجيل الحمل مقابل الاختراق وحساب CBR.", tests:"قيم CBR عند الاختراقات المرجعية، الانتفاخ عند الغمر، وظروف الدمك والرطوبة.", equipment:"قالب CBR، مكبس وجهاز تحميل، أحمال، ساعة قياس، حوض غمر وميزان.", acceptance:"طريقة التحضير والغمر والطاقة وحدود القبول تعتمد على نوع المادة ومتطلبات التصميم."},
  {title:"اختبار التدرج المنخلي (Sieve Analysis)", description:"تحديد توزيع أحجام حبيبات التربة أو الركام والتحقق من مطابقة غلاف التدرج.", execution:"أخذ عينة ممثلة وتقليلها بطريقة صحيحة، تجفيفها، وزنها، تمريرها بمجموعة المناخل، وزن المتبقي على كل منخل وحساب النسب المارة.", tests:"النسبة المارة والمتبقية، منحنى التدرج، معامل الانتظام والتدرج عند الحاجة.", equipment:"مجموعة مناخل قياسية، هزاز مناخل، ميزان، فرن، مقسم عينات.", acceptance:"يجب اعتماد مقاسات المناخل وغلاف التدرج من مواصفة الطبقة."},
  {title:"اختبار لوس أنجلوس (Los Angeles Abrasion)", description:"تقييم مقاومة الركام للتآكل والتفتت بالاحتكاك والصدمات.", execution:"تجهيز تدرج ووزن العينة المحددين، وضعها مع الشحنة المعدنية داخل الأسطوانة، تشغيل عدد الدورات المحدد، غربلة المتبقي واحتساب الفقد.", tests:"نسبة الفقد/التآكل المئوية ومقارنتها بالحد المحدد للطبقة.", equipment:"جهاز لوس أنجلوس، كرات فولاذية، مناخل، ميزان وفرن.", acceptance:"التدرج وعدد الكرات والدورات وطريقة الحساب وفق إصدار الاختبار المعتمد."},
  {title:"اختبار الهبوط للخرسانة (Slump)", description:"فحص سريع لقوام الخرسانة الطازجة وقابليتها للتشغيل وليس قياساً مباشراً للمقاومة.", execution:"ترطيب المخروط والقاعدة، ملء الخرسانة على طبقات ودمك كل طبقة بالطريقة القياسية، رفع المخروط رأسياً ببطء، قياس الهبوط وتسجيل نوعه وزمن الاختبار.", tests:"قيمة الهبوط بالمليمتر، درجة حرارة الخرسانة، زمن أخذ العينة وموقع الصب.", equipment:"مخروط هبوط، قاعدة غير ماصة، قضيب دمك، مسطرة ومقياس حرارة.", acceptance:"يُقارن بالمدى المحدد للخلطة والعنصر؛ لا يضاف ماء للمضخة/الخلاطة دون موافقة موثقة."},
  {title:"اختبار مقاومة الضغط للخرسانة", description:"تحديد مقاومة عينات الخرسانة المتصلدة عند عمر الاختبار المحدد.", execution:"أخذ عينة ممثلة، صب القوالب ودمكها، ترقيمها ومعالجتها القياسية، نقلها للمعمل، تجهيز أسطح التحميل ثم تحميلها حتى الكسر وتسجيل الحمل.", tests:"مقاومة الضغط = حمل الكسر ÷ مساحة التحميل، ومتوسط العينات وتقييم النتائج وفق المواصفة.", equipment:"قوالب مكعبات/أسطوانات، هزاز/قضيب دمك، حوض معالجة، ماكينة ضغط معايرة.", acceptance:"أبعاد العينة والعمر ومعدل التحميل وقواعد قبول المتوسط والنتائج الفردية من المواصفة."},
  {title:"اختبار اللباب الأسفلتي (Core)", description:"عينات أسطوانية مأخوذة من الرصف للتحقق من السماكة والكثافة وخصائص الطبقة.", execution:"تحديد نقاط ممثلة وتجنب المرافق، تخريم اللباب بعد السماح، ترقيم الاتجاه والطبقة، قياس السمك والكثافة، وإجراء الاختبارات المطلوبة ثم إصلاح مكان التخريم.", tests:"السماكة، الكثافة الحجمية، الفراغات أو محتوى البيتومين/التدرج عند الطلب، وتماسك الطبقات.", equipment:"ماكينة تخريم لباب، ميزان هيدروستاتيكي/معدات كثافة، منشار، أدوات قياس.", acceptance:"توزيع النقاط وعدد العينات وحدود السماكة والكثافة حسب خطة الجودة والمواصفة."},
  {title:"اختبار الاستواء (Straightedge / IRI)", description:"تقييم انتظام سطح الطريق موضعياً أو على امتداد المسار.", execution:"تنظيف السطح، تحديد مسارات القياس، استخدام المسطرة أو جهاز قياس الاستواء/IRI، تسجيل المواقع والقيم، معالجة التموجات قبل الاستلام.", tests:"الفجوة أسفل المسطرة، أو قيمة IRI حسب الجهاز والطريقة، ومناسيب السطح.", equipment:"مسطرة 3 م أو الطول المحدد، إسفين قياس، جهاز IRI/Profilometer، ميزان مساحة.", acceptance:"طول المسطرة وطريقة القياس وحدود القبول تختلف باختلاف نوع الطبقة والمواصفة."},
  {title:"السلامة المهنية بالموقع", description:"إجراءات التحكم في مخاطر المعدات والمرور والحرارة والحفر والرفع والعمل الليلي.", execution:"إعداد تقييم مخاطر وتصريح عمل عند اللزوم، خطة تحويلات مرورية، فصل المشاة، ارتداء PPE، تأمين الحفر والرفع، توفير إطفاء وإسعاف، وإيقاف العمل عند الخطر.", tests:"تفتيش يومي، سجلات toolbox talk، تصاريح العمل، الحوادث وشبه الحوادث، صلاحية معدات الوقاية والإشارات.", equipment:"حواجز وتحويلات، إضاءة، أجهزة اتصال، طفايات، إسعافات أولية، معدات الوقاية.", acceptance:"اشتراطات السلامة المحلية وخطة المشروع مقدمة على أي ملخص عام؛ لا تعمل قرب معدات متحركة دون فصل وتأمين."}
];
function renderLibrary(q='') {
  const host=$('libraryItems'); if(!host)return;
  const term=String(q||'').trim().toLocaleLowerCase();
  const fields=['title','description','execution','tests','equipment','acceptance'];
  const rows=library.filter(item=>fields.some(k=>String(item[k]).toLocaleLowerCase().includes(term)));
  host.innerHTML='';
  if(!rows.length){host.innerHTML='<p class="muted">لا توجد نتائج مطابقة. جرّب اسم خامة أو اختبار أو معدة.</p>';return;}
  rows.forEach(item=>{
    const card=document.createElement('article'); card.className='library-item library-entry';
    const heading=document.createElement('h3'); heading.textContent=item.title;
    const desc=document.createElement('p'); desc.className='library-description'; desc.textContent=item.description;
    card.append(heading,desc);
    [['خطوات التنفيذ والاستلام',item.execution],['الاختبارات المطلوبة',item.tests],['المعدات والأدوات',item.equipment],['نقاط القبول وضبط الجودة',item.acceptance]].forEach(([label,value])=>{
      const section=document.createElement('section'); section.className='library-detail';
      const h=document.createElement('b'); h.textContent=label;
      const p=document.createElement('p'); p.textContent=value;
      section.append(h,p); card.append(section);
    });
    host.append(card);
  });
  const count=document.createElement('p'); count.className='library-count muted'; count.textContent=`عدد الموضوعات المعروضة: ${rows.length} من ${library.length}`; host.prepend(count);
}
$('libSearch').oninput=e=>renderLibrary(e.target.value);
document.addEventListener('click',e=>{const sp=e.target.closest('[data-delete-smart-plan]');if(sp){data.smartPlans.splice(+sp.dataset.deleteSmartPlan,1);saveData();renderSmartPlans()}const p=e.target.closest('[data-delete-project]');if(p){data.projects.splice(+p.dataset.deleteProject,1);saveData();renderProjects()}const t=e.target.closest('[data-delete-task]');if(t){data.tasks.splice(+t.dataset.deleteTask,1);saveData();renderTasks()}const r=e.target.closest('[data-delete-report]');if(r){data.reports.splice(+r.dataset.deleteReport,1);saveData();renderReports()}});
function escapeHtml(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
$('exportData').onclick=()=>{const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});download(blob,'road-engineering-backup.json')};
function download(blob,name){const a=document.createElement('a');const url=URL.createObjectURL(blob);a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
$('importData').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const obj=JSON.parse(await f.text());data={...defaultData,...obj};saveData();init();toast('تم استيراد النسخة الاحتياطية')}catch(err){toast('ملف النسخة الاحتياطية غير صالح')}e.target.value=''};
$('clearData').onclick=()=>{if(confirm('هل أنت متأكد من حذف كل البيانات المحفوظة على هذا الجهاز؟')){data={...defaultData};saveData();init();toast('تم حذف البيانات المحلية')}};
function setAdmobStatus(message,isError=false){const el=$('admobStatus');if(el){el.textContent=message;el.classList.toggle('error',isError)}}
function admobAction(name){return async()=>{if(!window.REP_ADMOB){setAdmobStatus('AdMob يعمل داخل تطبيق Android الأصلي فقط؛ نسخة الويب وGitHub Pages لا تعرض إعلانات AdMob.',true);return}try{setAdmobStatus('جارٍ تنفيذ طلب AdMob...');const result=await window.REP_ADMOB[name]();if(name==='showRewarded'&&result){setAdmobStatus(`اكتمل إعلان المكافأة. المكافأة التي أبلغ عنها Google: ${result.amount} ${result.type}.`)}else{setAdmobStatus('تم طلب الإعلان. ظهوره يعتمد على موافقة المستخدم والاتصال وتوفر الإعلانات.')}}catch(err){setAdmobStatus('تعذر عرض الإعلان: '+(err?.message||String(err)),true)}}}
if($('admobPrivacy'))$('admobPrivacy').onclick=admobAction('showPrivacyOptions');
if($('admobReward'))$('admobReward').onclick=admobAction('showRewarded');
if(window.REP_ADMOB?.isNative?.())setAdmobStatus('تم اكتشاف Android. وضع الإعلانات: '+(window.REP_ADMOB.adMode==='test'?'اختبار':'معرفات حسابك')+'. جارٍ طلب البانر بعد فحص الموافقة.');
// v4.0 BOQ analyzer: local-first, CSV import/export compatible with Excel.
function boqTotals(){const items=data.boqItems||[];return {count:items.length,qty:items.reduce((s,x)=>s+(Number(x.quantity)||0),0),executed:items.reduce((s,x)=>s+Math.min(Number(x.executed)||0,Number(x.quantity)||0),0),value:items.reduce((s,x)=>s+(Number(x.quantity)||0)*(Number(x.rate)||0),0)}}
function renderBOQ(){const body=$('boqRows');if(!body)return;body.innerHTML='';const items=data.boqItems||[];if(!items.length){const tr=document.createElement('tr'),td=document.createElement('td');td.colSpan=10;td.textContent='لا توجد بنود حتى الآن.';tr.append(td);body.append(tr)}else items.forEach((item,index)=>{const tr=document.createElement('tr');[item.code,item.description,item.unit,fmt(item.quantity),fmt(item.rate),fmt(Number(item.quantity)*Number(item.rate))].forEach(v=>{const td=document.createElement('td');td.textContent=v??'';tr.append(td)});const done=Math.max(0,Number(item.executed)||0),remaining=Math.max(0,(Number(item.quantity)||0)-done),pct=Number(item.quantity)>0?done/Number(item.quantity)*100:0;const input=document.createElement('input');input.type='number';input.min='0';input.step='0.001';input.value=done;input.className='boq-executed';input.dataset.executedBoq=String(index);const inputCell=document.createElement('td');inputCell.append(input);tr.append(inputCell);[fmt(remaining),`${fmt(pct,1)}%`].forEach(v=>{const td=document.createElement('td');td.textContent=v;tr.append(td)});const td=document.createElement('td'),btn=document.createElement('button');btn.className='danger';btn.textContent='حذف';btn.dataset.deleteBoq=String(index);td.append(btn);tr.append(td);body.append(tr)});const t=boqTotals();$('boqCount').textContent=t.count;$('boqQtyTotal').textContent=fmt(t.qty);$('boqValueTotal').textContent=fmt(t.value);updateV4Dashboard()}
function updateV4Dashboard(){const b=boqTotals(),hours=(data.machines||[]).reduce((s,m)=>s+(Number(m.hours)||0),0),fuel=(data.machines||[]).reduce((s,m)=>s+(Number(m.fuel)||0),0);if($('dashBoqCount'))$('dashBoqCount').textContent=b.count;if($('dashBoqValue'))$('dashBoqValue').textContent=fmt(b.value);if($('dashMachineHours'))$('dashMachineHours').textContent=fmt(hours);if($('dashFuel'))$('dashFuel').textContent=fmt(fuel)}
$('boqAdd').onclick=()=>{const code=$('boqCode').value.trim(),description=$('boqDesc').value.trim(),unit=$('boqUnit').value.trim(),quantity=Number($('boqQty').value),rate=Number($('boqRate').value);if(!description||!unit||!Number.isFinite(quantity)||quantity<0||!Number.isFinite(rate)||rate<0){toast('أدخل وصفاً ووحدة وكمية وسعراً صحيحاً');return}data.boqItems??=[];data.boqItems.push({code,description,unit,quantity,rate,executed:0});saveData();renderBOQ();$('boqCode').value='';$('boqDesc').value='';toast('تمت إضافة بند BOQ')};
function parseCSV(text){const rows=[];let row=[],cell='',quoted=false;for(let i=0;i<text.length;i++){const c=text[i],n=text[i+1];if(c==='"'&&quoted&&n==='"'){cell+='"';i++}else if(c==='"'){quoted=!quoted}else if(c===','&&!quoted){row.push(cell);cell=''}else if((c==='\n'||c==='\r')&&!quoted){if(c==='\r'&&n==='\n')i++;row.push(cell);if(row.some(v=>v.trim()))rows.push(row);row=[];cell=''}else cell+=c}row.push(cell);if(row.some(v=>v.trim()))rows.push(row);return rows}
$('boqImport').onchange=async e=>{const file=e.target.files?.[0];if(!file)return;try{const rows=parseCSV((await file.text()).replace(/^\uFEFF/,''));if(!rows.length)throw new Error('empty');const first=rows[0].map(x=>x.trim().toLowerCase());const hasHeader=first.some(x=>['code','item','description','unit','quantity','qty','rate','unit rate'].includes(x));const indexes=hasHeader?{code:first.findIndex(x=>['code','item code'].includes(x)),description:first.findIndex(x=>['description','item description','name'].includes(x)),unit:first.findIndex(x=>x==='unit'),quantity:first.findIndex(x=>['quantity','qty'].includes(x)),rate:first.findIndex(x=>['rate','unit rate','price'].includes(x)),executed:first.findIndex(x=>['executed','executed quantity','actual quantity'].includes(x))}:{code:0,description:1,unit:2,quantity:3,rate:4,executed:-1};const parsed=rows.slice(hasHeader?1:0).map(r=>({code:r[indexes.code]||'',description:r[indexes.description]||'',unit:r[indexes.unit]||'',quantity:Number(String(r[indexes.quantity]||'').replace(/,/g,'')),rate:Number(String(r[indexes.rate]||'').replace(/,/g,'')),executed:indexes.executed>=0?Number(String(r[indexes.executed]||'0').replace(/,/g,'')):0})).filter(x=>x.description.trim()&&x.unit.trim()&&Number.isFinite(x.quantity)&&x.quantity>=0&&Number.isFinite(x.rate)&&x.rate>=0&&Number.isFinite(x.executed)&&x.executed>=0);if(!parsed.length)throw new Error('invalid');data.boqItems??=[];data.boqItems.push(...parsed);saveData();renderBOQ();toast(`تم استيراد ${parsed.length} بنداً`)}catch(err){toast('تعذر قراءة الملف. راجع ترتيب الأعمدة وصيغة CSV.')}e.target.value=''};
function csvCell(v){return '"'+String(v??'').replace(/"/g,'""')+'"'}
function exportBOQ(){const rows=[['code','description','unit','quantity','rate','amount','executed'],...(data.boqItems||[]).map(x=>[x.code,x.description,x.unit,x.quantity,x.rate,(Number(x.quantity)||0)*(Number(x.rate)||0),Number(x.executed)||0])];download(new Blob(['\uFEFF'+rows.map(r=>r.map(csvCell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}),'road-engineering-boq.csv')}
$('boqExport').onclick=()=>exportBOQ();$('boqTemplate').onclick=()=>download(new Blob(['\uFEFFcode,description,unit,quantity,rate,executed\r\n301,Subbase course,m3,1200,15,0\r\n302,Asphalt wearing course,ton,850,45,0'],{type:'text/csv;charset=utf-8'}),'boq-template.csv');$('boqClear').onclick=()=>{if(confirm('هل تريد مسح جميع بنود جدول الكميات؟')){data.boqItems=[];saveData();renderBOQ()}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-delete-boq]');if(b){data.boqItems.splice(Number(b.dataset.deleteBoq),1);saveData();renderBOQ()}});
document.addEventListener('change',e=>{const input=e.target.closest('[data-executed-boq]');if(!input)return;const i=Number(input.dataset.executedBoq),v=Number(input.value),item=data.boqItems[i];if(!item||!Number.isFinite(v)||v<0){toast('أدخل كمية منفذة صحيحة');renderBOQ();return}item.executed=v;saveData();renderBOQ();toast('تم تحديث الكمية المنفذة')});

// Cloud sync: Supabase Auth + per-user JSON backup. Local-first behavior is preserved.
const cloudConfigKey='rep_cloud_config_v1';
let cloudClient=null;
let cloudUser=null;
function cloudConfig(){const b=window.REP_CONFIG||{};if(b.supabaseUrl&&b.supabaseKey)return{url:b.supabaseUrl,key:b.supabaseKey,builtin:true};try{return JSON.parse(localStorage.getItem(cloudConfigKey)||'{}')}catch(e){return {}}}
function setCloudMessage(message,isError=false){const el=$('cloudMessage');if(el){el.textContent=message;el.classList.toggle('error',isError)}}
function setCloudStatus(message,ready=false){const el=$('cloudStatus');if(el){el.textContent=message;el.classList.toggle('ready',ready)}}
function initCloud(){
  const cfg=cloudConfig();
  if($('cloudAdvanced'))$('cloudAdvanced').hidden=!!cfg.builtin;
  if($('supabaseUrl'))$('supabaseUrl').value=cfg.url||'';
  if($('supabaseKey'))$('supabaseKey').value=cfg.key||'';
  if(!navigator.onLine){setCloudStatus('غير متصل');return}
  if(!cfg.url||!cfg.key){setCloudStatus('غير مُعدّ');return}
  if(!window.supabase?.createClient){setCloudStatus('تعذر تحميل خدمة السحابة');setCloudMessage('تعذر تحميل مكتبة الاتصال. تحقق من الإنترنت ثم أعد تحميل الصفحة.',true);return}
  try{
    cloudClient=window.supabase.createClient(cfg.url,cfg.key);
    cloudClient.auth.getSession().then(({data,error})=>{
      if(error)throw error;
      cloudUser=data.session?.user||null;
      setCloudStatus(cloudUser?`متصل: ${cloudUser.email}`:'جاهز لتسجيل الدخول',!!cloudUser);
      setCloudMessage(cloudUser?'تم الاتصال بحسابك السحابي. يمكنك رفع البيانات أو استعادتها.':'الإعدادات محفوظة. أدخل بريدك الإلكتروني لإرسال كود تسجيل الدخول.');
    }).catch(err=>{setCloudStatus('خطأ في الاتصال');setCloudMessage('تعذر التحقق من الجلسة: '+err.message,true)});
    cloudClient.auth.onAuthStateChange((_event,session)=>{
      cloudUser=session?.user||null;
      setCloudStatus(cloudUser?`متصل: ${cloudUser.email}`:'لم يتم تسجيل الدخول',!!cloudUser);
    });
  }catch(err){setCloudStatus('إعداد غير صحيح');setCloudMessage('راجع رابط المشروع والمفتاح: '+err.message,true)}
}
$('saveCloudConfig').onclick=()=>{
  const url=$('supabaseUrl').value.trim().replace(/\/$/,''),key=$('supabaseKey').value.trim();
  if(!/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(url)||!key){setCloudMessage('أدخل رابط Supabase صحيحاً ومفتاح Publishable أو anon.',true);return}
  localStorage.setItem(cloudConfigKey,JSON.stringify({url,key}));cloudClient=null;cloudUser=null;initCloud();toast('تم حفظ إعدادات الاتصال السحابي على هذا الجهاز');
};
$('cloudLogin').onclick=async()=>{
  if(!cloudClient){setCloudMessage(cloudConfig().builtin?'الاتصال السحابي غير جاهز. تحقق من الإنترنت.':'احفظ إعدادات Supabase أولاً.',true);return}
  const email=$('cloudEmail').value.trim();if(!email){setCloudMessage('اكتب البريد الإلكتروني أولاً.',true);return}
  try{const {error}=await cloudClient.auth.signInWithOtp({email,options:{shouldCreateUser:true}});if(error)throw error;setCloudMessage('تم إرسال كود إلى بريدك. اكتبه في خانة الكود ثم اضغط تأكيد الكود.');toast('تم إرسال كود الدخول');$('cloudCode')?.focus()}
  catch(err){setCloudMessage('فشل تسجيل الدخول: '+err.message,true)}
};
$('cloudVerify').onclick=async()=>{
  if(!cloudClient){setCloudMessage('الاتصال السحابي غير جاهز. تحقق من الإنترنت.',true);return}
  const email=$('cloudEmail').value.trim(),token=$('cloudCode').value.trim();
  if(!email||!/^\d{6,10}$/.test(token)){setCloudMessage('اكتب البريد والكود المرسل إليه (أرقام فقط).',true);return}
  try{const {data:res,error}=await cloudClient.auth.verifyOtp({email,token,type:'email'});if(error)throw error;cloudUser=res?.user||res?.session?.user||null;$('cloudCode').value='';setCloudStatus(cloudUser?`متصل: ${cloudUser.email}`:'متصل',true);setCloudMessage('تم تسجيل الدخول بنجاح. يمكنك الآن رفع بياناتك أو استعادتها.');toast('تم تسجيل الدخول')}
  catch(err){setCloudMessage('فشل تأكيد الكود: '+err.message,true)}
};
$('cloudLogout').onclick=async()=>{if(!cloudClient){setCloudMessage('لا يوجد اتصال سحابي نشط.',true);return}try{const {error}=await cloudClient.auth.signOut();if(error)throw error;cloudUser=null;setCloudStatus('تم تسجيل الخروج');setCloudMessage('تم تسجيل الخروج. بياناتك المحلية لم تتأثر.')}catch(err){setCloudMessage('تعذر تسجيل الخروج: '+err.message,true)}};
async function requireCloudUser(){if(!cloudClient)throw new Error('احفظ إعدادات Supabase أولاً.');const {data:sessionData,error:sessionError}=await cloudClient.auth.getSession();if(sessionError)throw sessionError;const user=sessionData.session?.user;if(!user)throw new Error('سجّل الدخول بالبريد الإلكتروني أولاً.');cloudUser=user;return user}
$('cloudPush').onclick=async()=>{
  try{if(!navigator.onLine)throw new Error('لا يوجد اتصال بالإنترنت حالياً.');const user=await requireCloudUser();setCloudMessage('جارٍ رفع بياناتك المشفرة أثناء النقل إلى حسابك...');const payload={...data};const {error}=await cloudClient.from('road_user_data').upsert({user_id:user.id,payload,updated_at:new Date().toISOString()},{onConflict:'user_id'});if(error)throw error;setCloudMessage('تم رفع بيانات هذا الجهاز بنجاح إلى السحابة.');toast('اكتملت المزامنة السحابية')}
  catch(err){setCloudMessage('لم يتم رفع البيانات: '+err.message,true)}
};
$('cloudPull').onclick=async()=>{
  try{if(!navigator.onLine)throw new Error('لا يوجد اتصال بالإنترنت حالياً.');const user=await requireCloudUser();if(!confirm('سيتم استبدال البيانات المحلية الحالية بنسخة السحابة. يُفضّل تصدير نسخة احتياطية أولاً. هل تريد المتابعة؟'))return;setCloudMessage('جارٍ استعادة النسخة السحابية...');const {data:row,error}=await cloudClient.from('road_user_data').select('payload,updated_at').eq('user_id',user.id).maybeSingle();if(error)throw error;if(!row){setCloudMessage('لا توجد نسخة سحابية لهذا الحساب حتى الآن. ارفع بيانات جهازك أولاً.');return}data={...defaultData,...row.payload};saveData();init();setCloudMessage('تم استعادة بيانات السحابة بنجاح. آخر تحديث: '+new Date(row.updated_at).toLocaleString('ar-EG'));toast('تم استرجاع بياناتك')}
  catch(err){setCloudMessage('لم يتم استعادة البيانات: '+err.message,true)}
};
function updateNetworkStatus(){const online=navigator.onLine;const label=$('networkLabel'),dot=$('networkDot');if(label)label.textContent=online?'متصل بالإنترنت · Online':'غير متصل · Offline';if(dot)dot.style.background=online?'#22c55e':'#f59e0b';if(!online)setCloudStatus('غير متصل');else if(!cloudClient)setCloudStatus('الإنترنت متاح')}
window.addEventListener('online',()=>{updateNetworkStatus();if(!cloudClient)initCloud()});window.addEventListener('offline',updateNetworkStatus);
$('themeBtn').onclick=()=>{document.body.classList.toggle('dark');localStorage.setItem('rep_dark',document.body.classList.contains('dark')?'1':'0')};
// Language switching is managed by i18n.js; this file remains language-neutral.
let deferredPrompt=null;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;$('installBtn').hidden=false});$('installBtn').onclick=async()=>{if(!deferredPrompt){toast('استخدم قائمة المتصفح ثم إضافة إلى الشاشة الرئيسية');return}deferredPrompt.prompt();deferredPrompt=null;$('installBtn').hidden=true};

// v7.0 — enhanced cross-section takeoff, material conversion and CSV workflow.
function xsFactors(){
  const saved=data.crossSectionFactors||{swell:0,shrink:0};
  const swell=Number($('xsSwell')?.value??saved.swell),shrink=Number($('xsShrink')?.value??saved.shrink);
  if(!Number.isFinite(swell)||swell<0||swell>200||!Number.isFinite(shrink)||shrink<0||shrink>100){
    toast('راجع معاملات الانتفاش والانكماش: الانتفاش 0–200% والانكماش 0–100%');return null;
  }
  return {swell:swell/100,shrink:shrink/100};
}
function xsResults(){
  const sections=[...(data.crossSections||[])].sort((a,b)=>Number(a.chain)-Number(b.chain));
  const f=xsFactors();if(!f)return null;
  let cut=0,fill=0,loose=0,usable=0,rawBalance=0,adjustedBalance=0;
  const intervals=[];
  sections.forEach((s,i)=>{
    if(i===sections.length-1)return;
    const n=sections[i+1],distance=Number(n.chain)-Number(s.chain);
    if(!(distance>0))throw new Error('ترتيب المحطات غير صحيح أو توجد محطة مكررة');
    const cv=(Number(s.cut)+Number(n.cut))/2*distance;
    const fv=(Number(s.fill)+Number(n.fill))/2*distance;
    const lv=cv*(1+f.swell),uv=cv*(1-f.shrink);
    cut+=cv;fill+=fv;loose+=lv;usable+=uv;rawBalance+=cv-fv;adjustedBalance+=uv-fv;
    intervals.push({from:s.chain,to:n.chain,distance,cut:cv,fill:fv,loose:lv,usable:uv,rawBalance,adjustedBalance});
  });
  return {sections,intervals,cut,fill,loose,usable,rawBalance,adjustedBalance,factors:f};
}
function renderCrossSections(){
  data.crossSections??=[];const rows=$('xsRows');if(!rows)return;rows.innerHTML='';
  const r=xsResults();if(!r)return;
  if(r.sections.length<2){const tr=document.createElement('tr'),td=document.createElement('td');td.colSpan=8;td.textContent='أضف قطاعين على الأقل لبدء حساب الحجوم.';tr.append(td)}
  r.sections.forEach((s,i)=>{
    const v=r.intervals[i],tr=document.createElement('tr');
    [fmt(s.chain,3),fmt(s.cut,3),fmt(s.fill,3),v?fmt(v.cut):'—',v?fmt(v.fill):'—',v?fmt(v.rawBalance):'—',v?fmt(v.adjustedBalance):'—'].forEach(x=>{const td=document.createElement('td');td.textContent=x;tr.append(td)});
    const td=document.createElement('td'),btn=document.createElement('button');btn.className='danger';btn.textContent='حذف';btn.dataset.xsDelete=s.id;td.append(btn);tr.append(td);rows.append(tr);
  });
  $('xsCutTotal').textContent=fmt(r.cut);$('xsFillTotal').textContent=fmt(r.fill);
  $('xsLooseTotal').textContent=fmt(r.loose);$('xsUsableTotal').textContent=fmt(r.usable);
  $('xsNetTotal')&&($('xsNetTotal').textContent=fmt(r.rawBalance));
  $('xsBalanceTotal').textContent=fmt(r.adjustedBalance);
}
function calculateCrossSections(){if((data.crossSections||[]).length<2){toast('أضف قطاعين مختلفي المحطة على الأقل');return}renderCrossSections();toast('تم تحديث الحصر والرصيد المعدل')}
if($('xsAdd'))$('xsAdd').onclick=()=>{
  const chain=num('xsChain'),cut=num('xsCut'),fill=num('xsFill');
  if(![chain,cut,fill].every(Number.isFinite)||chain<0||cut<0||fill<0){toast('أدخل قيماً صحيحة غير سالبة');return}
  data.crossSections??=[];if(data.crossSections.some(s=>Math.abs(Number(s.chain)-chain)<1e-9)){toast('رقم المحطة مسجل بالفعل');return}
  data.crossSections.push({id:`xs-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,chain,cut,fill});
  data.crossSections.sort((a,b)=>a.chain-b.chain);saveData();renderCrossSections();$('xsChain').value='';$('xsCut').value='0';$('xsFill').value='0';
};
if($('xsCalc'))$('xsCalc').onclick=calculateCrossSections;
data.crossSectionFactors??={swell:0,shrink:0};
if($('xsSwell'))$('xsSwell').value=String((Number(data.crossSectionFactors.swell)||0)*100);if($('xsShrink'))$('xsShrink').value=String((Number(data.crossSectionFactors.shrink)||0)*100);
['xsSwell','xsShrink'].forEach(id=>$(id)?.addEventListener('change',()=>{const value=Number($(id).value);if(!Number.isFinite(value))return;data.crossSectionFactors[id==='xsSwell'?'swell':'shrink']=value/100;saveData();renderCrossSections()}));
if($('xsRows'))$('xsRows').addEventListener('click',e=>{const b=e.target.closest('[data-xs-delete]');if(!b)return;data.crossSections=(data.crossSections||[]).filter(s=>s.id!==b.dataset.xsDelete);saveData();renderCrossSections()});
if($('xsClear'))$('xsClear').onclick=()=>{if(data.crossSections?.length&&confirm('هل تريد مسح جميع القطاعات العرضية؟')){data.crossSections=[];saveData();renderCrossSections()}};
if($('xsImportTemplate'))$('xsImportTemplate').onclick=()=>download(new Blob(['\uFEFFchainage,cut_area,fill_area\r\n0,0,0\r\n20,12.5,0\r\n40,18,2.5\r\n'],{type:'text/csv;charset=utf-8'}),'road-cross-sections-template.csv');
if($('xsImport'))$('xsImport').onchange=async e=>{
  const file=e.target.files?.[0];if(!file)return;
  try{
    const parsed=parseCSV((await file.text()).replace(/^\uFEFF/,''));if(parsed.length<2)throw new Error('empty');
    const headers=parsed.shift().map(x=>x.trim().toLowerCase().replace(/[\s-]+/g,'_'));
    const find=names=>headers.findIndex(h=>names.includes(h));
    const ci=find(['chainage','chainage_m','station','station_m','chain']);
    const cu=find(['cut_area','cut_area_m2','cut','excavation_area']);
    const fi=find(['fill_area','fill_area_m2','fill','embankment_area']);
    if([ci,cu,fi].some(x=>x<0))throw new Error('headers');
    const imported=parsed.map(row=>({chain:Number(row[ci]),cut:Number(row[cu]),fill:Number(row[fi])}));
    if(imported.some(x=>![x.chain,x.cut,x.fill].every(Number.isFinite)||x.chain<0||x.cut<0||x.fill<0))throw new Error('values');
    const seen=new Set((data.crossSections||[]).map(x=>Number(x.chain)));
    const unique=imported.filter(x=>{if(seen.has(x.chain))return false;seen.add(x.chain);return true});
    if(!unique.length)throw new Error('duplicates');
    data.crossSections??=[];data.crossSections.push(...unique.map(x=>({...x,id:`xs-${Date.now()}-${Math.random().toString(36).slice(2,8)}`})));
    data.crossSections.sort((a,b)=>a.chain-b.chain);saveData();renderCrossSections();toast(`تم استيراد ${unique.length} قطاعاً`);
  }catch(err){toast('تعذر الاستيراد. استخدم الأعمدة: chainage, cut_area, fill_area')}e.target.value='';
};
if($('xsExport'))$('xsExport').onclick=()=>{
  const r=xsResults();if(!r||r.sections.length<2){toast('أضف قطاعين على الأقل قبل التصدير');return}
  const rows=[['Chainage_m','Cut_Area_m2','Fill_Area_m2','Interval_Distance_m','Interval_Cut_Bank_m3','Interval_Cut_Loose_m3','Interval_Fill_Compacted_m3','Cumulative_Raw_Net_m3','Cumulative_Adjusted_Balance_m3']];
  r.sections.forEach((s,i)=>{const v=r.intervals[i];rows.push([s.chain,s.cut,s.fill,v?.distance??'',v?.cut??'',v?.loose??'',v?.fill??'',v?.rawBalance??'',v?.adjustedBalance??''])});
  const csv='\uFEFF'+rows.map(row=>row.map(csvCell).join(',')).join('\r\n');download(new Blob([csv],{type:'text/csv;charset=utf-8'}),'road-cross-section-takeoff-v7.csv');
};
if($('xsPrint'))$('xsPrint').onclick=()=>{
  const r=xsResults();if(!r||r.sections.length<2){toast('أضف قطاعين على الأقل قبل طباعة التقرير');return}
  const body=r.sections.map((s,i)=>{const v=r.intervals[i];return `<tr><td>${escapeHtml(s.chain)}</td><td>${escapeHtml(s.cut)}</td><td>${escapeHtml(s.fill)}</td><td>${v?fmt(v.cut):'—'}</td><td>${v?fmt(v.fill):'—'}</td><td>${v?fmt(v.adjustedBalance):'—'}</td></tr>`}).join('');
  const w=window.open('','_blank');if(!w){toast('اسمح بفتح نافذة التقرير');return}
  w.document.write(`<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><title>تقرير حصر القطاعات العرضية</title><style>body{font-family:Arial,sans-serif;padding:24px;color:#172536}h1{font-size:22px}table{border-collapse:collapse;width:100%;margin-top:18px}td,th{border:1px solid #9aa8b8;padding:8px;text-align:center}.summary{display:flex;gap:20px;flex-wrap:wrap;margin:16px 0}.summary div{padding:10px;border:1px solid #aaa}</style><h1>ROAD ENGINEERING PRO — تقرير حصر القطاعات العرضية</h1><p>Developer: Mostafa Daif · ${new Date().toLocaleString()}</p><p>Average End Area · Swell: ${r.factors.swell*100}% · Shrink: ${r.factors.shrink*100}%</p><div class="summary"><div>Cut Bank: ${fmt(r.cut)} m³</div><div>Cut Loose: ${fmt(r.loose)} m³</div><div>Fill: ${fmt(r.fill)} m³</div><div>Usable Cut: ${fmt(r.usable)} m³</div><div>Adjusted Balance: ${fmt(r.adjustedBalance)} m³</div></div><table><thead><tr><th>Chainage (m)</th><th>Cut Area (m²)</th><th>Fill Area (m²)</th><th>Interval Cut (m³)</th><th>Interval Fill (m³)</th><th>Adjusted Balance (m³)</th></tr></thead><tbody>${body}</tbody></table><p>تقرير حسابي مساعد. يجب التحقق من معاملات المواد وطريقة القياس المعتمدة بالمشروع.</p><script>window.onload=()=>window.print()<\/script></html>`);w.document.close();
};


// v8.0 — Road Quantity Master PRO, Quality Control PRO, Technical Office PRO.
function rmStationAreas(){
 const pts=data.roadMasterPoints||[],groups=new Map();
 pts.forEach(p=>{if(!groups.has(Number(p.chain)))groups.set(Number(p.chain),[]);groups.get(Number(p.chain)).push(p)});
 const stations=[];
 for(const [chain,arr] of [...groups.entries()].sort((a,b)=>a[0]-b[0])){
  arr.sort((a,b)=>Number(a.offset)-Number(b.offset));
  if(arr.length<2)continue;
  let cut=0,fill=0;
  for(let i=0;i<arr.length-1;i++){
   const a=arr[i],b=arr[i+1],dx=Number(b.offset)-Number(a.offset);
   if(!(dx>0))throw new Error('Offsets must be strictly increasing per station');
   const da=Number(a.existing)-Number(a.design),db=Number(b.existing)-Number(b.design);
   if(da>=0&&db>=0)cut+=(da+db)*dx/2;
   else if(da<=0&&db<=0)fill+=(-da-db)*dx/2;
   else {const frac=Math.abs(da)/(Math.abs(da)+Math.abs(db)),left=dx*frac,right=dx-left;if(da>0){cut+=da*left/2;fill+=(-db)*right/2}else{fill+=(-da)*left/2;cut+=db*right/2}}
  }
  stations.push({chain,points:arr.length,cut,fill});
 }
 return stations;
}
function rmVolumes(){const s=rmStationAreas(),vol=[];let cut=0,fill=0;for(let i=0;i<s.length-1;i++){const a=s[i],b=s[i+1],d=b.chain-a.chain;if(!(d>0))throw new Error('Duplicate or invalid chainage');const c=(a.cut+b.cut)/2*d,f=(a.fill+b.fill)/2*d;cut+=c;fill+=f;vol.push({from:a.chain,to:b.chain,distance:d,cut:c,fill:f,net:c-f})}return {stations:s,vol,cut,fill,net:cut-fill}}
function renderRoadMaster(){const body=$('rmRows');if(!body)return;try{const r=rmVolumes();body.innerHTML='';if(!r.stations.length)body.innerHTML='<tr><td colspan="5">أضف نقطتين على الأقل لكل محطة.</td></tr>';r.stations.forEach(s=>{const tr=document.createElement('tr');[fmt(s.chain,3),s.points,fmt(s.cut),fmt(s.fill)].forEach(v=>{const td=document.createElement('td');td.textContent=v;tr.append(td)});const td=document.createElement('td'),b=document.createElement('button');b.className='danger';b.textContent='حذف';b.dataset.rmDelete=s.chain;td.append(b);tr.append(td);body.append(tr)});$('rmStationCount').textContent=r.stations.length;$('rmCutTotal').textContent=fmt(r.cut);$('rmFillTotal').textContent=fmt(r.fill);$('rmNetTotal').textContent=fmt(r.net);const vb=$('rmVolumeRows');vb.innerHTML='';if(!r.vol.length)vb.innerHTML='<tr><td colspan="6">يلزم محطتان مكتملتان على الأقل.</td></tr>';r.vol.forEach(v=>{const tr=document.createElement('tr');[fmt(v.from),fmt(v.to),fmt(v.distance),fmt(v.cut),fmt(v.fill),fmt(v.net)].forEach(x=>{const td=document.createElement('td');td.textContent=x;tr.append(td)});vb.append(tr)})}catch(e){toast('راجع ترتيب الإزاحات والمحطات: '+e.message)}}
function rmAddPoints(rows){data.roadMasterPoints??=[];const staged=[];for(const r of rows){const p={chain:Number(r.chain),offset:Number(r.offset),existing:Number(r.existing),design:Number(r.design)};if(!Object.values(p).every(Number.isFinite)||p.chain<0)throw new Error('Invalid numeric point');staged.push(p)}const keys=new Set(data.roadMasterPoints.map(p=>`${p.chain}|${p.offset}`));for(const p of staged){const k=`${p.chain}|${p.offset}`;if(keys.has(k))continue;keys.add(k);data.roadMasterPoints.push(p)}data.roadMasterPoints.sort((a,b)=>a.chain-b.chain||a.offset-b.offset);saveData();renderRoadMaster()}
if($('rmAddPoint'))$('rmAddPoint').onclick=()=>{try{if(['rmChain','rmOffset','rmExisting','rmDesign'].some(id=>$(id).value.trim()===''))throw Error('missing');rmAddPoints([{chain:num('rmChain'),offset:num('rmOffset'),existing:num('rmExisting'),design:num('rmDesign')}]);['rmOffset','rmExisting','rmDesign'].forEach(id=>$(id).value='');toast('تمت إضافة نقطة القطاع')}catch(e){toast('أدخل المحطة والإزاحة والمناسيب كأرقام صحيحة')}};
if($('rmImport'))$('rmImport').onchange=async e=>{const f=e.target.files?.[0];if(!f)return;try{const rows=parseCSV((await f.text()).replace(/^\uFEFF/,''));const h=rows.shift().map(x=>x.trim().toLowerCase());const ix=['chainage','offset','existing_level','design_level'].map(k=>h.indexOf(k));if(ix.some(x=>x<0))throw Error('headers');rmAddPoints(rows.map(r=>({chain:r[ix[0]],offset:r[ix[1]],existing:r[ix[2]],design:r[ix[3]]})));toast('تم استيراد نقاط الرفع')}catch(err){toast('تعذر الاستيراد. راجع الأعمدة والقيم')}e.target.value=''};
if($('rmTemplate'))$('rmTemplate').onclick=()=>download(new Blob(['\uFEFFchainage,offset,existing_level,design_level\r\n0,-5,12.50,12.20\r\n0,0,12.60,12.30\r\n0,5,12.50,12.20\r\n20,-5,12.70,12.20\r\n20,0,12.80,12.30\r\n20,5,12.70,12.20\r\n'],{type:'text/csv;charset=utf-8'}),'road-master-points-template.csv');
if($('rmExport'))$('rmExport').onclick=()=>{try{const r=rmVolumes(),rows=[['chainage','point_count','cut_area_m2','fill_area_m2'],...r.stations.map(s=>[s.chain,s.points,s.cut,s.fill])];download(new Blob(['\uFEFF'+rows.map(x=>x.map(csvCell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}),'road-master-section-areas.csv')}catch(e){toast('تعذر حساب الحصر: '+e.message)}};
if($('rmClear'))$('rmClear').onclick=()=>{if(confirm('مسح جميع نقاط الرفع المساحي؟')){data.roadMasterPoints=[];saveData();renderRoadMaster()}};
if($('rmRows'))$('rmRows').onclick=e=>{const b=e.target.closest('[data-rm-delete]');if(!b)return;const ch=Number(b.dataset.rmDelete);data.roadMasterPoints=data.roadMasterPoints.filter(p=>Number(p.chain)!==ch);saveData();renderRoadMaster()};
if($('rmPrint'))$('rmPrint').onclick=()=>{try{const r=rmVolumes(),w=window.open('','_blank');if(!w){toast('اسمح بفتح نافذة التقرير');return}const rows=r.stations.map(s=>`<tr><td>${s.chain}</td><td>${s.points}</td><td>${fmt(s.cut)}</td><td>${fmt(s.fill)}</td></tr>`).join('');w.document.write(`<meta charset="utf-8"><title>Road Quantity Master Report</title><h1>ROAD ENGINEERING PRO — Road Quantity Master PRO</h1><p>Developer: Mostafa Daif · ${new Date().toLocaleString()}</p><p>Cut: ${fmt(r.cut)} m³ · Fill: ${fmt(r.fill)} m³ · Net: ${fmt(r.net)} m³</p><table border="1" cellpadding="7"><tr><th>Chainage</th><th>Points</th><th>Cut Area</th><th>Fill Area</th></tr>${rows}</table><script>window.onload=()=>window.print()<\/script>`);w.document.close()}catch(e){toast('راجع بيانات القطاعات')}};

let lastPriceAnalysis=null,lastPaymentPreview=null;
function renderTechnicalOffice(){const tl=$('taList'),pl=$('pcList');if(!tl||!pl)return;tl.innerHTML='';(data.priceAnalyses||[]).forEach((x,i)=>{const d=document.createElement('div');d.className='list-item';d.innerHTML=`<span><b>${escapeHtml(x.description)}</b><small>${escapeHtml(x.unit)} · سعر الوحدة ${fmt(x.unitRate)}</small></span><button data-ta-del="${i}">حذف</button>`;tl.append(d)});if(!tl.children.length)tl.textContent='لا توجد تحليلات محفوظة.';pl.innerHTML='';(data.paymentCertificates||[]).forEach((x,i)=>{const d=document.createElement('div');d.className='list-item';d.innerHTML=`<span><b>${escapeHtml(x.number||'مستخلص')}</b><small>${escapeHtml(x.date||'')} · صافي ${fmt(x.net)}</small></span><button data-pc-del="${i}">حذف</button>`;pl.append(d)});if(!pl.children.length)pl.textContent='لا توجد مستخلصات محفوظة.'}
if($('taCalc'))$('taCalc').onclick=()=>{const vals=['taMaterials','taLabor','taEquipment','taOther','taMarkup'].map(num);if(!vals.every(Number.isFinite)||vals.some(x=>x<0)||vals[4]>500){toast('راجع عناصر التكلفة ونسبة الإضافة');return}const direct=vals.slice(0,4).reduce((a,b)=>a+b,0),unitRate=direct*(1+vals[4]/100);lastPriceAnalysis={description:$('taDesc').value.trim(),unit:$('taUnit').value.trim(),materials:vals[0],labor:vals[1],equipment:vals[2],other:vals[3],markup:vals[4],direct,unitRate};out('taResult',`التكلفة المباشرة: ${fmt(direct)} لكل ${lastPriceAnalysis.unit}\nمصاريف وربح: ${fmt(unitRate-direct)}\nسعر الوحدة المقترح: ${fmt(unitRate)}\nالوصف: ${lastPriceAnalysis.description||'—'}`);$('taSave').disabled=!lastPriceAnalysis.description||!lastPriceAnalysis.unit};
if($('taSave'))$('taSave').onclick=()=>{if(!lastPriceAnalysis)return;data.priceAnalyses??=[];data.priceAnalyses.push({...lastPriceAnalysis,createdAt:new Date().toISOString()});saveData();renderTechnicalOffice();$('taSave').disabled=true;toast('تم حفظ تحليل السعر')};
function paymentPreview(){const prevByCode={};(data.paymentCertificates||[]).forEach(c=>(c.lines||[]).forEach(l=>prevByCode[l.code||l.description]=(prevByCode[l.code||l.description]||0)+l.currentQty));const lines=(data.boqItems||[]).map(b=>{const executed=Number(b.executed)||0,previous=prevByCode[b.code||b.description]||0,current=Math.max(0,executed-previous),amount=current*(Number(b.rate)||0);return {code:b.code,description:b.description,unit:b.unit,currentQty:current,rate:Number(b.rate)||0,amount}}).filter(x=>x.currentQty>0);const gross=lines.reduce((s,x)=>s+x.amount,0),ded=Number($('pcDeduction').value),tax=Number($('pcTax').value);if(!Number.isFinite(ded)||!Number.isFinite(tax)||ded<0||ded>100||tax<0||tax>100)throw Error('نسب الخصم والضريبة يجب أن تكون بين 0 و100');const deduction=gross*ded/100,taxAmount=(gross-deduction)*tax/100;return {number:$('pcNumber').value.trim(),date:$('pcDate').value,lines,gross,deduction,taxAmount,net:gross-deduction+taxAmount}};
if($('pcPreview'))$('pcPreview').onclick=()=>{try{lastPaymentPreview=paymentPreview();out('pcResult',`عدد البنود: ${lastPaymentPreview.lines.length}\nإجمالي الأعمال الحالية: ${fmt(lastPaymentPreview.gross)}\nالاستقطاعات: ${fmt(lastPaymentPreview.deduction)}\nالإضافة / الضريبة: ${fmt(lastPaymentPreview.taxAmount)}\nصافي المستخلص: ${fmt(lastPaymentPreview.net)}\nتنبيه: الكميات الحالية محسوبة من فرق التراكمي في BOQ والمستخلصات المحفوظة.`);$('pcSave').disabled=!lastPaymentPreview.number||!lastPaymentPreview.lines.length}catch(e){toast(e.message)}};
if($('pcSave'))$('pcSave').onclick=()=>{if(!lastPaymentPreview)return;data.paymentCertificates??=[];data.paymentCertificates.push({...lastPaymentPreview,createdAt:new Date().toISOString()});saveData();renderTechnicalOffice();$('pcSave').disabled=true;toast('تم حفظ المستخلص')};
if($('pcExport'))$('pcExport').onclick=()=>{const rows=[['certificate','date','item_code','description','unit','current_quantity','unit_rate','amount'],...(data.paymentCertificates||[]).flatMap(c=>(c.lines||[]).map(l=>[c.number,c.date,l.code,l.description,l.unit,l.currentQty,l.rate,l.amount]))];download(new Blob(['\uFEFF'+rows.map(r=>r.map(csvCell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}),'payment-certificates-v8.csv')};
document.addEventListener('click',e=>{const t=e.target.closest('[data-ta-del]');if(t){data.priceAnalyses.splice(Number(t.dataset.taDel),1);saveData();renderTechnicalOffice()}const c=e.target.closest('[data-pc-del]');if(c&&confirm('حذف المستخلص؟')){data.paymentCertificates.splice(Number(c.dataset.pcDel),1);saveData();renderTechnicalOffice()}});

function renderQualityRecords(){const q=$('qtList'),n=$('ncrList');if(!q||!n)return;q.innerHTML='';(data.qualityRecords||[]).forEach((x,i)=>{const d=document.createElement('div');d.className='list-item';d.innerHTML=`<span><b>${escapeHtml(x.type)}</b><small>${escapeHtml(x.location)} · ${escapeHtml(x.value)} · ${escapeHtml(x.statusLabel)} · ${escapeHtml(x.date||'')}</small></span><button data-qt-del="${i}">حذف</button>`;q.append(d)});if(!q.children.length)q.textContent='لا توجد نتائج اختبارات.';n.innerHTML='';(data.ncrRecords||[]).forEach((x,i)=>{const d=document.createElement('div');d.className='list-item';d.innerHTML=`<span><b>${escapeHtml(x.number)}</b><small>${escapeHtml(x.location)} · ${escapeHtml(x.status==='closed'?'مغلقة':'مفتوحة')} · ${escapeHtml(x.description)}</small></span><button data-ncr-toggle="${i}">${x.status==='closed'?'إعادة فتح':'إغلاق'}</button>`;n.append(d)});if(!n.children.length)n.textContent='لا توجد حالات NCR.'}
if($('qtAdd'))$('qtAdd').onclick=()=>{const type=$('qtType').value.trim(),location=$('qtLocation').value.trim(),value=$('qtValue').value,spec=$('qtSpec').value.trim();if(!type||!location||value===''||!spec){toast('أكمل نوع الاختبار والموقع والقيمة والمرجع');return}data.qualityRecords??=[];data.qualityRecords.push({type,location,value:Number(value),spec,status:$('qtStatus').value,statusLabel:$('qtStatus').selectedOptions[0].textContent,date:$('qtDate').value});saveData();renderQualityRecords();$('qtType').value='';$('qtValue').value='';toast('تم حفظ نتيجة الاختبار')};
if($('ncrAdd'))$('ncrAdd').onclick=()=>{const number=$('ncrNumber').value.trim(),location=$('ncrLocation').value.trim(),description=$('ncrDesc').value.trim();if(!number||!location||!description){toast('أدخل رقم NCR والموقع والوصف');return}data.ncrRecords??=[];data.ncrRecords.push({number,location,description,action:$('ncrAction').value,status:$('ncrStatus').value,date:new Date().toISOString()});saveData();renderQualityRecords();$('ncrNumber').value='';$('ncrDesc').value='';toast('تم تسجيل NCR')};
document.addEventListener('click',e=>{const q=e.target.closest('[data-qt-del]');if(q){data.qualityRecords.splice(Number(q.dataset.qtDel),1);saveData();renderQualityRecords()}const n=e.target.closest('[data-ncr-toggle]');if(n){const x=data.ncrRecords[Number(n.dataset.ncrToggle)];if(x){x.status=x.status==='closed'?'open':'closed';saveData();renderQualityRecords()}}});

// v9.0 — Material Control PRO: planned vs actual consumption tracking.
function renderMaterialUsage(){
 const rows=$('materialRows');if(!rows)return;const items=data.materialUsage||[];rows.innerHTML='';
 if(!items.length){rows.innerHTML='<tr><td colspan="8">لا توجد سجلات استهلاك.</td></tr>'}
 items.forEach((x,i)=>{const variance=Number(x.actual)-Number(x.planned),pct=Number(x.planned)>0?variance/Number(x.planned)*100:0;const tr=document.createElement('tr');[x.project,x.material,x.date,fmt(x.planned),fmt(x.actual),fmt(variance),`${fmt(pct,1)}%`].forEach(v=>{const td=document.createElement('td');td.textContent=v??'';tr.append(td)});const td=document.createElement('td'),b=document.createElement('button');b.className='danger';b.textContent='حذف';b.dataset.materialDelete=String(i);td.append(b);tr.append(td);rows.append(tr)});
 const planned=items.reduce((s,x)=>s+Number(x.planned||0),0),actual=items.reduce((s,x)=>s+Number(x.actual||0),0);
 $('matPlannedTotal').textContent=fmt(planned);$('matActualTotal').textContent=fmt(actual);$('matVarianceTotal').textContent=fmt(actual-planned);
}
if($('materialAdd'))$('materialAdd').onclick=()=>{const project=$('matProject').value.trim(),material=$('matName').value.trim(),unit=$('matUnit').value.trim(),planned=Number($('matPlanned').value),actual=Number($('matActual').value),date=$('matDate').value;if(!project||!material||!unit||!date||![planned,actual].every(Number.isFinite)||planned<0||actual<0){toast('أكمل بيانات الخامة والكميات والتاريخ بصورة صحيحة');return}data.materialUsage??=[];data.materialUsage.unshift({project,material,unit,planned,actual,date,createdAt:new Date().toISOString()});saveData();renderMaterialUsage();$('matName').value='';$('matPlanned').value='0';$('matActual').value='0';toast('تم حفظ متابعة استهلاك الخامة')};
if($('materialExport'))$('materialExport').onclick=()=>{const rows=[['project','material','unit','date','planned','actual','variance','variance_percent'],...(data.materialUsage||[]).map(x=>[x.project,x.material,x.unit,x.date,x.planned,x.actual,Number(x.actual)-Number(x.planned),Number(x.planned)>0?(Number(x.actual)-Number(x.planned))/Number(x.planned)*100:0])];download(new Blob(['\uFEFF'+rows.map(r=>r.map(csvCell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}),'material-consumption-v9.csv')};
document.addEventListener('click',e=>{const b=e.target.closest('[data-material-delete]');if(b){data.materialUsage.splice(Number(b.dataset.materialDelete),1);saveData();renderMaterialUsage()}});


// AI engineering assistant. The OpenAI secret is never stored in the client app.
const aiConversation=[];
function aiStatus(message,isError=false){const el=$('aiStatus');if(el){el.textContent=message;el.classList.toggle('error',isError)}}
function addAIMessage(role,text,sources=[]){
  const wrap=$('aiChat');if(!wrap)return;
  const item=document.createElement('div');item.className='ai-message '+(role==='user'?'user':'assistant');
  const title=document.createElement('b');title.textContent=role==='user'?'أنت':'المساعد الهندسي';
  item.append(title);
  if(role==='assistant'&&sources.length){
    const refs=document.createElement('small');refs.className='ai-source-list';
    refs.textContent='مراجع المكتبة المستخدمة: '+sources.join(' • ');
    item.append(refs);
  }
  const body=document.createElement('p');body.textContent=text;
  item.append(body);wrap.appendChild(item);wrap.scrollTop=wrap.scrollHeight;
}
// Retrieve exact entries from the app's built-in engineering library.
function retrieveLibraryContext(question){
  const terms=String(question||'').toLocaleLowerCase().match(/[\p{L}\p{N}]+/gu)||[];
  const fields=['title','description','execution','tests','equipment','acceptance'];
  const ranked=library.map(item=>{
    const text=fields.map(k=>String(item[k]||'')).join(' ').toLocaleLowerCase();
    let score=0;
    terms.forEach(term=>{if(term.length>1){if(String(item.title||'').toLocaleLowerCase().includes(term))score+=5;if(text.includes(term))score+=1}});
    if(terms.some(t=>['اختبار','test','فحص'].includes(t))&&/اختبار|test/i.test(item.title))score+=2;
    return {item,score};
  }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,5);
  return ranked.map(({item})=>({
    title:String(item.title||'').slice(0,180),
    description:String(item.description||'').slice(0,600),
    execution:String(item.execution||'').slice(0,1300),
    tests:String(item.tests||'').slice(0,1000),
    equipment:String(item.equipment||'').slice(0,700),
    acceptance:String(item.acceptance||'').slice(0,700)
  }));
}
async function sendAIQuestion(){
  const prompt=$('aiPrompt')?.value.trim();
  if(!prompt){aiStatus('اكتب السؤال أولاً.',true);return}
  if(prompt.length>4000){aiStatus('السؤال طويل جداً؛ الحد الأقصى 4000 حرف.',true);return}
  if(!navigator.onLine){aiStatus('المساعد الذكي يحتاج إلى اتصال بالإنترنت.',true);return}
  if(!cloudClient){aiStatus('اضبط اتصال Supabase من الإعدادات أولاً.',true);return}
  const {data:{session}}=await cloudClient.auth.getSession();
  if(!session){aiStatus('سجّل الدخول بالبريد الإلكتروني من قسم الإعدادات أولاً.',true);return}
  const send=$('aiSend');send.disabled=true;addAIMessage('user',prompt);$('aiPrompt').value='';
  aiConversation.push({role:'user',content:prompt});
  aiStatus('جارٍ إعداد الإجابة الهندسية...');
  try{
    const libraryContext=retrieveLibraryContext(prompt);
    const {data,error}=await cloudClient.functions.invoke('road-ai-assistant',{body:{messages:aiConversation.slice(-10),library_context:libraryContext}});
    if(error)throw error;
    const answer=String(data?.answer||'').trim();
    if(!answer)throw new Error('لم تصل إجابة من خدمة الذكاء الاصطناعي.');
    aiConversation.push({role:'assistant',content:answer});addAIMessage('assistant',answer,Array.isArray(data?.sources)?data.sources:[]);
    aiStatus('تمت الإجابة. راجع دائماً مواصفات المشروع والكود المعتمد قبل التنفيذ.');
  }catch(err){
    aiStatus('تعذر الاتصال بالمساعد: '+(err?.message||String(err))+' — تأكد من نشر Edge Function وضبط OPENAI_API_KEY.',true);
    aiConversation.pop();
  }finally{send.disabled=false}
}
if($('aiSend'))$('aiSend').onclick=sendAIQuestion;
if($('aiPrompt'))$('aiPrompt').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendAIQuestion()}});
if($('aiClear'))$('aiClear').onclick=()=>{aiConversation.length=0;$('aiChat').innerHTML='<div class="ai-message assistant"><b>المساعد الهندسي</b><p>تم مسح المحادثة. اكتب سؤالك الجديد.</p></div>';aiStatus('المحادثة الجديدة جاهزة.')};
document.querySelectorAll('[data-ai-example]').forEach(b=>b.onclick=()=>{$('aiPrompt').value=b.dataset.aiExample;$('aiPrompt').focus()});

function init(){data.roadMasterPoints??=[];data.qualityRecords??=[];data.ncrRecords??=[];data.priceAnalyses??=[];data.paymentCertificates??=[];renderRoadMaster();renderTechnicalOffice();renderQualityRecords();data.boqItems??=[];data.crossSections??=[];renderCrossSections();renderSmartPlans();renderProjects();renderTasks();renderReports();renderStock();renderMachines();refreshChecks();renderLibrary();renderBOQ();renderMaterialUsage();updateV4Dashboard();$('projectCount').textContent=data.projects.length;$('reportCount').textContent=data.reports.length;if(localStorage.getItem('rep_dark')==='1')document.body.classList.add('dark')}
if($('dDate'))$('dDate').value=new Date().toISOString().slice(0,10);if($('matDate'))$('matDate').value=new Date().toISOString().slice(0,10);
updateNetworkStatus();initCloud();
{const em=window.REP_CONFIG?.supportEmail,sm=$('supportMail');if(em&&sm){sm.href='mailto:'+em;sm.textContent=em;$('supportRow').hidden=false}}
if('serviceWorker'in navigator && location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
init();
if(window.REP_ADMOB?.isNative?.()){if($('adsPanel'))$('adsPanel').hidden=false;document.body.style.paddingBottom='64px';setAdmobStatus('تم اكتشاف Android. جارٍ طلب إعلان البانر بعد فحص الموافقة.');window.REP_ADMOB.startBanner().then(()=>setAdmobStatus('تم طلب إعلان البانر. ظهور الإعلان يعتمد على الموافقة وتوفر الإعلانات.')).catch(err=>setAdmobStatus('لم يتم عرض البانر: '+(err?.message||String(err)),true));}
