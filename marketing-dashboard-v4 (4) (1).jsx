import { useState, useEffect } from "react";

// ─── TOKENS ───────────────────────────────────────────────────────────────────
const C = {
  navy:"#0B1E3D",blue:"#1B4FA8",light:"#3B82F6",accent:"#00C2FF",
  bg:"#EFF4FB",white:"#FFFFFF",border:"#D1DCF0",slate:"#94A3B8",
  text:"#1E293B",muted:"#64748B",surface:"#F8FAFC",
  green:"#10B981",greenBg:"#D1FAE5",greenText:"#065F46",
  yellow:"#F59E0B",yellowBg:"#FEF3C7",yellowText:"#92400E",
  red:"#EF4444",redBg:"#FEE2E2",redText:"#991B1B",
  purple:"#7C3AED",purpleBg:"#EDE9FE",purpleText:"#5B21B6",
  teal:"#0D9488",tealBg:"#CCFBF1",
};

const ST = {
  green:{label:"On Track",bg:C.greenBg,color:C.greenText,dot:C.green},
  yellow:{label:"At Risk",bg:C.yellowBg,color:C.yellowText,dot:C.yellow},
  red:{label:"Off Track",bg:C.redBg,color:C.redText,dot:C.red},
  gray:{label:"Not Set",bg:"#F1F5F9",color:C.slate,dot:"#CBD5E1"},
  blue:{label:"Planned",bg:"#DBEAFE",color:"#1E40AF",dot:C.light},
};

// ─── DATA ─────────────────────────────────────────────────────────────────────
const TEAM = [
  {name:"Mass Engagement",       role:"VP Mass Engagement",      bet:"Scale Mass Engagement"},
  {name:"Brand Partnerships",    role:"Brand Partnerships",      bet:"Scale Mass Engagement"},
  {name:"Creative & Campaigns",  role:"Creative & Campaigns",    bet:"Revitalize Brand"},
  {name:"Product",               role:"Product",                 bet:"Product Methodology"},
  {name:"Strategy & Insights",   role:"Strategy & Insights",     bet:"Activate Insights"},
  {name:"Digital",               role:"Digital",                 bet:"Unify Marketing Framework"},
  {name:"Story & Media",         role:"Story & Media Relations", bet:"Revitalize Brand"},
  {name:"Comms",                 role:"Communications",          bet:"Unify Marketing Framework"},
  {name:"Mktg Enablement",       role:"Marketing Enablement",    bet:"Unify Marketing Framework"},
  {name:"Signature Events",      role:"Signature Events",        bet:"Scale Mass Engagement"},
];

const BETS = [
  {id:"mass",     label:"Scale Mass Engagement",     target:"$12.4M FY27",            icon:"📈"},
  {id:"framework",label:"Unify Marketing Framework",  target:">80% roadmap milestones",icon:"🏗️"},
  {id:"product",  label:"Product Methodology",        target:"FP revitalization Q2",   icon:"🎯"},
  {id:"brand",    label:"Revitalize Brand",           target:"3% unaided awareness",   icon:"✨"},
  {id:"insights", label:"Activate Insights",          target:"Unified insights engine",icon:"🔍"},
];

const CAMPAIGNS_INIT = [
  {id:"wc",  name:"World Cup / Summer",    owner:"Creative & Campaigns",launch:"Jun 2026",status:"yellow",kpi:"10% awareness lift",   progress:"Creative brief in review",budget:""},
  {id:"fp",  name:"Freedom Partners Revamp",owner:"Product",           launch:"Apr 2026",status:"green", kpi:"FP retention +15%",    progress:"Messaging guide drafted",  budget:""},
  {id:"eoy", name:"End of Year Campaign",  owner:"Creative & Campaigns",launch:"Nov 2026",status:"blue",  kpi:"Revenue + acquisition", progress:"Planning phase",          budget:""},
  {id:"p2p", name:"Peer to Peer",          owner:"Mass Engagement",     launch:"Sep 2026",status:"blue",  kpi:"New donor acquisition", progress:"Not started",             budget:""},
];

const CALENDAR = [
  {date:"Apr 20–24",label:"GMLT Retreat — Palo Alto",   type:"internal",days:19},
  {date:"Jun 1",    label:"FP Revamp Launch",            type:"product",  days:61},
  {date:"Jun 14",   label:"World Cup Begins",            type:"campaign", days:74},
  {date:"Sep 2026", label:"Advocacy Summit 2026",        type:"event",    days:153},
  {date:"Oct 2026", label:"Cornerstone 2026",            type:"event",    days:183},
  {date:"Nov 2026", label:"End of Year Launch",          type:"campaign", days:214},
  {date:"Dec 2026", label:"Giving Tuesday",              type:"campaign", days:245},
];

const ROADMAP = [
  {s:1,label:"Strengthen Brand Architecture",  st:"done"},
  {s:1,label:"Audit PR Capability",            st:"done"},
  {s:1,label:"Implement Marketing Framework",  st:"done"},
  {s:1,label:"Story Pipeline Audit",           st:"done"},
  {s:1,label:"Donor Data Audit",               st:"done"},
  {s:1,label:"Story Revitalization Strategy",  st:"done"},
  {s:1,label:"Marketing Measurement Baseline", st:"inprogress"},
  {s:2,label:"Global Digital Strategy",        st:"inprogress"},
  {s:2,label:"PR Strategy Roll Out",           st:"done"},
  {s:2,label:"Story Asset Refresh",            st:"inprogress"},
  {s:2,label:"Global Marketing Dashboard",     st:"inprogress"},
  {s:2,label:"Product Revitalization — FP+",   st:"inprogress"},
  {s:2,label:"Global Segmentation",            st:"done"},
  {s:2,label:"Brand Refresh",                  st:"inprogress"},
  {s:3,label:"Journey Mapping",                st:"planned"},
  {s:3,label:"Roll Out Messaging Platform",    st:"planned"},
  {s:3,label:"Geographic Tailoring",           st:"inprogress"},
  {s:3,label:"Personalization",                st:"planned"},
  {s:3,label:"Product Expansion",              st:"planned"},
];

// Mock API data
const MOCK_API = {
  meta:{spend:"5,840",impressions:"218,400",ctr:"1.9",conversions:"24",cpa:"243",ctrPrev:"1.6",cpaPrev:"271",pulled:null},
  google:{spend:"3,220",impressions:"88,600",ctr:"2.4",conversions:"17",cpa:"189",ctrPrev:"2.1",cpaPrev:"210",pulled:null},
  sfmc:{openRate:"26.3",ctr:"3.8",sent:"14,200",listSize:"87,400",unsub:"0.18",openPrev:"24.1",ctrPrev:"3.2",pulled:null},
  web:{sessions:"48,200",donationCvr:"2.8",avgTime:"2:34",bounce:"54",mobile:"62",sessionsPrev:"44,100",cvrPrev:"2.3",pulled:null},
  hootsuite:{
    instagram:{followers:"42,800",growth:"+340",engRate:"3.2",engPrev:"2.9",reach:"86,400",impressions:"124,200",posts:8,topPost:"Freedom Partners story — 4.8% eng."},
    facebook:{followers:"128,400",growth:"+180",engRate:"1.4",engPrev:"1.2",reach:"94,600",impressions:"210,800",posts:6,topPost:"Kershaw World Cup video — 2.1% eng."},
    pulled:null
  },
};

// ─── Q&A QUESTIONS ────────────────────────────────────────────────────────────
const buildQA = () => [
  {id:"period",      section:"Setup",        icon:"📅", q:"What reporting period is this?",                            hint:"e.g. April W1 · Apr 1–7",         type:"text"},
  {id:"massRev",     section:"Revenue",      icon:"💰", q:"Mass Engagement revenue so far this period?",              hint:"e.g. $3,200,000",                  type:"text"},
  {id:"brandRev",    section:"Revenue",      icon:"💰", q:"Brand Partnerships revenue this period?",                  hint:"e.g. $420,000",                    type:"text"},
  {id:"newDonors",   section:"Revenue",      icon:"👥", q:"New donors acquired this period?",                         hint:"e.g. 142",                         type:"text"},
  {id:"fpActive",    section:"Revenue",      icon:"🎯", q:"Total active Freedom Partners right now?",                 hint:"e.g. 8,240",                       type:"text"},
  {id:"retention90", section:"Revenue",      icon:"📊", q:"Current 90-day donor retention rate?",                     hint:"e.g. 68%",                         type:"text"},
  {id:"bpPipeline",  section:"Partnerships", icon:"🤝", q:"Active partnership prospects in pipeline?",                hint:"e.g. 14 prospects",                type:"text"},
  {id:"bpActivation",section:"Partnerships", icon:"🗓️", q:"Major partner activations in the next 30 days?",           hint:"e.g. Kershaw World Cup launch",     type:"text"},
  {id:"bpNotes",     section:"Partnerships", icon:"📝", q:"Any partnership wins or risks to flag?",                   hint:"Optional — skip if none...",       type:"text",optional:true},
  ...CAMPAIGNS_INIT.slice(0,2).map(c=>({
    id:`camp_${c.id}`, section:"Campaigns", icon:"📣",
    q:`${c.name} — status and one sentence on where things stand?`,
    hint:"e.g. Creative brief approved, in production", type:"statusNote",
  })),
  ...TEAM.map(t=>({
    id:`team_${t.name}`,section:"Team",icon:"👤",
    q:`${t.name} — status and key focus this week?`,
    hint:"One sentence on what they're working on...", type:"statusNote",
  })),
  ...BETS.map(b=>({
    id:`bet_${b.id}`,section:"Strategy",icon:b.icon,
    q:`${b.label} — status and one sentence on progress?`,
    hint:"What moved forward this period?", type:"statusNote",
  })),
  {id:"watchItems",  section:"Wrap-up",      icon:"⚠️", q:"Any key risks or watch items for Ben?",                    hint:"Optional — anything needing his attention...",type:"text",optional:true},
];

const QUESTIONS = buildQA();
const SECTIONS = [...new Set(QUESTIONS.map(q=>q.section))];

// ─── INIT ─────────────────────────────────────────────────────────────────────
const initAnswers = () => QUESTIONS.reduce((a,q)=>({...a,[q.id]:q.type==="statusNote"?{status:"gray",note:""}:""}),{});
const initBets    = () => BETS.reduce((a,b)=>({...a,[b.id]:{status:"gray",notes:"",progress:""}}),{});
const initTeam    = () => TEAM.reduce((a,t)=>({...a,[t.name]:{status:"gray",focus:"",blocker:""}}),{});
const initRev     = () => ({massRevenue:"",brandRevenue:"",newDonors:"",newDonorsPrev:"",fpActive:"",fpActivePrev:"",retention90:"",recurringPct:"",newFP:"",newFPPrev:"",ltv:"",ltvMeta:"",ltvGoogle:"",ltvEvents:"",ltvEmail:"",ltvOrganic:""});

// ─── MICRO COMPONENTS ─────────────────────────────────────────────────────────
const Dot = ({s})=><span style={{width:8,height:8,borderRadius:"50%",background:ST[s]?.dot||ST.gray.dot,display:"inline-block",flexShrink:0}}/>;
const Badge = ({s})=>{const st=ST[s]||ST.gray;return<span style={{padding:"3px 9px",borderRadius:20,fontSize:10,fontWeight:700,background:st.bg,color:st.color,letterSpacing:"0.04em",whiteSpace:"nowrap"}}>{st.label}</span>;};
const Card = ({children,style})=><div style={{background:C.white,border:`1.5px solid ${C.border}`,borderRadius:12,padding:"18px 20px",...style}}>{children}</div>;
const SLabel = ({children,color})=><div style={{fontSize:10,fontWeight:700,letterSpacing:"0.12em",textTransform:"uppercase",color:color||C.slate,marginBottom:10}}>{children}</div>;
const STitle = ({children})=><div style={{fontSize:15,fontWeight:700,color:C.navy,marginBottom:14,letterSpacing:"-0.01em"}}>{children}</div>;

const Trend = ({val,prev,invert,unit=""})=>{
  if(!val||!prev)return null;
  const v=parseFloat(String(val).replace(/[^0-9.]/g,"")),p=parseFloat(String(prev).replace(/[^0-9.]/g,""));
  if(isNaN(v)||isNaN(p)||p===0)return null;
  const pct=Math.round(((v-p)/p)*100),up=pct>=0,good=invert?!up:up;
  return<span style={{fontSize:10,fontWeight:700,color:good?C.green:C.red,marginLeft:4}}>{up?"▲":"▼"}{Math.abs(pct)}%</span>;
};

const MetricTile = ({label,value,prev,invert,unit="",sub})=>(
  <div style={{background:C.surface,borderRadius:8,padding:"12px 14px"}}>
    <div style={{fontSize:9,fontWeight:700,letterSpacing:"0.08em",textTransform:"uppercase",color:C.slate,marginBottom:5}}>{label}</div>
    <div style={{display:"flex",alignItems:"baseline",gap:2}}>
      <span style={{fontSize:20,fontWeight:800,color:C.navy}}>{value||"—"}</span>
      {unit&&<span style={{fontSize:11,color:C.muted,marginLeft:1}}>{unit}</span>}
      {prev&&<Trend val={value} prev={prev} invert={invert}/>}
    </div>
    {sub&&<div style={{fontSize:10,color:C.muted,marginTop:2}}>{sub}</div>}
    {prev&&<div style={{fontSize:9,color:C.slate,marginTop:2}}>Prev: {prev}{unit}</div>}
  </div>
);

const Bar = ({value,target,color=C.blue,label})=>{
  const pct=Math.min(100,target>0?Math.round((parseFloat(String(value||0).replace(/[^0-9.]/g,""))/target)*100):0);
  return(
    <div style={{marginBottom:12}}>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
        {label&&<span style={{fontSize:11,color:C.text,fontWeight:600}}>{label}</span>}
        <span style={{fontSize:11,fontWeight:700,color:C.navy}}>{pct}%</span>
      </div>
      <div style={{height:6,background:"#E2E8F0",borderRadius:99,overflow:"hidden"}}>
        <div style={{height:"100%",width:`${pct}%`,background:color,borderRadius:99,transition:"width 0.6s"}}/>
      </div>
    </div>
  );
};

const DataBadge = ({label,status,time})=>(
  <div style={{display:"flex",alignItems:"center",gap:5}}>
    <span style={{width:7,height:7,borderRadius:"50%",background:status==="connected"?C.green:status==="loading"?C.yellow:"#CBD5E1",display:"inline-block",flexShrink:0}}/>
    <span style={{fontSize:11,color:status==="connected"?C.greenText:C.muted,fontWeight:600}}>{label}</span>
    {time&&<span style={{fontSize:10,color:C.slate}}>· {time}</span>}
  </div>
);

const InsightBox = ({text,loading})=>{
  if(!text&&!loading)return null;
  return(
    <div style={{background:"#EFF6FF",border:"1px solid #BFDBFE",borderRadius:10,padding:"12px 14px",marginTop:14}}>
      <div style={{fontSize:9,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:C.light,marginBottom:5}}>AI Insight</div>
      <div style={{fontSize:13,color:C.text,lineHeight:1.65}}>{loading?"Analyzing...":text}</div>
    </div>
  );
};

const StatusPill = ({status,onChange})=>(
  <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
    {["green","yellow","red"].map(k=>{const s=ST[k];return(
      <button key={k} onClick={()=>onChange(k)} style={{padding:"4px 12px",borderRadius:20,fontSize:11,fontWeight:700,cursor:"pointer",border:"none",fontFamily:"inherit",background:status===k?s.bg:"#F1F5F9",color:status===k?s.color:C.slate,outline:status===k?`2px solid ${s.dot}`:"none",outlineOffset:1}}>{s.label}</button>
    );})}
  </div>
);

// ─── Q&A WIZARD ───────────────────────────────────────────────────────────────
function QaWizard({answers,setAnswers,onComplete,reportPeriod,setReportPeriod}) {
  const [step,setStep]=useState(0);
  const [saved,setSaved]=useState(false);
  const q=QUESTIONS[step];
  const total=QUESTIONS.length;
  const sectionIdx=SECTIONS.indexOf(q.section);
  const sectionCount=QUESTIONS.filter(x=>x.section===q.section).length;
  const sectionStep=QUESTIONS.filter((x,i)=>x.section===q.section&&i<step).length+1;

  const pct=Math.round(((step)/(total))*100);

  const upd=(val)=>setAnswers(p=>({...p,[q.id]:val}));
  const next=()=>{if(step<total-1)setStep(s=>s+1);else complete();};
  const back=()=>{if(step>0)setStep(s=>s-1);};

  const complete=async()=>{
    // Sync period from answers
    if(answers.period)setReportPeriod(answers.period);
    // Save to storage
    try{await window.storage.set("qa_answers",JSON.stringify(answers));}catch(e){}
    setSaved(true);
    onComplete(answers);
  };

  const canNext=()=>{
    if(q.optional)return true;
    if(q.type==="statusNote"){const v=answers[q.id];return v&&v.status&&v.status!=="gray";}
    return answers[q.id]&&String(answers[q.id]).trim().length>0;
  };

  // Load persisted answers on mount
  useEffect(()=>{
    (async()=>{
      try{
        const res=await window.storage.get("qa_answers");
        if(res?.value){const saved=JSON.parse(res.value);setAnswers(p=>({...p,...saved}));}
      }catch(e){}
    })();
  },[]);

  if(saved)return(
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",minHeight:440,gap:16,textAlign:"center",padding:"0 20px"}}>
      <div style={{width:64,height:64,borderRadius:"50%",background:C.greenBg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:28}}>✓</div>
      <div style={{fontSize:20,fontWeight:800,color:C.navy}}>All done.</div>
      <div style={{fontSize:14,color:C.muted,maxWidth:360,lineHeight:1.75}}>Dashboard is updated for <strong style={{color:C.text}}>{answers.period||"this period"}</strong>. Answers saved — next period, you only update what changed.</div>
      <div style={{background:C.surface,border:`1.5px solid ${C.border}`,borderRadius:10,padding:"12px 20px",fontSize:12,color:C.muted,marginTop:8}}>Switch to <strong style={{color:C.navy}}>CMO View</strong> and hit Generate Report.</div>
    </div>
  );

  return(
    <div style={{maxWidth:600,margin:"0 auto"}}>
      {/* Progress */}
      <div style={{marginBottom:24}}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:8,flexWrap:"wrap",gap:8}}>
          <div style={{display:"flex",gap:6,alignItems:"center"}}>
            {SECTIONS.map((s,i)=>(
              <div key={s} style={{display:"flex",alignItems:"center",gap:4}}>
                <div style={{width:8,height:8,borderRadius:"50%",background:i<sectionIdx?C.green:i===sectionIdx?C.blue:"#E2E8F0"}}/>
                {i<SECTIONS.length-1&&<div style={{width:16,height:1.5,background:i<sectionIdx?C.green:"#E2E8F0"}}/>}
              </div>
            ))}
          </div>
          <span style={{fontSize:11,color:C.muted}}>{step+1} of {total}</span>
        </div>
        <div style={{height:4,background:"#E2E8F0",borderRadius:99,overflow:"hidden"}}>
          <div style={{height:"100%",width:`${pct}%`,background:`linear-gradient(90deg,${C.blue},${C.accent})`,borderRadius:99,transition:"width 0.3s"}}/>
        </div>
        <div style={{display:"flex",justifyContent:"space-between",marginTop:5}}>
          <span style={{fontSize:10,fontWeight:700,color:C.light,letterSpacing:"0.1em",textTransform:"uppercase"}}>{q.section}</span>
          <span style={{fontSize:10,color:C.slate}}>{sectionStep} of {sectionCount} in this section</span>
        </div>
      </div>

      {/* Question card */}
      <div style={{background:C.white,border:`1.5px solid ${C.border}`,borderRadius:16,padding:"32px 28px",marginBottom:16,minHeight:260}}>
        <div style={{fontSize:28,marginBottom:16}}>{q.icon}</div>
        <div style={{fontSize:18,fontWeight:700,color:C.navy,lineHeight:1.4,marginBottom:24}}>{q.q}</div>
        {q.optional&&<div style={{fontSize:11,color:C.slate,marginBottom:12,fontStyle:"italic"}}>Optional — tap Skip to move on.</div>}

        {q.type==="text"&&(
          <input type="text" value={answers[q.id]||""} onChange={e=>upd(e.target.value)} placeholder={q.hint}
            autoFocus
            style={{width:"100%",border:`2px solid ${C.border}`,borderRadius:10,padding:"12px 14px",fontSize:14,fontFamily:"inherit",color:C.text,outline:"none",boxSizing:"border-box",background:C.surface}}
            onFocus={e=>e.target.style.borderColor=C.light} onBlur={e=>e.target.style.borderColor=C.border}
            onKeyDown={e=>{if(e.key==="Enter"&&canNext())next();}}
          />
        )}

        {q.type==="statusNote"&&(
          <div>
            <div style={{marginBottom:14}}>
              <StatusPill status={answers[q.id]?.status||"gray"} onChange={v=>upd({...answers[q.id],status:v})}/>
            </div>
            <input type="text" value={answers[q.id]?.note||""} onChange={e=>upd({...answers[q.id],note:e.target.value})} placeholder={q.hint}
              style={{width:"100%",border:`2px solid ${C.border}`,borderRadius:10,padding:"11px 14px",fontSize:13,fontFamily:"inherit",color:C.text,outline:"none",boxSizing:"border-box",background:C.surface}}
              onFocus={e=>e.target.style.borderColor=C.light} onBlur={e=>e.target.style.borderColor=C.border}
            />
          </div>
        )}
      </div>

      {/* Nav */}
      <div style={{display:"flex",gap:10,justifyContent:"space-between"}}>
        <button onClick={back} disabled={step===0} style={{padding:"11px 20px",background:"transparent",color:step===0?C.slate:C.blue,border:`1.5px solid ${step===0?C.border:C.blue}`,borderRadius:9,fontSize:12,fontWeight:700,cursor:step===0?"not-allowed":"pointer",fontFamily:"inherit",opacity:step===0?0.4:1}}>← Back</button>
        <div style={{display:"flex",gap:8}}>
          {q.optional&&<button onClick={next} style={{padding:"11px 20px",background:C.surface,color:C.muted,border:`1.5px solid ${C.border}`,borderRadius:9,fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>Skip</button>}
          <button onClick={next} disabled={!canNext()} style={{padding:"11px 28px",background:canNext()?C.blue:"#CBD5E1",color:C.white,border:"none",borderRadius:9,fontSize:12,fontWeight:700,cursor:canNext()?"pointer":"not-allowed",fontFamily:"inherit",letterSpacing:"0.05em"}}>
            {step===total-1?"Submit ✓":"Next →"}
          </button>
        </div>
      </div>

      <div style={{textAlign:"center",marginTop:16,fontSize:11,color:C.slate}}>
        Answers auto-save between periods — next time, only update what changed.
      </div>
    </div>
  );
}

// ─── API PANEL ─────────────────────────────────────────────────────────────────
function ApiPanel({apiData,setApiData,apiStatus,setApiStatus}) {
  const pull=async(src)=>{
    setApiStatus(p=>({...p,[src]:"loading"}));
    await new Promise(r=>setTimeout(r,1000+Math.random()*700));
    setApiData(p=>({...p,[src]:{...MOCK_API[src],pulled:new Date().toLocaleTimeString()}}));
    setApiStatus(p=>({...p,[src]:"connected"}));
  };
  const pullAll=()=>["meta","google","sfmc","web","hootsuite"].forEach(pull);
  const allDone=["meta","google","sfmc","web","hootsuite"].every(k=>apiStatus[k]==="connected");
  const sources=[
    {key:"meta",   label:"Meta Ads",    icon:"📘"},
    {key:"google", label:"Google Ads",  icon:"🔵"},
    {key:"sfmc",   label:"Salesforce MC",icon:"☁️"},
    {key:"web",    label:"IJM.org/GA4", icon:"🌐"},
    {key:"hootsuite",label:"Hootsuite", icon:"🦉"},
  ];
  return(
    <div style={{background:C.surface,border:`1.5px solid ${C.border}`,borderRadius:12,padding:"14px 16px",marginBottom:16}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10,flexWrap:"wrap",gap:8}}>
        <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
          {sources.map(s=><DataBadge key={s.key} label={s.label} status={apiStatus[s.key]} time={apiData[s.key]?.pulled}/>)}
          <DataBadge label="Q&A Input" status="connected" time="This period"/>
        </div>
        <button onClick={pullAll} disabled={allDone} style={{padding:"7px 14px",background:allDone?"#E2E8F0":C.blue,color:allDone?C.slate:C.white,border:"none",borderRadius:7,fontSize:11,fontWeight:700,cursor:allDone?"default":"pointer",fontFamily:"inherit",letterSpacing:"0.05em"}}>
          {allDone?"✓ All Connected":"⟳ Pull All"}
        </button>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:8}}>
        {sources.map(s=>{
          const st=apiStatus[s.key],d=apiData[s.key];
          const preview=d?(s.key==="meta"||s.key==="google"?`$${d.spend} · ${d.ctr}% CTR · $${d.cpa} CPA`:s.key==="sfmc"?`${d.openRate}% open · ${d.ctr}% CTR`:s.key==="hootsuite"?`IG ${d.instagram?.engRate}% eng`:s.key==="web"?`${d.sessions} sessions · ${d.donationCvr}% CVR`:""):"";
          return(
            <div key={s.key} style={{background:C.white,border:`1.5px solid ${st==="connected"?C.greenBg:C.border}`,borderRadius:8,padding:"8px 10px"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:5}}>
                <span style={{fontSize:14}}>{s.icon}</span>
                <button onClick={()=>pull(s.key)} style={{padding:"2px 7px",background:"#F1F5F9",border:"none",borderRadius:4,fontSize:9,fontWeight:700,cursor:"pointer",color:C.muted,fontFamily:"inherit"}}>{st==="loading"?"...":"Pull"}</button>
              </div>
              <div style={{fontSize:10,fontWeight:700,color:C.navy,marginBottom:2}}>{s.label}</div>
              <div style={{fontSize:9,color:st==="loading"?C.yellow:st==="connected"?C.muted:C.slate,lineHeight:1.5}}>{st==="loading"?"Fetching...":st==="connected"?preview:"Not pulled"}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── OVERVIEW TAB ─────────────────────────────────────────────────────────────
function OverviewTab({overview,answers,betsData,apiData,apiStatus,setApiData,setApiStatus,reportPeriod,setReportPeriod,generating,onGenerate}) {
  const teamStatus=TEAM.map(t=>({...t,status:answers[`team_${t.name}`]?.status||"gray",note:answers[`team_${t.name}`]?.note||""}));
  const atRisk=teamStatus.filter(t=>t.status==="yellow"||t.status==="red");
  const onTrack=teamStatus.filter(t=>t.status==="green").length;
  const betsOk=BETS.filter(b=>answers[`bet_${b.id}`]?.status==="green").length;
  const massTarget=12400000,brandTarget=2600000;
  const massVal=parseFloat(String(answers.massRev||"").replace(/[^0-9.]/g,"")||0);
  const brandVal=parseFloat(String(answers.brandRev||"").replace(/[^0-9.]/g,"")||0);
  const massPct=Math.min(100,Math.round((massVal/massTarget)*100));
  const brandPct=Math.min(100,Math.round((brandVal/brandTarget)*100));

  return(
    <div>
      <ApiPanel apiData={apiData} setApiData={setApiData} apiStatus={apiStatus} setApiStatus={setApiStatus}/>
      <div style={{display:"flex",gap:10,marginBottom:16,flexWrap:"wrap"}}>
        <input type="text" value={reportPeriod} onChange={e=>setReportPeriod(e.target.value)} placeholder="Report period e.g. April W1"
          style={{padding:"8px 12px",border:`1.5px solid ${C.border}`,borderRadius:8,fontSize:12,fontFamily:"inherit",outline:"none",color:C.text,flex:1,minWidth:180}}/>
        <button onClick={onGenerate} disabled={generating} style={{padding:"9px 20px",background:generating?"#94A3B8":C.accent,color:generating?C.white:C.navy,border:"none",borderRadius:8,fontSize:12,fontWeight:700,cursor:generating?"not-allowed":"pointer",fontFamily:"inherit",letterSpacing:"0.06em",textTransform:"uppercase",whiteSpace:"nowrap"}}>
          {generating?"Generating...":"⚡ Generate Report"}
        </button>
      </div>

      {!overview.headline?(
        <Card style={{textAlign:"center",padding:"40px 20px",marginBottom:16,border:"1.5px dashed "+C.border}}>
          <div style={{fontSize:28,marginBottom:8}}>📊</div>
          <div style={{fontSize:15,fontWeight:700,color:C.navy,marginBottom:5}}>Ready to generate</div>
          <div style={{fontSize:13,color:C.muted}}>Pull data sources above, then click Generate Report.</div>
        </Card>
      ):(
        <div>
          <Card style={{background:C.navy,border:"none",marginBottom:14}}>
            <div style={{fontSize:9,fontWeight:700,letterSpacing:"0.16em",textTransform:"uppercase",color:C.accent,marginBottom:6}}>{reportPeriod} · Executive Summary</div>
            <div style={{fontSize:19,fontWeight:800,color:C.white,lineHeight:1.35,marginBottom:10}}>{overview.headline}</div>
            <p style={{fontSize:13,color:"#C8D9F0",lineHeight:1.75,margin:0}}>{overview.narrative}</p>
          </Card>
          {overview.glt&&(
            <Card style={{border:`1.5px solid ${C.purple}30`,background:C.purpleBg+"50",marginBottom:14}}>
              <SLabel color={C.purple}>GLT Ready — For Gary & Bill</SLabel>
              <p style={{fontSize:13,color:C.text,lineHeight:1.75,margin:0}}>{overview.glt}</p>
            </Card>
          )}
        </div>
      )}

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12,marginBottom:12}}>
        <Card>
          <SLabel>Revenue to Target</SLabel>
          <div style={{marginBottom:10}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}><span style={{fontSize:11,color:C.text,fontWeight:600}}>Mass Engagement</span><span style={{fontSize:11,fontWeight:700,color:C.navy}}>{answers.massRev||"—"} / $12.4M</span></div>
            <div style={{height:5,background:"#E2E8F0",borderRadius:99}}><div style={{height:"100%",width:`${massPct}%`,background:C.green,borderRadius:99}}/></div>
          </div>
          <div>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}><span style={{fontSize:11,color:C.text,fontWeight:600}}>Brand Partnerships</span><span style={{fontSize:11,fontWeight:700,color:C.navy}}>{answers.brandRev||"—"} / $2.6M</span></div>
            <div style={{height:5,background:"#E2E8F0",borderRadius:99}}><div style={{height:"100%",width:`${brandPct}%`,background:C.light,borderRadius:99}}/></div>
          </div>
        </Card>
        <Card>
          <SLabel>Team Pulse</SLabel>
          <div style={{display:"flex",gap:8,marginBottom:10}}>
            {[["On Track",onTrack,C.green],["At Risk",atRisk.filter(t=>t.status==="yellow").length,C.yellow],["Off Track",atRisk.filter(t=>t.status==="red").length,C.red]].map(([l,v,c])=>(
              <div key={l} style={{flex:1,textAlign:"center",background:C.surface,borderRadius:7,padding:"8px 4px"}}>
                <div style={{fontSize:20,fontWeight:800,color:c}}>{v}</div>
                <div style={{fontSize:9,color:C.muted}}>{l}</div>
              </div>
            ))}
          </div>
          {atRisk.slice(0,3).map(t=>(
            <div key={t.name} style={{display:"flex",gap:7,alignItems:"center",padding:"5px 0",borderBottom:`1px solid ${C.border}`}}>
              <Dot s={t.status}/><span style={{fontSize:11,color:C.text,fontWeight:600}}>{t.name}</span>
              <span style={{fontSize:10,color:C.muted,marginLeft:"auto"}}>{t.note||"—"}</span>
            </div>
          ))}
          {atRisk.length===0&&<div style={{fontSize:11,color:C.muted,fontStyle:"italic"}}>No escalations.</div>}
        </Card>
        <Card>
          <SLabel>Big Bets — {betsOk}/5 On Track</SLabel>
          {BETS.map(b=>{const st=answers[`bet_${b.id}`]?.status||"gray";return(
            <div key={b.id} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 0",borderBottom:`1px solid ${C.border}`}}>
              <span style={{fontSize:14}}>{b.icon}</span>
              <span style={{fontSize:11,color:C.text,fontWeight:600,flex:1}}>{b.label}</span>
              <Badge s={st}/>
            </div>
          );})}
        </Card>
      </div>

      {(overview.priorities?.length>0||overview.watchItems?.length>0)&&(
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          {overview.priorities?.length>0&&(
            <Card>
              <SLabel>This Period's Priorities</SLabel>
              {overview.priorities.map((p,i)=>(
                <div key={i} style={{display:"flex",gap:9,marginBottom:9,alignItems:"flex-start"}}>
                  <div style={{minWidth:20,height:20,borderRadius:5,background:C.blue,color:C.white,fontSize:10,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{i+1}</div>
                  <span style={{fontSize:12,color:C.text,lineHeight:1.5}}>{p}</span>
                </div>
              ))}
            </Card>
          )}
          {overview.watchItems?.length>0&&(
            <Card style={{border:`1.5px solid #FDE68A`}}>
              <SLabel>Watch Items</SLabel>
              {overview.watchItems.map((w,i)=>(
                <div key={i} style={{display:"flex",gap:8,marginBottom:9,alignItems:"flex-start"}}>
                  <span style={{fontSize:14}}>⚠️</span>
                  <span style={{fontSize:12,color:C.text,lineHeight:1.5}}>{w}</span>
                </div>
              ))}
            </Card>
          )}
        </div>
      )}
    </div>
  );
}

// ─── REVENUE TAB ──────────────────────────────────────────────────────────────
function RevenueTab({answers}) {
  const massTarget=12400000,brandTarget=2600000,totalTarget=15000000;
  const massVal=parseFloat(String(answers.massRev||"").replace(/[^0-9.]/g,"")||0);
  const brandVal=parseFloat(String(answers.brandRev||"").replace(/[^0-9.]/g,"")||0);
  const totalVal=massVal+brandVal;
  const fmt=n=>n>0?`$${(n/1000000).toFixed(2)}M`:"—";

  const ltvChannels=[
    {label:"Meta (Paid)",value:answers.ltvMeta,channel:"Meta"},
    {label:"Google (Paid)",value:answers.ltvGoogle,channel:"Google"},
    {label:"Events / Tours",value:answers.ltvEvents,channel:"Events"},
    {label:"Email / Direct",value:answers.ltvEmail,channel:"Email"},
    {label:"Organic",value:answers.ltvOrganic,channel:"Organic"},
  ];
  const ltvVals=ltvChannels.map(c=>parseFloat(String(c.value||"0").replace(/[^0-9.]/g,""))||0); const maxLtv=Math.max(...ltvVals,1);

  return(
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      <Card>
        <STitle>FY27 Revenue Progress</STitle>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:14,marginBottom:18}}>
          {[
            {label:"Total Revenue",val:totalVal,target:totalTarget,color:C.navy},
            {label:"Mass Engagement",val:massVal,target:massTarget,color:C.blue,sub:"$12.4M target"},
            {label:"Brand Partnerships",val:brandVal,target:brandTarget,color:C.light,sub:"$2.6M target"},
          ].map(item=>{
            const pct=item.target>0?Math.min(100,Math.round((item.val/item.target)*100)):0;
            return(
              <div key={item.label} style={{background:C.surface,borderRadius:10,padding:"14px 16px"}}>
                <div style={{fontSize:9,fontWeight:700,letterSpacing:"0.08em",textTransform:"uppercase",color:C.slate,marginBottom:6}}>{item.label}</div>
                <div style={{fontSize:24,fontWeight:800,color:item.color,marginBottom:2}}>{fmt(item.val)}</div>
                <div style={{fontSize:10,color:C.muted,marginBottom:10}}>of {fmt(item.target)} · {pct}%</div>
                <div style={{height:6,background:"#E2E8F0",borderRadius:99}}><div style={{height:"100%",width:`${pct}%`,background:item.color,borderRadius:99}}/></div>
              </div>
            );
          })}
        </div>
      </Card>

      <Card>
        <STitle>Donor Acquisition & Retention</STitle>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>
          <MetricTile label="New Donors" value={answers.newDonors} prev={answers.newDonorsPrev} sub="vs prev period"/>
          <MetricTile label="Active Freedom Partners" value={answers.fpActive} prev={answers.fpActivePrev} sub="Recurring monthly"/>
          <MetricTile label="90-Day Retention" value={answers.retention90} unit="%" sub="First-90-day keep rate"/>
          <MetricTile label="New FP Sign-ups" value={answers.newFP} prev={answers.newFPPrev} sub="This period"/>
          <MetricTile label="Recurring Mix" value={answers.recurringPct} unit="%" sub="Recurring vs one-time"/>
          <MetricTile label="Avg. Donor LTV" value={answers.ltv} sub="Est. lifetime value"/>
        </div>
      </Card>

      <Card>
        <STitle>Donor LTV by Acquisition Channel</STitle>
        <div style={{fontSize:12,color:C.muted,marginBottom:16,lineHeight:1.6}}>Which channels are producing the highest-value donors — not just the most donors. Update via the Q&A each period as cohort data matures.</div>
        {ltvChannels.map(ch=>{
          const val=parseFloat(String(ch.value||"0").replace(/[^0-9.]/g,""))||0;
          const pct=maxLtv>0?Math.round((val/maxLtv)*100):0;
          return(
            <div key={ch.label} style={{marginBottom:12}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                <span style={{fontSize:12,fontWeight:600,color:C.text}}>{ch.label}</span>
                <span style={{fontSize:12,fontWeight:700,color:C.navy}}>{ch.value?`$${ch.value}`:"Not set"}</span>
              </div>
              <div style={{height:8,background:"#E2E8F0",borderRadius:99,overflow:"hidden"}}>
                <div style={{height:"100%",width:`${pct}%`,background:val===maxLtv&&val>0?C.green:C.blue,borderRadius:99,transition:"width 0.6s"}}/>
              </div>
            </div>
          );
        })}
        <div style={{background:"#EFF6FF",border:"1px solid #BFDBFE",borderRadius:8,padding:"10px 12px",marginTop:8,fontSize:11,color:"#1E40AF",lineHeight:1.6}}>
          <strong>Production:</strong> Connect donor CRM to calculate LTV by acquisition source automatically. Currently updated via Q&A. Highest LTV channel informs where to scale spend.
        </div>
      </Card>
    </div>
  );
}

// ─── SOCIAL TAB ───────────────────────────────────────────────────────────────
function SocialTab({apiData,apiStatus}) {
  const h=apiData.hootsuite;
  const connected=apiStatus.hootsuite==="connected";

  const PlatformCard=({platform,data,icon,color})=>(
    <Card>
      <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:14}}>
        <span style={{fontSize:20}}>{icon}</span>
        <STitle>{platform}</STitle>
        <span style={{fontSize:10,color:C.muted,marginLeft:"auto"}}>via Hootsuite</span>
      </div>
      {data?(
        <>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginBottom:12}}>
            <MetricTile label="Followers" value={data.followers} sub={data.growth+" this period"}/>
            <MetricTile label="Engagement Rate" value={data.engRate} prev={data.engPrev} unit="%" sub=">2% is healthy"/>
            <MetricTile label="Reach" value={data.reach} sub="Unique accounts"/>
            <MetricTile label="Impressions" value={data.impressions} sub="Total views"/>
            <MetricTile label="Posts Published" value={data.posts} sub="This period"/>
            <div style={{background:C.surface,borderRadius:8,padding:"12px 14px"}}>
              <div style={{fontSize:9,fontWeight:700,letterSpacing:"0.08em",textTransform:"uppercase",color:C.slate,marginBottom:5}}>Top Post</div>
              <div style={{fontSize:12,color:C.text,lineHeight:1.5}}>{data.topPost}</div>
            </div>
          </div>
          <div style={{background:`${color}10`,border:`1px solid ${color}30`,borderRadius:8,padding:"8px 12px"}}>
            <div style={{fontSize:10,color:C.muted}}>Engagement rate <span style={{fontWeight:700,color:parseFloat(data.engRate)>=2?C.green:C.yellow}}>{data.engRate}%</span> — benchmark: 2%+ healthy · {parseFloat(data.engRate)>=2?"Above":"Below"} benchmark</div>
          </div>
        </>
      ):(
        <div style={{padding:"24px 0",textAlign:"center",color:C.muted,fontSize:13}}>Pull Hootsuite data from the Overview tab.</div>
      )}
    </Card>
  );

  return(
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      {connected&&h&&(
        <Card style={{background:C.navy,border:"none"}}>
          <SLabel color={C.accent}>Combined Social Reach</SLabel>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:14}}>
            {[
              {label:"Total Followers",value:h?(parseInt(String(h.instagram?.followers||0).replace(/,/g,""))+ parseInt(String(h.facebook?.followers||0).replace(/,/g,""))).toLocaleString():"—"},
              {label:"Combined Reach",value:h?(parseInt(String(h.instagram?.reach||0).replace(/,/g,""))+ parseInt(String(h.facebook?.reach||0).replace(/,/g,""))).toLocaleString():"—"},
              {label:"Combined Impressions",value:h?(parseInt(String(h.instagram?.impressions||0).replace(/,/g,""))+ parseInt(String(h.facebook?.impressions||0).replace(/,/g,""))).toLocaleString():"—"},
            ].map(({label,value})=>(
              <div key={label}>
                <div style={{fontSize:9,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:"#8BACD4",marginBottom:5}}>{label}</div>
                <div style={{fontSize:22,fontWeight:800,color:C.white}}>{value}</div>
              </div>
            ))}
          </div>
        </Card>
      )}
      <PlatformCard platform="Instagram" data={h?.instagram} icon="📸" color={C.purple}/>
      <PlatformCard platform="Facebook" data={h?.facebook} icon="📘" color={C.blue}/>
      <Card>
        <STitle>Content Calendar Health</STitle>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          {[
            {label:"Posting Frequency",note:"IG: 8 posts · FB: 6 posts this period",status:"green"},
            {label:"Story Coverage",note:"Key moments supported with content",status:"green"},
            {label:"Campaign Alignment",note:"World Cup assets being developed",status:"yellow"},
            {label:"Brand Consistency",note:"Visual identity refresh in progress",status:"yellow"},
          ].map(item=>(
            <div key={item.label} style={{background:C.surface,borderRadius:8,padding:"10px 12px",display:"flex",gap:8,alignItems:"flex-start"}}>
              <Dot s={item.status}/>
              <div>
                <div style={{fontSize:12,fontWeight:600,color:C.text}}>{item.label}</div>
                <div style={{fontSize:11,color:C.muted}}>{item.note}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{background:"#EFF6FF",border:"1px solid #BFDBFE",borderRadius:8,padding:"10px 12px",marginTop:12,fontSize:11,color:"#1E40AF"}}>
          <strong>Hootsuite integration:</strong> Followers, engagement, reach, and impressions pull automatically via Hootsuite's API. Content calendar health is updated via the Q&A.
        </div>
      </Card>
    </div>
  );
}

// ─── BRAND PARTNERSHIPS TAB ───────────────────────────────────────────────────
function PartnershipsTab({answers}) {
  const bpNote=answers.bpNotes||"";
  const pipeline=parseInt(String(answers.bpPipeline||"0").replace(/[^0-9]/g,""))||0;

  const partnerTools=[
    {label:"Partner Activation Hub",note:"Centralized self-serve assets, guides, tracking links",status:"inprogress",target:"Q2 2026"},
    {label:"AAI Advisory Board",note:"Convenor of athlete/artist/influencer partners",status:"planned",target:"FY27"},
    {label:"Campaign Activation Bundles",note:"3–5 pre-built bundles for global moments (WC, GT, Dressember)",status:"inprogress",target:"Q2 2026"},
    {label:"Partner Attribution Tracking",note:"CPA, AAI growth, LTV tracking per partner",status:"inprogress",target:"Q2 2026"},
    {label:"Influencer Portfolio (tiered)",note:"Macro / mid / micro with roles and activation models",status:"planned",target:"FY27"},
    {label:"Tour Sponsorship Pipeline",note:"2 major tours 1000+ per night target",status:"yellow",target:"FY26"},
  ];

  const athletes=[
    {name:"Clayton Kershaw",sport:"MLB",status:"green",note:"World Cup campaign brief in progress"},
    {name:"Zach Ertz",sport:"NFL",status:"green",note:"Active — engagement maintained"},
    {name:"Hunter Henry",sport:"NFL",status:"green",note:"Active partner"},
    {name:"Adam Wainwright",sport:"MLB",status:"yellow",note:"Needs refresh engagement"},
    {name:"Benjamin Watson",sport:"NFL",status:"green",note:"Active ambassador"},
  ];

  return(
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      <Card style={{background:C.navy,border:"none"}}>
        <SLabel color={C.accent}>FY27 Brand Partnerships — $2.6M Target</SLabel>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:14}}>
          {[
            {label:"Pipeline Prospects",value:pipeline||"—",sub:"Active opportunities"},
            {label:"AAI File Target",value:"+10%",sub:"Growth target FY27"},
            {label:"Major Activations",value:"3",sub:"Cultural moments/year"},
            {label:"CPA Target",value:"<$300",sub:"Acquisition benchmark"},
          ].map(({label,value,sub})=>(
            <div key={label}>
              <div style={{fontSize:9,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:"#8BACD4",marginBottom:5}}>{label}</div>
              <div style={{fontSize:22,fontWeight:800,color:C.white}}>{value}</div>
              <div style={{fontSize:10,color:"#8BACD4",marginTop:2}}>{sub}</div>
            </div>
          ))}
        </div>
        {answers.bpActivations&&(
          <div style={{marginTop:14,background:"rgba(255,255,255,0.08)",borderRadius:8,padding:"10px 14px"}}>
            <div style={{fontSize:9,fontWeight:700,color:C.accent,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:4}}>Next 30 Days</div>
            <div style={{fontSize:13,color:C.white}}>{answers.bpActivations}</div>
          </div>
        )}
      </Card>

      <Card>
        <STitle>Upcoming Partnership Tools</STitle>
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {partnerTools.map(tool=>{
            const stColor=tool.status==="inprogress"?C.blue:tool.status==="yellow"?C.yellow:tool.status==="planned"?C.slate:C.green;
            const stBg=tool.status==="inprogress"?"#DBEAFE":tool.status==="yellow"?C.yellowBg:tool.status==="planned"?"#F1F5F9":C.greenBg;
            const stLabel=tool.status==="inprogress"?"In Progress":tool.status==="yellow"?"At Risk":tool.status==="planned"?"Planned":"On Track";
            return(
              <div key={tool.label} style={{display:"flex",alignItems:"flex-start",gap:12,padding:"12px 14px",background:C.surface,borderRadius:9,border:`1px solid ${C.border}`}}>
                <div style={{flex:1}}>
                  <div style={{fontSize:13,fontWeight:700,color:C.navy}}>{tool.label}</div>
                  <div style={{fontSize:11,color:C.muted,marginTop:2}}>{tool.note}</div>
                </div>
                <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:4}}>
                  <span style={{padding:"3px 9px",borderRadius:20,fontSize:10,fontWeight:700,background:stBg,color:stColor}}>{stLabel}</span>
                  <span style={{fontSize:10,color:C.slate}}>Target: {tool.target}</span>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      <Card>
        <STitle>Team Freedom — Athlete Partner Health</STitle>
        <div style={{fontSize:11,color:C.muted,marginBottom:14}}>100+ pro athlete families across NFL, MLB, NHL, NBA, US Soccer, Olympics. Key partner status below — updated via Q&A.</div>
        {athletes.map(a=>(
          <div key={a.name} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 0",borderBottom:`1px solid ${C.border}`}}>
            <Dot s={a.status}/>
            <div style={{flex:1}}>
              <span style={{fontSize:12,fontWeight:700,color:C.text}}>{a.name}</span>
              <span style={{fontSize:10,color:C.muted,marginLeft:8}}>{a.sport}</span>
            </div>
            <span style={{fontSize:11,color:C.muted,textAlign:"right",maxWidth:220}}>{a.note}</span>
          </div>
        ))}
        {bpNote&&(
          <div style={{marginTop:12,background:C.yellowBg,border:`1px solid #FDE68A`,borderRadius:8,padding:"10px 12px"}}>
            <div style={{fontSize:10,fontWeight:700,color:C.yellowText,marginBottom:4,letterSpacing:"0.08em",textTransform:"uppercase"}}>Notes from Q&A</div>
            <div style={{fontSize:12,color:C.text}}>{bpNote}</div>
          </div>
        )}
      </Card>
    </div>
  );
}

// ─── CHANNELS TAB ─────────────────────────────────────────────────────────────
function ChannelsTab({apiData,apiStatus}) {
  const m=apiData.meta,g=apiData.google,e=apiData.sfmc;
  const ChannelCard=({title,icon,data,items,bench})=>(
    <Card>
      <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:14}}>
        <span style={{fontSize:18}}>{icon}</span><STitle>{title}</STitle>
        {bench&&<span style={{fontSize:10,color:C.muted,marginLeft:"auto"}}>{bench}</span>}
      </div>
      {data?(
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>
          {items.map(([l,v,pv,inv,u,s])=><MetricTile key={l} label={l} value={v} prev={pv} invert={inv} unit={u} sub={s}/>)}
        </div>
      ):(
        <div style={{padding:"20px 0",textAlign:"center",color:C.muted,fontSize:13}}>Pull data from Overview tab.</div>
      )}
    </Card>
  );
  return(
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      <ChannelCard title="Meta Ads" icon="📘" data={m} bench="CPA target: sub-$300"
        items={m?[["Spend",`$${m.spend}`,null,false],["Impressions",m.impressions,null,false],["CTR",m.ctr,m.ctrPrev,false,"%","vs prev"],["Conversions",m.conversions,null,false],["CPA",`$${m.cpa}`,`$${m.cpaPrev}`,true,"","$300 target"],["ROAS","—",null,false,"","Configure"]]:[]}
      />
      <ChannelCard title="Google Ads" icon="🔵" data={g} bench="CPA target: sub-$300"
        items={g?[["Spend",`$${g.spend}`,null,false],["Impressions",g.impressions,null,false],["CTR",g.ctr,g.ctrPrev,false,"%","vs prev"],["Conversions",g.conversions,null,false],["CPA",`$${g.cpa}`,`$${g.cpaPrev}`,true,"","$300 target"],["Conv. Rate","—",null,false,"%"]]:[]}
      />
      <ChannelCard title="Email — Salesforce MC" icon="☁️" data={e} bench=">22% open · >2.5% CTR"
        items={e?[["Open Rate",e.openRate,e.openPrev,false,"%",">22% benchmark"],["CTR",e.ctr,e.ctrPrev,false,"%",">2.5% benchmark"],["Sent",e.sent,null,false],["List Size",e.listSize,null,false],["Unsub",e.unsub,null,true,"%","<0.5% healthy"],["Deliverability","—",null,false,"%"]]:[]}
      />
    </div>
  );
}

// ─── CAMPAIGNS TAB ────────────────────────────────────────────────────────────
function CampaignsTab({campaigns,setCampaigns,answers}) {
  const upd=(id,f,v)=>setCampaigns(p=>p.map(c=>c.id===id?{...c,[f]:v}:c));
  const typeColor={internal:C.purple,product:C.blue,campaign:C.accent,event:C.green};
  const typeBg={internal:C.purpleBg,product:"#DBEAFE",campaign:"#E0F9FF",event:C.greenBg};
  const d=(days)=>days<=30?{label:`${days}d`,color:C.red}:days<=60?{label:`${days}d`,color:C.yellow}:{label:`${days}d`,color:C.muted};

  // Merge Q&A campaign updates
  const mergedCampaigns=campaigns.map(c=>{
    const qa=answers[`camp_${c.id}`];
    return qa?{...c,status:qa.status!=="gray"?qa.status:c.status,progress:qa.note||c.progress}:c;
  });

  return(
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      <Card>
        <STitle>Active Campaigns</STitle>
        {mergedCampaigns.map(c=>(
          <div key={c.id} style={{borderBottom:`1px solid ${C.border}`,paddingBottom:12,marginBottom:12}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:8,marginBottom:8}}>
              <div>
                <div style={{fontSize:13,fontWeight:700,color:C.navy}}>{c.name}</div>
                <div style={{fontSize:11,color:C.muted}}>Owner: {c.owner} · Launch: {c.launch}</div>
              </div>
              <Badge s={c.status}/>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
              <div style={{background:C.surface,borderRadius:7,padding:"8px 10px"}}>
                <div style={{fontSize:9,color:C.slate,textTransform:"uppercase",fontWeight:700,letterSpacing:"0.08em",marginBottom:3}}>Primary KPI</div>
                <div style={{fontSize:12,color:C.text,fontWeight:600}}>{c.kpi}</div>
              </div>
              <div style={{background:C.surface,borderRadius:7,padding:"8px 10px"}}>
                <div style={{fontSize:9,color:C.slate,textTransform:"uppercase",fontWeight:700,letterSpacing:"0.08em",marginBottom:3}}>Progress</div>
                <div style={{fontSize:12,color:C.text}}>{c.progress}</div>
              </div>
            </div>
          </div>
        ))}
      </Card>
      <Card>
        <STitle>Key Moments — Next 90+ Days</STitle>
        {CALENDAR.map((item,i)=>{
          const dd=d(item.days);
          return(
            <div key={i} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 12px",background:C.surface,borderRadius:8,border:`1px solid ${item.days<=30?"#FCA5A5":C.border}`,marginBottom:6}}>
              <div style={{width:6,height:6,borderRadius:"50%",background:typeColor[item.type]||C.slate,flexShrink:0}}/>
              <div style={{flex:1}}>
                <div style={{fontSize:12,fontWeight:700,color:C.text}}>{item.label}</div>
                <div style={{fontSize:10,color:C.muted}}>{item.date}</div>
              </div>
              <span style={{padding:"3px 8px",borderRadius:20,fontSize:9,fontWeight:700,background:typeBg[item.type]||"#F1F5F9",color:typeColor[item.type]||C.muted}}>{item.type}</span>
              <span style={{fontSize:11,fontWeight:700,color:dd.color,minWidth:32,textAlign:"right"}}>{dd.label}</span>
            </div>
          );
        })}
      </Card>
    </div>
  );
}

// ─── STRATEGY TAB ─────────────────────────────────────────────────────────────
function StrategyTab({answers,insightText,insightLoading,onInsight}) {
  const done=ROADMAP.filter(i=>i.st==="done").length;
  const total=ROADMAP.length;
  const pct=Math.round((done/total)*100);
  const sColor={1:C.green,2:C.blue,3:C.slate};
  const sLabel={1:"Season 1 · Foundation & Framework",2:"Season 2 · Amplification & Expansion",3:"Season 3 · Innovation & Growth"};
  return(
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      <Card style={{background:C.navy,border:"none"}}>
        <SLabel color={C.accent}>FY26/27 Strategic House — Until All Are Free</SLabel>
        <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
          {BETS.map(b=>{const st=ST[answers[`bet_${b.id}`]?.status||"gray"];return(
            <div key={b.id} style={{padding:"6px 12px",borderRadius:8,background:st.bg,color:st.color,fontSize:11,fontWeight:700,display:"flex",alignItems:"center",gap:5}}>
              <span style={{fontSize:14}}>{b.icon}</span>{b.label}
            </div>
          );})}
        </div>
      </Card>
      {BETS.map(b=>{
        const d=answers[`bet_${b.id}`]||{status:"gray",note:""};
        return(
          <Card key={b.id} style={{borderLeft:`4px solid ${ST[d.status]?.dot||ST.gray.dot}`}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8,flexWrap:"wrap",gap:8}}>
              <div style={{display:"flex",gap:9,alignItems:"center"}}>
                <span style={{fontSize:20}}>{b.icon}</span>
                <div>
                  <div style={{fontSize:13,fontWeight:700,color:C.navy}}>{b.label}</div>
                  <div style={{fontSize:10,color:C.muted}}>Target: {b.target}</div>
                </div>
              </div>
              <Badge s={d.status}/>
            </div>
            {d.note&&<div style={{fontSize:12,color:C.text,background:C.surface,borderRadius:7,padding:"8px 12px"}}>{d.note}</div>}
          </Card>
        );
      })}
      <Card>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14,flexWrap:"wrap",gap:8}}>
          <STitle>Transformation Roadmap — {pct}% Complete</STitle>
          <div style={{fontSize:11,color:C.muted}}>{done}/{total} milestones · Target: &gt;80% by FY27</div>
        </div>
        <div style={{height:8,background:"#E2E8F0",borderRadius:99,marginBottom:18,overflow:"hidden"}}>
          <div style={{height:"100%",width:`${pct}%`,background:`linear-gradient(90deg,${C.green},${C.blue})`,borderRadius:99}}/>
        </div>
        {[1,2,3].map(s=>(
          <div key={s} style={{marginBottom:14}}>
            <div style={{fontSize:9,fontWeight:700,color:sColor[s],textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:8}}>{sLabel[s]}</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:5}}>
              {ROADMAP.filter(i=>i.s===s).map(item=>(
                <div key={item.label} style={{display:"flex",gap:7,alignItems:"center",padding:"6px 9px",background:item.st==="done"?C.greenBg:item.st==="inprogress"?C.yellowBg:C.surface,borderRadius:7}}>
                  <span style={{fontSize:11}}>{item.st==="done"?"✓":item.st==="inprogress"?"◑":"○"}</span>
                  <span style={{fontSize:11,color:item.st==="done"?C.greenText:item.st==="inprogress"?C.yellowText:C.muted,fontWeight:item.st==="done"?600:400}}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </Card>
      <button onClick={onInsight} disabled={insightLoading} style={{padding:"13px",background:insightLoading?"#CBD5E1":C.blue,color:C.white,border:"none",borderRadius:10,fontSize:12,fontWeight:700,cursor:insightLoading?"not-allowed":"pointer",fontFamily:"inherit",letterSpacing:"0.05em"}}>
        {insightLoading?"Analyzing...":"Generate Strategy Insight →"}
      </button>
      <InsightBox text={insightText} loading={insightLoading}/>
    </div>
  );
}

// ─── TEAM TAB ─────────────────────────────────────────────────────────────────
function TeamTab({answers}) {
  const grouped={};
  TEAM.forEach(t=>{if(!grouped[t.bet])grouped[t.bet]=[];grouped[t.bet].push(t);});
  return(
    <div style={{display:"flex",flexDirection:"column",gap:12}}>
      {Object.entries(grouped).map(([bet,members])=>(
        <Card key={bet}>
          <SLabel>{bet}</SLabel>
          {members.map(m=>{
            const d=answers[`team_${m.name}`]||{status:"gray",note:""};
            return(
              <div key={m.name} style={{display:"flex",alignItems:"flex-start",gap:10,padding:"9px 12px",background:C.surface,borderRadius:8,marginBottom:6}}>
                <Dot s={d.status}/>
                <div style={{flex:1}}>
                  <div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}}>
                    <span style={{fontSize:13,fontWeight:700,color:C.navy}}>{m.name}</span>
                    <Badge s={d.status}/>
                  </div>
                  {d.note&&<div style={{fontSize:11,color:C.muted,marginTop:2}}>{d.note}</div>}
                </div>
              </div>
            );
          })}
        </Card>
      ))}
    </div>
  );
}

// ─── ROOT ─────────────────────────────────────────────────────────────────────
const CMO_TABS=["Overview","Revenue","Channels","Social","Partnerships","Campaigns","Strategy","Team"];

export default function Dashboard() {
  const [mode,setMode]=useState("cmo");
  const [cmoTab,setCmoTab]=useState(0);
  const [reportPeriod,setReportPeriod]=useState("");
  const [generating,setGenerating]=useState(false);
  const [overview,setOverview]=useState({});
  const [answers,setAnswers]=useState(initAnswers());
  const [betsData,setBetsData]=useState(initBets());
  const [campaigns,setCampaigns]=useState(CAMPAIGNS_INIT);
  const [apiData,setApiData]=useState({meta:null,google:null,sfmc:null,web:null,hootsuite:null});
  const [apiStatus,setApiStatus]=useState({meta:"idle",google:"idle",sfmc:"idle",web:"idle",hootsuite:"idle"});
  const [strategyInsight,setStrategyInsight]=useState("");
  const [strategyInsightLoading,setStrategyInsightLoading]=useState(false);
  const [qaComplete,setQaComplete]=useState(false);

  // Sync Q&A answers → structured data
  useEffect(()=>{
    if(answers.period)setReportPeriod(answers.period);
  },[answers]);

  const callClaude=async(prompt)=>{
    const res=await fetch("https://api.anthropic.com/v1/messages",{
      method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1200,messages:[{role:"user",content:prompt}]}),
    });
    const data=await res.json();
    return data.content.map(b=>b.text||"").join("").replace(/```json|```/g,"").trim();
  };

  const generateReport=async()=>{
    setGenerating(true);
    const ch=[
      apiData.meta?`Meta: $${apiData.meta.spend} spend, ${apiData.meta.ctr}% CTR (prev ${apiData.meta.ctrPrev}%), $${apiData.meta.cpa} CPA`:"Meta: not pulled",
      apiData.google?`Google: $${apiData.google.spend} spend, ${apiData.google.ctr}% CTR, $${apiData.google.cpa} CPA`:"Google: not pulled",
      apiData.sfmc?`Email: ${apiData.sfmc.openRate}% open (prev ${apiData.sfmc.openPrev}%), ${apiData.sfmc.ctr}% CTR`:"Email: not pulled",
      apiData.web?`Web: ${apiData.web.sessions} sessions, ${apiData.web.donationCvr}% donation CVR`:"Web: not pulled",
      apiData.hootsuite?`Social: IG ${apiData.hootsuite.instagram?.engRate}% eng, FB ${apiData.hootsuite.facebook?.engRate}% eng`:"Social: not pulled",
    ].join(" | ");
    const rev=`Mass Engagement: ${answers.massRev||"not entered"} vs $12.4M. Brand Partnerships: ${answers.brandRev||"not entered"} vs $2.6M. New donors: ${answers.newDonors||"not entered"}. FP active: ${answers.fpActive||"not entered"}. Retention: ${answers.retention90||"not entered"}%. Pipeline: ${answers.bpPipeline||"not entered"} prospects.`;
    const tm=TEAM.map(t=>`${t.name}: ${answers[`team_${t.name}`]?.status||"gray"}${answers[`team_${t.name}`]?.note?` — ${answers[`team_${t.name}`].note}`:""}`).join("; ");
    const bt=BETS.map(b=>`${b.label}: ${answers[`bet_${b.id}`]?.status||"gray"}${answers[`bet_${b.id}`]?.note?` — ${answers[`bet_${b.id}`].note}`:""}`).join("; ");
    const watch=answers.watchItems?`Watch item: ${answers.watchItems}`:"";
    try{
      const raw=await callClaude(`You are a senior marketing analyst at IJM (International Justice Mission), a global nonprofit fighting human trafficking. Generate an executive marketing health report for CMO Ben Webb.

Period: ${reportPeriod||"Current Period"}
Channels: ${ch}
Revenue: ${rev}
Team: ${tm}
Big Bets: ${bt}
${watch}

Benchmarks: CPA target sub-$300, email open >22% strong, email CTR >2.5% strong, Mass Engagement FY27 target $12.4M, total target $15M.

Return ONLY valid JSON:
{
  "headline": "Sharp 1-sentence CMO-level read on overall marketing health",
  "narrative": "3-4 sentences. Honest and direct. What's the story? What's building momentum, what needs attention?",
  "glt": "2-3 sentences for Gary Haugen (CEO) and Bill Clark (CRO). Non-marketer language. Revenue trajectory, transformation progress, brand momentum. No jargon.",
  "priorities": ["Specific action #1 for Ben", "Action #2", "Action #3"],
  "watchItems": ["Specific risk to monitor", "Second watch item if warranted"]
}`);
      setOverview(JSON.parse(raw));
    }catch{setOverview({headline:"Report generation failed.",narrative:"Check data and try again."});}
    setGenerating(false);
  };

  const generateStrategyInsight=async()=>{
    setStrategyInsightLoading(true);
    const s=BETS.map(b=>`${b.label} (${b.target}): ${answers[`bet_${b.id}`]?.status||"gray"} — ${answers[`bet_${b.id}`]?.note||"no update"}`).join("\n");
    const done=ROADMAP.filter(i=>i.st==="done").length;
    try{
      const t=await callClaude(`Senior marketing analyst at IJM. 3-4 sentence strategy insight for CMO Ben Webb. Direct — name which bets are moving and which are stalling. Note roadmap completion (${done}/${ROADMAP.length} milestones, target >80%). End with a prioritization recommendation.\n\nBig Bets:\n${s}\n\nConcise paragraph only, no headers, no JSON.`);
      setStrategyInsight(t);
    }catch{setStrategyInsight("Error. Try again.");}
    setStrategyInsightLoading(false);
  };

  const handleQaComplete=(completedAnswers)=>{
    setAnswers(completedAnswers);
    setQaComplete(true);
    setMode("cmo");
  };

  return(
    <div style={{minHeight:"100vh",background:C.bg,fontFamily:"'Inter',sans-serif"}}>
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet"/>

      {/* Header */}
      <div style={{background:C.navy,padding:"20px 24px 0"}}>
        <div style={{maxWidth:980,margin:"0 auto"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",paddingBottom:14,flexWrap:"wrap",gap:10}}>
            <div>
              <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAE0AAAAyCAYAAAAZfVakAAABCGlDQ1BJQ0MgUHJvZmlsZQAAeJxjYGA8wQAELAYMDLl5JUVB7k4KEZFRCuwPGBiBEAwSk4sLGHADoKpv1yBqL+viUYcLcKakFicD6Q9ArFIEtBxopAiQLZIOYWuA2EkQtg2IXV5SUAJkB4DYRSFBzkB2CpCtkY7ETkJiJxcUgdT3ANk2uTmlyQh3M/Ck5oUGA2kOIJZhKGYIYnBncAL5H6IkfxEDg8VXBgbmCQixpJkMDNtbGRgkbiHEVBYwMPC3MDBsO48QQ4RJQWJRIliIBYiZ0tIYGD4tZ2DgjWRgEL7AwMAVDQsIHG5TALvNnSEfCNMZchhSgSKeDHkMyQx6QJYRgwGDIYMZAKbWPz9HbOBQAAAGKklEQVR42u2aW3MUxxmGn6/nuAdJFoIIBVmkwNjYLjspV+UmF8mNf7jjSi5yg1PGKQIYFA5CAoS0WmlPszP95qJX6ESwkbBA8XTVlFYz3b09T7/fqWsNEHV7o+ZqBDW0GloNrYZWQ6tbDa2GVkOrodXQ6vaeQ7MzD81+uYI9wDGXgDxCoOr/Qmnx2+XkMNfEoiYWt1HxAotysBhzGar6yBeo7CD5WmkunsLiNvgywKl6+yaeqC7KcfEH4BI03sCXO79eaC45h8VT+OI5qvpY1ITkPBZPofF66CRB1UNVD3MZLpkFRDV6+muDZrh4CizCjzuAMIuw9qfQug7d7/D9e5OuEZbMQtlFvghjkxnM5VSjtTMHTse9XDyjKF8UIIsasnQuPLNYLluQgcxS2fQfZPli+D+ekWUXZS4VmKL8t4qy+dd8jxPY5LMdupDt+7z396cue4O+R69jK81cissuUg1XgmoaS2ARGq4EE43bmMXQ/hSiNlgE4w5KL4BLsWIdbf4dyRM1l/CjNVQNjxiBpfNY+zpC4U73O8Cw6S8REYZB/y4aPcVmvkKuEfpt3UDV9p4/RVj7c5RdxPwQbX+Pyu1jGdux8zSLp8EXoAqX/QbK7kQY6QRqjqXnoexBsY5cA2ULYbAfovQC1rwKeFT2QoA4YgCGimeoeAr5JTR4gModVHZR7y5kC6js4IerSBXqfg8uQ9kC1rx80ANFTdS8AsksGiwfG9jJoLkcX3bDPjauQPszaH2Gta6DxeHF4hnI5qFxGSueY9XOXnKrMTSWwBwqO2AxmHu196j6oBJ8b+8ly16Yww8A/3IzrOqFgJN/iLls71kjQDQ/CvOddkVgFgNCfgAuR8lsUFH/Htq+GV4wakI1gM2/Yd0bUG4iMzADS0AVihpYPI38OOR4lr5mmXZwufaqewZ4bPAfiFpYY2nStYGlF7DBQ3DJiQuh4yW3FoVFSxDnmO/DaBXfuwXymDksv4zyS1jURCohmQXXwsqtACyewYgCdAA/CvOeNKZZjEZPgsKbV6F3Nyh6vIXKzssNP2WlWUhiES5qBHCDh1jv3zhLw+7HM6h1LfiXfBE1r4Vxo1U0eIg2vg2muvMvfPEci1qhaohbrzBR21ev/kTdqqA8VUPo3w8b0/gQy+bxg/uTTdGJ6193DNuEqIFcFpxruYVGayiehngKQ1DuTHzYdqg3fT88x6P+PYRQ5x+ofw9UYS4Gl4Ml2JElKfiuXT/4Pwt/hfoWBT82eIiV2zD9VQhYu45fh+c5DWjy+OEqFJv48WaIcOU2wqFzf8Zm/wTxVEgnXnyDjV8EGPJouHZQPfFMGO9LVG6BS/fVpJOUI56ZRFmw5idBlfuh7fa3GNf6BJI53NQXYIaGj4J76N3Bkg+wxu8QhrWuYy4/5UAAMPUlrvXxS7mbKkwlSi7A3NdY80rwZcOVECFVYBqDizGXYHN/gagRxqdzMP175NJJtDuYCmiwDBt/hdGTvUVEOWYRjDf27lX9oODRU4SD3m148Q3a7dO/C5vfQvFsX1pzKoHAAiY/CKVSfxn8CD9axQ0eQPMaNlpDwycTFY2C6fWXQ2rhx0FhO7fQcAWLpzE/hMFj1Lt95GVUbkG5deCuuSyUar3bqHg+MbsSP3x0tNQZrU4su4PGnROgOmn0VIW2b2LmcHEbX4wminiMNZZQ7wdU7UwWu4Hr3sD37oCES+fAMvxgOQBIz2PNq2jwYJ+f0msPLi1fQP0f0eDRof52CNnh8vpVz0+5YDfAzn8NxQba/ieSx6I2UAXnG0+FQCAfTj5cEo6Nxp2QO2Xz2OSeH668X2eov8whpIX0YPAYpr/AKKF786XCMAd+HPyOuVC2+GEw7WQWUwX5ItIYTerXNwPwboC9tW+25BxETaz1EfgC9e6gYh1zKfIFZjFShWtcQqNn2MwfA9T+/WMq7MwfQu5N4dqfQ2Mx1HY7t7B0LoR4X4aSq/VxKK0GDybp0kaoBN6hat7hcfeeAzdzkwmNKLsYoFkUFLWbEBfrnOUfYL7lLT44nZkLwQGH8O+NT3rPoP18RZ7lZtQ/VD69Q8gaWt1qaDW0GloNrYZWtxpaDa2GVkOrodXtZ7b/AuUSJYEYdwnkAAAAAElFTkSuQmCC" alt="IJM" style={{height:28,filter:"brightness(0) invert(1)",display:"block",marginBottom:5}}/>
              <div style={{fontSize:20,fontWeight:800,color:C.white,letterSpacing:"-0.02em"}}>Marketing Health Dashboard</div>
            </div>
            <div style={{display:"flex",background:"rgba(255,255,255,0.08)",borderRadius:9,padding:3,gap:2}}>
              {[["cmo","👤 CMO View"],["qa","🗒️ Weekly Input"]].map(([k,l])=>(
                <button key={k} onClick={()=>setMode(k)} style={{padding:"6px 14px",borderRadius:7,border:"none",cursor:"pointer",background:mode===k?C.white:"transparent",color:mode===k?C.navy:"#8BACD4",fontSize:11,fontWeight:700,fontFamily:"inherit",transition:"all 0.15s",display:"flex",alignItems:"center",gap:5}}>
                  {l}{k==="qa"&&qaComplete&&<span style={{width:6,height:6,borderRadius:"50%",background:C.green,display:"inline-block"}}/>}
                </button>
              ))}
            </div>
          </div>

          {mode==="cmo"&&(
            <div style={{display:"flex",gap:1,overflowX:"auto"}}>
              {CMO_TABS.map((tab,i)=>(
                <button key={tab} onClick={()=>setCmoTab(i)} style={{padding:"9px 14px",border:"none",cursor:"pointer",fontSize:11,fontWeight:700,letterSpacing:"0.03em",fontFamily:"inherit",whiteSpace:"nowrap",background:cmoTab===i?C.white:"transparent",color:cmoTab===i?C.navy:"#8BACD4",borderRadius:"7px 7px 0 0",transition:"all 0.15s"}}>{tab}</button>
              ))}
            </div>
          )}

          {mode==="qa"&&(
            <div style={{paddingBottom:16,paddingTop:4}}>
              <div style={{fontSize:11,color:"#8BACD4"}}>
                <span style={{color:C.accent,fontWeight:700}}>Weekly Q&A</span> — one person, one question at a time, ~5 minutes. Answers save automatically.
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div style={{maxWidth:980,margin:"0 auto",padding:"22px 18px 60px"}}>
        {mode==="qa"&&(
          <QaWizard answers={answers} setAnswers={setAnswers} onComplete={handleQaComplete} reportPeriod={reportPeriod} setReportPeriod={setReportPeriod}/>
        )}
        {mode==="cmo"&&(
          <>
            {cmoTab===0&&<OverviewTab overview={overview} answers={answers} betsData={betsData} apiData={apiData} apiStatus={apiStatus} setApiData={setApiData} setApiStatus={setApiStatus} reportPeriod={reportPeriod} setReportPeriod={setReportPeriod} generating={generating} onGenerate={generateReport}/>}
            {cmoTab===1&&<RevenueTab answers={answers}/>}
            {cmoTab===2&&<ChannelsTab apiData={apiData} apiStatus={apiStatus}/>}
            {cmoTab===3&&<SocialTab apiData={apiData} apiStatus={apiStatus}/>}
            {cmoTab===4&&<PartnershipsTab answers={answers}/>}
            {cmoTab===5&&<CampaignsTab campaigns={campaigns} setCampaigns={setCampaigns} answers={answers}/>}
            {cmoTab===6&&<StrategyTab answers={answers} insightText={strategyInsight} insightLoading={strategyInsightLoading} onInsight={generateStrategyInsight}/>}
            {cmoTab===7&&<TeamTab answers={answers}/>}
          </>
        )}
      </div>
    </div>
  );
}
