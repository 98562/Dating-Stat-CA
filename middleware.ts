// Datingpool.ca v2.0 | Next.js 15 / OpenNext
// Serve only the calculator and its supporting pages. Existing APIs, verification
// files and framework assets pass through. Remove this file to restore v1.
import type { NextRequest } from "next/server";

export const config = {
  matcher: ["/", "/calculator", "/about", "/faq", "/methodology", "/sources", "/terms", "/privacy", "/sitemap.xml"]
};

export function middleware(request: NextRequest) {
  if (request.method !== "GET" && request.method !== "HEAD") return;
  const path = request.nextUrl.pathname.replace(/\/$/, "") || "/";
  const xml = path === "/sitemap.xml";
  const content = xml ? sitemap : pages[path];
  if (typeof content !== "string") return;
  return new Response(request.method === "HEAD" ? null : content, {
    headers: {
      "Content-Type": xml ? "application/xml; charset=utf-8" : "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
      "Referrer-Policy": "no-referrer",
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "DENY",
      "Permissions-Policy": "camera=(), microphone=(), geolocation=()"
    }
  });
}

const css = `*{box-sizing:border-box}
html{scroll-padding-top:16px}
body{margin:auto;background:#faf8f1;color:#123830;font:16px/1.5 system-ui,sans-serif;max-width:1180px;padding:0 5% 42px}
header,nav,.row,footer,.base,.buttons,#mobile{display:flex;align-items:center;justify-content:space-between;gap:12px}
header{height:82px;border-bottom:1px solid #cdd5cb}
.logo{font:bold 26px Georgia;letter-spacing:-1px;text-decoration:none}
.logo span,em{color:#b73f2a}
a{color:inherit;text-underline-offset:4px}
nav,footer{font-size:14px;gap:22px}
nav a{text-decoration:none}
a:hover,.link:hover{text-decoration:underline}
h1,h2,p{margin:0}
h1{font:normal clamp(42px,5.6vw,74px)/1.04 Georgia;letter-spacing:-.045em;margin:40px 0 14px}
h2{font:normal 29px/1.12 Georgia;letter-spacing:-1px}
.intro,.muted,small{color:#52665e}
.layout,.learn{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:22px;margin:30px 0;align-items:start}
section,article,form,.paper{border-radius:22px;padding:clamp(20px,2.5vw,34px);background:white;border:1px solid #d9ded4}
article{background:#103c34;color:#fffdf5;border:0}
section{margin-top:18px}
button,select,input{font:inherit;color:inherit;cursor:pointer}
button,.link{border:0;background:transparent;padding:0}
.link{text-decoration:underline;text-underline-offset:4px;font-size:14px}
.pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
label{display:block;font-size:14px;font-weight:600;margin-top:17px;min-width:0}
select{display:block;width:100%;margin-top:6px;border-radius:10px;background:#fff;border:1px solid #b6c5bb;padding:11px 8px;font-weight:400;font-size:16px;text-overflow:ellipsis}
label.check{display:flex;gap:11px;padding:14px 0;border-bottom:1px solid #e2e6de;cursor:pointer;margin:0;font-size:15px}
input{accent-color:#19654e}
input[type=checkbox]{width:20px;height:20px;margin:2px 0;flex:none}
small{display:block;font-weight:400;font-size:13px}
input[type=range]{width:100%;margin:14px 0}
output{float:right}
.base{background:#eff4e7;border-radius:10px;padding:12px;font-size:14px}
.tag{font-size:11px;font-weight:750;text-transform:uppercase;letter-spacing:.13em}
#place{font-size:14px;text-align:right}
#total{font:normal clamp(48px,5.6vw,74px)/1.1 Georgia;letter-spacing:-.045em;color:#dcf799;margin:9px 0 2px}
#dots{display:grid;grid-template-columns:repeat(25,1fr);gap:clamp(3px,.39vw,6px);margin:22px 0 14px}
#dots span{aspect-ratio:1;border-radius:50%;background:#477069}
#dots .hit{background:#dcf799}
article small{color:#c8dfd4;text-align:right}
article select{background:#184940;border-color:#72998b;color:white}
#note,#message{font-size:14px;margin-top:10px;color:#d6e6df}
.buttons{margin-top:20px}
.buttons button{flex:auto;background:#dcf799;color:#103c34;border-radius:24px;padding:11px 8px;font-weight:650;font-size:14px}
.buttons button+button{background:none;color:white;border:1px solid #72998b}
.buttons button:hover{box-shadow:0 0 0 2px #fff}
#message:empty{display:none}
details{margin-top:18px;border-top:1px solid #dce2d8;padding-top:16px}
summary{cursor:pointer;font-weight:600}
summary span{color:#ad4029}
details[open]>summary{margin-bottom:12px}
.muted,#saved,#limits{font-size:14px;margin:10px 0}
.effect,#steps .row{width:100%;border-top:1px solid #dce2d8;padding:13px 0;font-size:14px;text-align:left}
.effect b{display:block;color:#187156}
.effect:hover{background:#f4f7ed}
.effect strong{white-space:nowrap}
.learn{grid-template-columns:1fr 1fr;gap:5%;margin:40px 0}
.learn h2,.content h2{margin:12px 0}
.learn p,.content p{color:#425b52}
.content{max-width:770px;margin:40px auto;overflow-wrap:anywhere}
.content h1{font-size:clamp(38px,5vw,60px)}
.content h2{margin-top:30px}
.content p{margin:14px 0}
footer{margin-top:32px;border-top:1px solid #cdd5cb;padding-top:20px;flex-wrap:wrap}
footer nav{flex-wrap:wrap;gap:14px}
#mobile{display:none}
:focus-visible{outline:3px solid #eb8053;outline-offset:3px}

@media(max-width:790px){.layout,.learn{grid-template-columns:1fr;gap:18px}
header{height:68px}
.logo{font-size:22px}
header nav{gap:12px;font-size:13px}
header nav a:first-child{display:none}
h1{margin-top:26px}
.layout{margin:22px 0}
#mobile{display:flex;position:fixed;bottom:12px;left:5%;width:90%;background:#103c34;color:white;text-decoration:none;border-radius:30px;padding:12px 20px;box-shadow:0 4px 20px #12383033}
#mobile b{color:#dcf799}
#mobile.off{display:none}
body{padding-bottom:88px}
.learn{margin:28px 0}
#dots{gap:4px}
}

@media(max-width:400px){header nav a:nth-child(2){display:none}
.buttons{gap:5px}
.buttons button{font-size:13px}
.row{gap:6px}
h2{font-size:25px}
#total{font-size:44px}
#dots{gap:3px}
section,form,article{padding:16px}
}

.cardnote{text-align:left;font-size:12px;margin-top:14px}
.buttons{margin-top:12px}
.right,form,article,.learn>div{min-width:0}
#saved{overflow-wrap:anywhere}
#total{font-variant-numeric:lining-nums}
#ratio{line-height:1.25}
#legend{flex-shrink:0}
.effect{gap:8px}

@media(max-width:360px){#legend{flex-shrink:1}
.effect{font-size:13px}
header nav{gap:6px}
.logo{font-size:20px}
}

`;

const calculatorScript = `// Population, English only, French only, both official languages
const regions=['Canada','Newfoundland and Labrador','Prince Edward Island','Nova Scotia','New Brunswick','Quebec','Ontario','Manitoba','Saskatchewan','Alberta','British Columbia','Yukon','Northwest Territories','Nunavut'];
const population=[41859936,553156,183586,1105798,886694,9071046,16283081,1519968,1281014,5117816,5717969,50602,45973,43233];
const languages=[[69,11.2,18],[94.7,0,5.1],[86.2,.1,12.7],[89.3,.1,10.3],[57.9,7.9,34],[5.3,47.3,46.4],[86.5,.3,10.8],[90.3,.1,8.3],[94.5,0,4.7],[92.3,.1,6.1],[90.1,0,6.6],[85.2,.2,14.2],[88.6,.2,10.6],[90.3,.2,3.8]];
const groupNames=['South Asian','Chinese','Black','Filipino','Arab','Latin American','Southeast Asian','West Asian','Korean','Japanese','Other designated group','Multiple designated groups','Outside designated groups'];
const groupN=[2571400,1715775,1547865,957355,694020,580240,390340,360490,218135,98895,172885,331800,26689275];
// 2021 Canada, ages 18–19 then 20–24 through 80–84. Men+, Women+.
const ages=[[411800,1138825,1228135,1252790,1238515,1175875,1129185,1161665,1299980,1253335,1065305,879845,589090,370905],[389120,1063435,1193370,1266040,1272830,1223530,1174985,1206685,1347350,1318245,1145665,967735,671845,469640]];
const couples=[[.5,9.3,32.4,56.4,68.3,71.9,72.8,71.7,70.8,72.1,74,75.5,75.5,72.7],[1.3,16.2,45.6,65.4,71.4,71.3,70.1,68.8,67.7,66.5,63.6,58.7,50.6,38.6]];
// Approximate survival curve fitted to 5th and 95th percentiles
const heights=[[[165.76,187.69],[163.83,185.11],[162.02,183.11]],[[153.26,173.23],[150.95,173.53],[147.82,168.98]]];
function tail(cm,a,g){
 const [lo,hi]=heights[g][a<40?0:a<60?1:2];
 return 1/(1+Math.exp(2*Math.log(19)*(cm-(hi+lo)/2)/(hi-lo)));
}
const defaults={region:0,gender:0,min:25,max:34,single:true,degree:true,income:true,lang:1,drink:0,low:0,high:0,groups:[],personal:100,earn:21.14};
function calculate(s){
 const pop=population[s.region], [en,fr,both]=languages[s.region];
 let cohort=0,base=0,rows=[];
 for(let a=s.min;a<=s.max;a++)for(let g=0;g<2;g++){
 if(s.gender && s.gender!==g+1)continue;
 const i=Math.floor(a/5)-3, count=pop*ages[g][i]/36991981/(i?5:2);
 cohort+=count;
 const n=count*(s.single?1-couples[g][i]/100:1);
 base+=n;rows.push({a,g,n});
 }
 const steps=[];
 const apply=(key,name,fn)=>{
 let n=0;for(const r of rows){r.n*=fn(r.a,r.g);n+=r.n}
 steps.push({key,name,n});
 };
 if(s.degree)apply('degree','Bachelor’s or higher',a=>a>=25&&a<=34?1176627/2960408:.329);
 if(s.income)apply('income','Income over $80k',()=>s.earn/100);
 if(s.lang)apply('lang',['','English','French','English and French'][s.lang],()=>[100,en+both,fr+both,both][s.lang]/100);
 if(s.drink)apply('drink',s.drink===1?'0 drinks':'0–2 drinks',a=>{
 const i=a<23?0:a<35?1:a<45?2:a<55?3:a<65?4:5;
 return ([67.1,55.3,51.9,50.7,50.7,56.9][i]+(s.drink===2?[11.4,14.6,16.3,16.7,15.6,14.8][i]:0))/100});
 if(s.low||s.high)apply('height','Height range',(a,g)=>(s.low?tail(s.low,a,g):1)-(s.high?tail(s.high+1,a,g):0));
 if(s.groups.length)apply('groups','Population groups',()=>s.groups.reduce((v,i)=>v+groupN[i],0)/groupN.reduce((a,b)=>a+b));
 if(s.personal<100)apply('personal','Personal assumption',()=>s.personal/100);
 return {pop,cohort,base,steps,n:steps.length?steps[steps.length-1].n:base};
}
function relax(s,key){
 return {...s,...(key==='height'?{low:0,high:0}:{[key]:key==='personal'?100:key==='groups'?[]:0})};
}
function changes(s){
 return calculate(s).steps.map(({key,name})=>({key,name,n:calculate(relax(s,key)).n})).sort((a,b)=>b.n-a.n);
}

'use strict';
const $=id=>document.getElementById(id);
const put=(id,v)=>$(id).textContent=v;
const fmt=n=>Math.round(n).toLocaleString('en-CA');
const count=n=>n<=0?'0':n<1?'<1':fmt(+n.toPrecision(3));
const pct=p=>p>0&&p<.0001?'<0.01%':(100*p).toFixed(2)+'%';
const sequence=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const options=(id,list)=>list.forEach(([v,label])=>$(id).add(new Option(label,v)));
options('region',regions.map((r,i)=>[i,r]));
for(const key of ['min','max'])options(key,sequence(18,84).map(n=>[n,n]));
for(const key of ['low','high'])options(key,[[0,'Any'],...sequence(130,215).map(n=>{
 const inches=Math.round(n/2.54);return [n,n+' cm · '+Math.floor(inches/12)+'′'+inches%12+'″']
})]);
$('groups').innerHTML=groupNames.map((name,i)=>'<label class="check"><input type="checkbox" id="g'+i+'">'+name+'</label>').join('');
const indexes=['gender','drink','lang'];
let state,pinned,previous;
function set(s){
 state={...s};
 for(const k of Object.keys(defaults)){
 if(k==='groups')groupNames.forEach((_,i)=>$('g'+i).checked=s.groups.includes(i));
 else if(indexes.includes(k))$(k).selectedIndex=s[k];
 else if(typeof defaults[k]==='boolean')$(k).checked=!!s[k];
 else $(k).value=s[k];
 }
 render();
}
function read(id){
 previous=null;
 for(const k of Object.keys(defaults)){
 if(k==='groups')state.groups=groupNames.map((_,i)=>i).filter(i=>$('g'+i).checked);
 else state[k]=indexes.includes(k)?$(k).selectedIndex:typeof defaults[k]==='boolean'?$(k).checked:+$(k).value;
 }
 for(const [l,h] of [['min','max'],['low','high']])if(state[h]&&state[l]>state[h]){
 const other=id===l?h:l;$(other).value=state[other]=state[id];
 }
 render();
}
function desc(s){
 return regions[s.region]+' · '+['Everyone','Men+','Women+'][s.gender]+' · '+s.min+'–'+s.max+(s.single?' · Excludes cohabiting couples':' · All relationship statuses');
}
function summary(s){
 return calculate(s).steps.map(x=>({height:(s.low||'any')+'–'+(s.high||'any')+' cm',income:'$80k+ ('+s.earn+'%)',personal:s.personal+'% retained',groups:s.groups.map(i=>groupNames[i]).join(' / ')})[x.key]||x.name).join(' · ')||'No extra preferences';
}
function render(){
 const s=state, r=calculate(s), ref=$('ref').selectedIndex, denom=[r.base,r.cohort,r.pop][ref], p=r.n/denom;
 put('place',regions[s.region]);put('base','≈ '+count(r.base));
 put('degreeNote',s.min>=25&&s.max<=34?'39.75% national example share':'Uses national shares, including a 25–64 proxy');
 put('incNote','2020 income · '+s.earn+'% '+(s.earn===21.14?'example share':'assumed share'));
 put('shareValue',s.personal+'%');put('earnValue',s.earn+'%');
 put('num',s.groups.length?'('+s.groups.length+')':'');
 const extra=r.steps.filter(x=>!['degree','income','lang'].includes(x.key)).length;
 put('active',extra?'('+extra+' active)':'');
 put('total','≈ '+count(r.n));put('compact','≈ '+count(r.n));
 put('subtitle',['Everyone','Men+','Women+'][s.gender]+', ages '+s.min+'–'+s.max+' · '+r.steps.length+' extra '+(r.steps.length===1?'preference':'preferences'));
 const lit=Math.round(200*p);
 $('dots').innerHTML=Array.from({length:200},(_,i)=>'<span'+(i<lit?' class="hit"':'')+'></span>').join('');
 put('ratio',pct(p)+(p>0&&p<=.4?' · 1 in '+fmt(1/p):''));
 put('legend',lit+' / 200 dots · rounded');
 put('note',['Of about '+count(denom)+' people after your age, gender and relationship choices.','Of about '+count(denom)+' people in this age and gender group, including couples.','Of all '+fmt(r.pop)+' residents, including children.'][ref]+(lit===0&&p>0?' Too few to light a dot.':''));
 put('perspective','Your estimate represents '+pct(r.n/r.base)+' of your starting group and '+pct(r.n/r.pop)+' of all residents in '+regions[s.region]+'. The pool stays the same when you change the comparison group.');
 const effects=changes(s);
 $('effects').innerHTML=effects.map(x=>'<button class="row effect" data-key="'+x.key+'"><span>Remove filter · '+x.name+'<b>+'+count(Math.max(0,x.n-r.n))+' people</b></span><strong>≈ '+count(x.n)+' ↗</strong></button>').join('')||'Add a preference to see its impact.';
 $('undo').hidden=!previous;
 $('steps').innerHTML=[['All residents · Oct 2026',r.pop],['Age and gender',r.cohort],...(s.single?[['Outside cohabiting couples',r.base]]:[]),...r.steps.map(x=>[x.name,x.n])].map(([label,n],i)=>'<div class="row"><span>'+label+'</span><b>'+(i?'≈ '+count(n):fmt(n))+'</b></div>').join('');
 put('limits','The population total is published. Later counts are modelled using national shares except for regional language data. Counts are rounded after calculation. '+(s.income?'Income uses a fixed share across ages and genders. ':'')+(s.degree&&s.income?'Education and income may overlap, so the combined estimate is especially uncertain. ':'')+(s.groups.length?'National group shares may differ sharply from local shares.':''));
 $('comparison').hidden=!pinned;
 put('pin',pinned?'Replace saved scenario':'Compare scenarios');
 if(pinned){
 const old=calculate(pinned).n,d=r.n-old;
 $('saved').innerHTML='<b>Saved · ≈ '+count(old)+'</b><p>'+desc(pinned)+'</p><p>'+summary(pinned)+'</p><br><b>Current · ≈ '+count(r.n)+'</b><p>'+desc(s)+'</p><p>'+summary(s)+'</p><br><b>'+(d===0?'Change a setting to compare.':count(Math.abs(d))+(d>0?' more':' fewer')+' people')+'</b>';
 }
 put('message','');bar();
}
$('filters').oninput=e=>read(e.target.id);
$('filters').onsubmit=e=>e.preventDefault();
$('ref').onchange=render;
$('reset').onclick=()=>{pinned=previous=null;$('ref').selectedIndex=0;$('extra').open=false;set(defaults)};
$('effects').onclick=e=>{const b=e.target.closest('[data-key]');if(!b)return;previous={...state};set(relax(state,b.dataset.key));$('undo').focus({preventScroll:true})};
$('undo').onclick=()=>{const s=previous;previous=null;set(s)};
$('pin').onclick=()=>{pinned={...state};render();put('message','Saved for this visit. Change any preference to compare below.')};
$('restore').onclick=()=>{previous=null;set(pinned)};
$('clear').onclick=()=>{pinned=null;render()};
$('save').onclick=()=>{
 try{
 const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=800;
 const c=canvas.getContext('2d'),r=calculate(state);
 c.fillStyle='#103c34';c.fillRect(0,0,1200,800);
 const line=(str,y,font,color='#faf8f1')=>{c.fillStyle=color;c.font=font;c.fillText(str,70,y,1060)};
 line('♥  datingpool.ca',100,'bold 50px Georgia');
 line('My estimated pool',215,'42px sans-serif');
 line('≈ '+count(r.n)+' people',355,'108px Georgia','#dcf799');
 line(desc(state),450,'34px sans-serif');
 line(pct(r.n/r.base)+' of my starting group',530,'42px sans-serif');
 line('Canadian population estimates · October 2026',670,'30px sans-serif');
 line('Modelled with older surveys and preferences. Dating availability unknown.',725,'27px sans-serif');
 const a=document.createElement('a');a.download='datingpool.png';a.href=canvas.toDataURL();document.body.append(a);a.click();a.remove();
 put('message','Card prepared with location, age, gender and relationship settings. Other preferences are omitted.');
 }catch{put('message','Image export unavailable. You can take a screenshot instead.')}
};
function bar(){ $('mobile').classList.toggle('off',$('result').getBoundingClientRect().top<innerHeight*.8) }
addEventListener('scroll',bar,{passive:true});addEventListener('resize',bar);
set(defaults);bar();
`;

const sitemap = `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://datingpool.ca/</loc></url><url><loc>https://datingpool.ca/methodology</loc></url><url><loc>https://datingpool.ca/sources</loc></url><url><loc>https://datingpool.ca/faq</loc></url><url><loc>https://datingpool.ca/about</loc></url><url><loc>https://datingpool.ca/privacy</loc></url><url><loc>https://datingpool.ca/terms</loc></url></urlset>`;

const pages: Record<string, string> = {
  "/about": `<!doctype html><html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>About Datingpool.ca | Datingpool.ca</title><meta name="description" content="About Datingpool.ca. Explore Canadian population estimates and see how dating preferences affect the numbers."><link rel="canonical" href="https://datingpool.ca/about"><meta name="theme-color" content="#103c34"><meta name="referrer" content="no-referrer"><style>${css}</style></head><body><header><a class="logo" href="/"><span>♥</span> datingpool.ca</a><nav><a href="/calculator">Calculator</a><a href="/methodology">Method</a><a href="/faq">FAQ</a></nav></header><main class="content"><h1>About Datingpool.ca</h1>
<p>Datingpool.ca is an independent Canadian calculator for adults curious about the numbers behind dating preferences. It began with a question about how quickly several common preferences can narrow a large population.</p>
<h2>Our approach</h2>
<p>We show the starting group, the assumptions and the effect of changing one choice at a time. You can see how the arithmetic works without creating an account or uploading a profile.</p>
<p>People are more complicated than survey categories. A smaller estimate says nothing about your worth or the quality of a potential relationship.</p>
<p><a href="/">Return to calculator →</a></p></main><footer>Datingpool.ca · Canada · 18+<nav><a href="/">Home</a><a href="/about">About</a><a href="/methodology">Methodology</a><a href="/sources">Sources</a><a href="/faq">FAQ</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a></nav></footer></body></html>`,
  "/calculator": `<!doctype html><html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Canada Dating Pool Calculator | Datingpool.ca</title><meta name="description" content="Canada Dating Pool Calculator. Explore Canadian population estimates and see how dating preferences affect the numbers."><link rel="canonical" href="https://datingpool.ca/"><meta name="theme-color" content="#103c34"><meta name="referrer" content="no-referrer"><style>${css}</style></head><body><header><a class="logo" href="/"><span>♥</span> datingpool.ca</a><nav><a href="/calculator">Calculator</a><a href="/methodology">Method</a><a href="/faq">FAQ</a></nav></header><main>
<h1>How big is <em>your dating pool?</em></h1>
<p class="intro">Explore Canadian demographics, one preference at a time. Change any setting to see your estimate.</p>
<noscript>This calculator requires JavaScript. Our methodology and sources are available below.</noscript>
<div class="layout">
<form id="filters" autocomplete="off">
<div class="row">
<h2>Your preferences</h2><button type="button" id="reset" class="link">Reset</button></div>
<div class="pair"><label>Location<select id="region"></select></label><label>Interested in<select id="gender"><option>Everyone</option><option>Men+</option><option>Women+</option></select></label></div>
<div class="pair"><label>Age from<select id="min"></select></label><label>Age to<select id="max"></select></label></div>
<label class="check"><input type="checkbox" id="single"><span>Exclude people living as a couple<small>Others may still be in a relationship.</small></span></label>
<div class="base"><span>Starting group</span><b id="base"></b></div>
<label class="check"><input type="checkbox" id="degree"><span>Bachelor’s degree or higher<small id="degreeNote"></small></span></label>
<label class="check"><input type="checkbox" id="income"><span>Income over $80,000<small id="incNote"></small></span></label>
<label>Language<select id="lang"><option>Any language</option><option>Can speak English</option><option>Can speak French</option><option>Can speak both English and French</option></select></label>
<details id="extra" open><summary>More preferences <span id="active"></span></summary>
<label>Weekly alcohol consumption<select id="drink"><option>Any amount</option><option>0 standard drinks</option><option>0–2 standard drinks</option></select></label>
<div class="pair"><label>Min height<select id="low"></select></label><label>Max height<select id="high"></select></label></div>
<small>Approximate height distribution from 2009–11 measurements. Extreme values are especially uncertain.</small>
<details><summary>Population groups <span id="num"></span></summary><small>Optional 2021 national census categories. Select any combination. No selection includes everyone. The final category includes Indigenous people and others outside the designated groups.</small><div id="groups"></div></details>
<label>Personal assumption <output id="shareValue"></output><input type="range" min="0" max="100" id="personal"></label><small>What share of the remaining group might meet another preference? Leave at 100% to skip.</small>
<label>Share above $80k <output id="earnValue"></output><input type="range" min="0" max="100" step=".01" id="earn"></label><small>Applies when the income filter is on. The default 21.14% comes from our national 25–34 example. Change it to test your own assumption.</small>
</details>
</form>
<div class="right"><article id="result">
<div class="row"><span class="tag">Estimated pool</span><span id="place"></span></div>
<div aria-live="polite" aria-atomic="true"><div id="total"></div><div id="subtitle"></div></div>
<div id="dots" aria-hidden="true"></div>
<div class="row"><b id="ratio"></b><small id="legend"></small></div>
<label>Compare with<select id="ref"><option>Starting group</option><option>Everyone in my age and gender selection</option><option>All residents of this location</option></select></label>
<p id="note"></p>
<small class="cardnote">Saved cards include location, age, gender and relationship settings.</small><div class="buttons"><button id="pin">Compare scenarios</button><button id="save">Save card ↓</button></div>
<div id="message" role="status"></div>
</article>
<section id="comparison" hidden><div class="row">
<h2>Scenario comparison</h2><button class="link" id="clear">Clear</button></div><div id="saved"></div><button id="restore" class="link">Restore saved settings</button></section>
<section>
<h2>What makes the difference?</h2><p class="muted">Each row shows the new total after removing one filter. Select a row to try it.</p><div id="effects"></div><button id="undo" hidden class="link">Undo change</button></section>
</div></div>
<details class="paper" open><summary>See the calculation step by step</summary><div id="steps"></div><p id="limits"></p><a href="/methodology">Explore the method →</a></details>
<div class="learn"><div><div class="tag">Reading the result</div>
<h2>One pool, two perspectives</h2><p id="perspective"></p></div><div><div class="tag">Try an experiment</div>
<h2>Which matters more?</h2>
<p>Save your settings with “Compare scenarios”. Widen your age range by two years, then restore your first scenario and remove a preference. Compare how many people each change adds.</p></div></div>
<p class="muted">For adults 18+. These estimates describe demographic overlap. Mutual interest and dating availability are unknown. <a href="/sources">See sources and dates</a>.</p>
<a id="mobile" href="#result">View estimate <b id="compact"></b> ↓</a>
</main>
<footer>Datingpool.ca · Canada · 18+<nav><a href="/">Home</a><a href="/about">About</a><a href="/methodology">Methodology</a><a href="/sources">Sources</a><a href="/faq">FAQ</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a></nav></footer><script>${calculatorScript}</script></body></html>`,
  "/faq": `<!doctype html><html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Common questions | Datingpool.ca</title><meta name="description" content="Common questions. Explore Canadian population estimates and see how dating preferences affect the numbers."><link rel="canonical" href="https://datingpool.ca/faq"><meta name="theme-color" content="#103c34"><meta name="referrer" content="no-referrer"><style>${css}</style></head><body><header><a class="logo" href="/"><span>♥</span> datingpool.ca</a><nav><a href="/calculator">Calculator</a><a href="/methodology">Method</a><a href="/faq">FAQ</a></nav></header><main class="content"><h1>Common questions</h1>
<h2>Can I meet these people here?</h2>
<p>No profiles are collected. The number is a demographic scenario. It cannot measure proximity, mutual attraction, sexual orientation or willingness to date.</p>

<h2>Why does the percentage change when the count stays the same?</h2>
<p>Imagine 100 people in your starting group, in a town of 1,000. If 10 meet your preferences, that is 10% of the group and 1% of the town. The comparison menu changes which total you divide by.</p>

<h2>Can I add up the gains from removing two filters?</h2>
<p>No. Suppose half of 100 people meet a language preference and half meet a degree preference. Under independence, 25 meet both. Removing either adds 25, while removing both adds 75. Try the comparison button to measure a combination directly.</p>

<h2>Does zero mean nobody qualifies?</h2>
<p>A zero input can force the result to zero. A positive estimate under one person is shown as &lt;1. The graphic rounds to the nearest of 200 dots, so a small positive share may light none.</p>

<h2>Why can’t I pick a city?</h2>
<p>The regional model uses national age shares. A city estimate with those assumptions could hide a university town’s younger population or a retirement community’s older one.</p>

<h2>Are my settings saved?</h2>
<p>The saved scenario lives in this page’s memory. Reset clears it. Downloading a card saves an image on your device. Review it before sharing.</p>
<p><a href="/">Return to calculator →</a></p></main><footer>Datingpool.ca · Canada · 18+<nav><a href="/">Home</a><a href="/about">About</a><a href="/methodology">Methodology</a><a href="/sources">Sources</a><a href="/faq">FAQ</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a></nav></footer></body></html>`,
  "/": `<!doctype html><html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Canada Dating Pool Calculator | Datingpool.ca</title><meta name="description" content="Canada Dating Pool Calculator. Explore Canadian population estimates and see how dating preferences affect the numbers."><link rel="canonical" href="https://datingpool.ca/"><meta name="theme-color" content="#103c34"><meta name="referrer" content="no-referrer"><style>${css}</style></head><body><header><a class="logo" href="/"><span>♥</span> datingpool.ca</a><nav><a href="/calculator">Calculator</a><a href="/methodology">Method</a><a href="/faq">FAQ</a></nav></header><main>
<h1>How big is <em>your dating pool?</em></h1>
<p class="intro">Explore Canadian demographics, one preference at a time. Change any setting to see your estimate.</p>
<noscript>This calculator requires JavaScript. Our methodology and sources are available below.</noscript>
<div class="layout">
<form id="filters" autocomplete="off">
<div class="row">
<h2>Your preferences</h2><button type="button" id="reset" class="link">Reset</button></div>
<div class="pair"><label>Location<select id="region"></select></label><label>Interested in<select id="gender"><option>Everyone</option><option>Men+</option><option>Women+</option></select></label></div>
<div class="pair"><label>Age from<select id="min"></select></label><label>Age to<select id="max"></select></label></div>
<label class="check"><input type="checkbox" id="single"><span>Exclude people living as a couple<small>Others may still be in a relationship.</small></span></label>
<div class="base"><span>Starting group</span><b id="base"></b></div>
<label class="check"><input type="checkbox" id="degree"><span>Bachelor’s degree or higher<small id="degreeNote"></small></span></label>
<label class="check"><input type="checkbox" id="income"><span>Income over $80,000<small id="incNote"></small></span></label>
<label>Language<select id="lang"><option>Any language</option><option>Can speak English</option><option>Can speak French</option><option>Can speak both English and French</option></select></label>
<details id="extra"><summary>More preferences <span id="active"></span></summary>
<label>Weekly alcohol consumption<select id="drink"><option>Any amount</option><option>0 standard drinks</option><option>0–2 standard drinks</option></select></label>
<div class="pair"><label>Min height<select id="low"></select></label><label>Max height<select id="high"></select></label></div>
<small>Approximate height distribution from 2009–11 measurements. Extreme values are especially uncertain.</small>
<details><summary>Population groups <span id="num"></span></summary><small>Optional 2021 national census categories. Select any combination. No selection includes everyone. The final category includes Indigenous people and others outside the designated groups.</small><div id="groups"></div></details>
<label>Personal assumption <output id="shareValue"></output><input type="range" min="0" max="100" id="personal"></label><small>What share of the remaining group might meet another preference? Leave at 100% to skip.</small>
<label>Share above $80k <output id="earnValue"></output><input type="range" min="0" max="100" step=".01" id="earn"></label><small>Applies when the income filter is on. The default 21.14% comes from our national 25–34 example. Change it to test your own assumption.</small>
</details>
</form>
<div class="right"><article id="result">
<div class="row"><span class="tag">Estimated pool</span><span id="place"></span></div>
<div aria-live="polite" aria-atomic="true"><div id="total"></div><div id="subtitle"></div></div>
<div id="dots" aria-hidden="true"></div>
<div class="row"><b id="ratio"></b><small id="legend"></small></div>
<label>Compare with<select id="ref"><option>Starting group</option><option>Everyone in my age and gender selection</option><option>All residents of this location</option></select></label>
<p id="note"></p>
<small class="cardnote">Saved cards include location, age, gender and relationship settings.</small><div class="buttons"><button id="pin">Compare scenarios</button><button id="save">Save card ↓</button></div>
<div id="message" role="status"></div>
</article>
<section id="comparison" hidden><div class="row">
<h2>Scenario comparison</h2><button class="link" id="clear">Clear</button></div><div id="saved"></div><button id="restore" class="link">Restore saved settings</button></section>
<section>
<h2>What makes the difference?</h2><p class="muted">Each row shows the new total after removing one filter. Select a row to try it.</p><div id="effects"></div><button id="undo" hidden class="link">Undo change</button></section>
</div></div>
<details class="paper"><summary>See the calculation step by step</summary><div id="steps"></div><p id="limits"></p><a href="/methodology">Explore the method →</a></details>
<div class="learn"><div><div class="tag">Reading the result</div>
<h2>One pool, two perspectives</h2><p id="perspective"></p></div><div><div class="tag">Try an experiment</div>
<h2>Which matters more?</h2>
<p>Save your settings with “Compare scenarios”. Widen your age range by two years, then restore your first scenario and remove a preference. Compare how many people each change adds.</p></div></div>
<p class="muted">For adults 18+. These estimates describe demographic overlap. Mutual interest and dating availability are unknown. <a href="/sources">See sources and dates</a>.</p>
<a id="mobile" href="#result">View estimate <b id="compact"></b> ↓</a>
</main>
<footer>Datingpool.ca · Canada · 18+<nav><a href="/">Home</a><a href="/about">About</a><a href="/methodology">Methodology</a><a href="/sources">Sources</a><a href="/faq">FAQ</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a></nav></footer><script>${calculatorScript}</script></body></html>`,
  "/methodology": `<!doctype html><html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>How the estimate works | Datingpool.ca</title><meta name="description" content="How the estimate works. Explore Canadian population estimates and see how dating preferences affect the numbers."><link rel="canonical" href="https://datingpool.ca/methodology"><meta name="theme-color" content="#103c34"><meta name="referrer" content="no-referrer"><style>${css}</style></head><body><header><a class="logo" href="/"><span>♥</span> datingpool.ca</a><nav><a href="/calculator">Calculator</a><a href="/methodology">Method</a><a href="/faq">FAQ</a></nav></header><main class="content"><h1>How the estimate works</h1>
<p>We start with the October 1, 2026 population of the selected location. Each calculation uses unrounded values until the display step. The final count is rounded to about three significant figures.</p>

<h2>Building a starting group</h2>
<p>We apply Canada’s 2021 age and gender mix to each local total. We split five-year bands evenly across years and use a separate two-year band for 18–19. For each age and gender, we optionally remove the national share living as a couple. Ages 18–19 use the 15–19 couple rate. This cannot identify people dating someone who lives elsewhere.</p>

<h2>Adding preferences</h2>
<p>We multiply the remaining count in each age and gender group by the selected shares, then add the results. This assumes independence within each group. If degree holders are more likely to earn over $80,000, the model can underestimate how many meet both criteria. No statistical confidence interval is available for these combinations.</p>

<p>In the default example we start with about 5.59 million people aged 25–34. About 2.79 million remain after excluding couples. Applying the degree share (39.75%), income assumption (21.14%) and English share (87%) leaves about 204,000. Removing the income assumption raises the result to about 964,000. Each comparison reruns the calculation from the beginning.</p>

<h2>Why results changed</h2>
<p>The earlier calculator used a January population snapshot, different age weights and an age-specific language estimate. This edition uses the October total, national census age bands, couple rates by gender and regional language shares for all ages. A change between versions cannot be interpreted as a change in Canadian dating behaviour.</p>

<h2>What varies by location?</h2>
<p>Only the total population and language shares. Other inputs use national data or explicit assumptions. Local age, income, education and cultural patterns can differ substantially. Treat smaller regions and narrow filters with particular caution.</p>

<h2>Height and other assumptions</h2>
<p>For each sex and age band, a logistic curve passes through the measured 5th and 95th height percentiles. We use the nearest band for ages outside 20–79 and approximate the gender categories with the survey’s male and female groups. The upper centimetre is included. Tails are extrapolations. Alcohol use varies by age. Selected census population groups are added together before filtering. The personal slider applies one final percentage.</p><a href="/sources">Review the data →</a>
<p><a href="/">Return to calculator →</a></p></main><footer>Datingpool.ca · Canada · 18+<nav><a href="/">Home</a><a href="/about">About</a><a href="/methodology">Methodology</a><a href="/sources">Sources</a><a href="/faq">FAQ</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a></nav></footer></body></html>`,
  "/privacy": `<!doctype html><html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Privacy | Datingpool.ca</title><meta name="description" content="Privacy. Explore Canadian population estimates and see how dating preferences affect the numbers."><link rel="canonical" href="https://datingpool.ca/privacy"><meta name="theme-color" content="#103c34"><meta name="referrer" content="no-referrer"><style>${css}</style></head><body><header><a class="logo" href="/"><span>♥</span> datingpool.ca</a><nav><a href="/calculator">Calculator</a><a href="/methodology">Method</a><a href="/faq">FAQ</a></nav></header><main class="content"><h1>Privacy</h1>
<p>December 18, 2026</p>
<h2>Your preferences</h2>
<p>The calculator runs on your device. Its code does not send preferences to a server, put them in URLs or write them to cookies or browser storage. Scenario comparisons stay in page memory. Your browser may retain page state when you navigate back.</p>
<h2>Downloads and visits</h2>
<p>A downloaded card contains the location, age range, gender selection, relationship setting and estimate. You decide whether to share it. This build includes no ad or analytics scripts. Hosting providers may process routine request information such as IP address, browser type and time. External links open sites with their own privacy practices.</p>
<p><a href="/">Return to calculator →</a></p></main><footer>Datingpool.ca · Canada · 18+<nav><a href="/">Home</a><a href="/about">About</a><a href="/methodology">Methodology</a><a href="/sources">Sources</a><a href="/faq">FAQ</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a></nav></footer></body></html>`,
  "/sources": `<!doctype html><html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Data sources | Datingpool.ca</title><meta name="description" content="Data sources. Explore Canadian population estimates and see how dating preferences affect the numbers."><link rel="canonical" href="https://datingpool.ca/sources"><meta name="theme-color" content="#103c34"><meta name="referrer" content="no-referrer"><style>${css}</style></head><body><header><a class="logo" href="/"><span>♥</span> datingpool.ca</a><nav><a href="/calculator">Calculator</a><a href="/methodology">Method</a><a href="/faq">FAQ</a></nav></header><main class="content"><h1>Data sources</h1>
<p>Data reviewed December 18, 2026. Figures are adapted from Statistics Canada. This independent calculator and its interpretations have no government endorsement.</p>

<h2>Population and relationships</h2>

<p><a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1710000901">Quarterly population estimates</a> · October 1, 2026. Canada and all 13 provinces and territories. These are snapshots and can be revised.</p>

<p><a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=9810002201">Age and gender</a> and <a href="https://www150.statcan.gc.ca/n1/daily-quotidien/220713/g-b002-eng.htm">living in a couple</a> · 2021 Census. National distributions, including census rounding. Men+ and Women+ include some non-binary respondents distributed between categories for reporting.</p>

<h2>Education and income</h2>
<p>For ages 25–34 we retain the earlier Datingpool.ca degree factor of 1,176,627 divided by 2,960,408. For other ages we use the <a href="https://www.statcan.gc.ca/o1/en/plus/5511-black-history-month-celebrating-heritage-and-diversity">national 25–64 degree share</a> of 32.9%, a weak proxy for students and older adults.</p>

<p>The $80,000 filter starts with the earlier calculator’s 25–34 example, 248,756 divided by 1,176,627, rounded to 21.14%. This editable assumption is applied to all age groups. The underlying <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=9810006401">census income table</a> measures 2020 dollars. There is no inflation adjustment or independently measured income distribution for the selected group.</p>

<h2>Language and population groups</h2>
<p><a href="https://www150.statcan.gc.ca/n1/daily-quotidien/220817/dq220817a-eng.htm">Official language knowledge</a> · 2021 regional shares. English and French each include bilingual respondents. The bilingual option counts only people who speak both.</p>

<p><a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=9810035102">Census population categories</a> · 2021 national private-household totals. The final three options correspond to the census categories for other, multiple and people outside the visible minority classification. These broad administrative groups do not describe individual identity or ancestry.</p>

<h2>Survey estimates</h2>
<p><a href="https://www150.statcan.gc.ca/n1/pub/82-626-x/2013001/t023-eng.htm">Measured heights</a> · 2009–2011, Table 22. <a href="https://www150.statcan.gc.ca/n1/daily-quotidien/241002/t001a-eng.htm">Weekly alcohol consumption</a> · 2023 Canadian Community Health Survey, excluding territories. We apply national age rates to all locations. Zero reported drinks in the reference week does not imply lifelong abstinence.</p>
<p><a href="/">Return to calculator →</a></p></main><footer>Datingpool.ca · Canada · 18+<nav><a href="/">Home</a><a href="/about">About</a><a href="/methodology">Methodology</a><a href="/sources">Sources</a><a href="/faq">FAQ</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a></nav></footer></body></html>`,
  "/terms": `<!doctype html><html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Terms of use | Datingpool.ca</title><meta name="description" content="Terms of use. Explore Canadian population estimates and see how dating preferences affect the numbers."><link rel="canonical" href="https://datingpool.ca/terms"><meta name="theme-color" content="#103c34"><meta name="referrer" content="no-referrer"><style>${css}</style></head><body><header><a class="logo" href="/"><span>♥</span> datingpool.ca</a><nav><a href="/calculator">Calculator</a><a href="/methodology">Method</a><a href="/faq">FAQ</a></nav></header><main class="content"><h1>Terms of use</h1>
<p>December 18, 2026</p>
<p>Datingpool.ca is intended for adults 18 and older for personal exploration and education. Results are statistical illustrations based on survey data and assumptions. They cannot identify individuals, establish relationship availability or predict success.</p>
<p>Avoid using estimates to make decisions about an individual. When sharing results, include the location, age range, assumptions and date so others can interpret the figures. Estimates may change as sources and methods are revised.</p>
<p><a href="/">Return to calculator →</a></p></main><footer>Datingpool.ca · Canada · 18+<nav><a href="/">Home</a><a href="/about">About</a><a href="/methodology">Methodology</a><a href="/sources">Sources</a><a href="/faq">FAQ</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a></nav></footer></body></html>`,
};
