/* 브라우저 안 자바 채점기: CheerpJ 로 javac 컴파일 후 테스트 케이스 실행. window.Judge */
(function(){
'use strict';
const LOADER='https://cjrtnc.leaningtech.com/5.0/loader.js';

/* ---- 루프 계측: while/for 조건에 Harness.t() 삽입 (줄 수 불변) ---- */
function instrument(src){
  const n=src.length;
  // 문자열·문자·텍스트블록·주석이 i에서 시작하면 끝 위치, 아니면 -1
  function skip(i){
    const c=src[i],d=src[i+1];
    if(c==='/'&&d==='/'){const j=src.indexOf('\n',i);return j<0?n:j;}
    if(c==='/'&&d==='*'){const j=src.indexOf('*/',i+2);return j<0?n:j+2;}
    if(c==='"'&&d==='"'&&src[i+2]==='"'){let j=i+3;while(j<n&&!src.startsWith('"""',j)){if(src[j]==='\\')j++;j++;}return Math.min(n,j+3);}
    if(c==='"'||c==="'"){let j=i+1;while(j<n&&src[j]!==c&&src[j]!=='\n'){if(src[j]==='\\')j++;j++;}return Math.min(n,j+1);}
    return -1;
  }
  const idc=/[A-Za-z0-9_$]/;
  let o='',i=0;
  while(i<n){
    const e=skip(i);
    if(e>=0){o+=src.slice(i,e);i=e;continue;}
    if(!idc.test(src[i])){o+=src[i++];continue;}
    let w=i;while(w<n&&idc.test(src[w]))w++;
    const word=src.slice(i,w);
    if(word!=='while'&&word!=='for'){o+=word;i=w;continue;}
    let j=w;while(j<n&&/\s/.test(src[j]))j++;
    if(src[j]!=='('){o+=word;i=w;continue;}
    // 짝 맞는 ) 찾기, 동시에 깊이 0의 ; 위치 수집
    let k=j+1,depth=1;const semis=[];
    while(k<n){
      const s=skip(k);if(s>=0){k=s;continue;}
      const c=src[k];
      if(c==='('||c==='['||c==='{')depth++;
      else if(c===')'||c===']'||c==='}'){if(--depth===0)break;}
      else if(c===';'&&depth===1)semis.push(k);
      k++;
    }
    if(k>=n){o+=word;i=w;continue;}  // 괄호가 안 닫힘: 그대로 두고 javac 에러에 맡김
    const ws=src.slice(w,j),inner=src.slice(j+1,k);
    let ni;
    if(word==='while')ni='Harness.t()&&('+instrument(inner)+')';
    else if(semis.length===2){
      const a=semis[0]-j-1,b=semis[1]-j-1,cond=inner.slice(a+1,b);
      ni=instrument(inner.slice(0,a))+';'+(cond.trim()===''?cond+'Harness.t()':'Harness.t()&&('+instrument(cond)+')')+';'+instrument(inner.slice(b+1));
    }else ni=instrument(inner);  // 향상된 for 등
    o+=word+ws+'('+ni+')';i=k+1;
  }
  return o;
}

/* ---- 상태 ---- */
let status='idle',started=false,H=null;
const subs=new Set();
function setStatus(s){status=s;J.status=s;subs.forEach(f=>{let r;try{r=f(s);}catch(e){r=false;}if(r===false)subs.delete(f);});}
// 등록 즉시 현재 상태로 한 번 호출. 이후 상태가 바뀔 때 fn(status)가 false를 돌려주면 구독 해제 (화면이 사라진 뒤 정리용).
function onStatus(fn){subs.add(fn);try{fn(status);}catch(e){subs.delete(fn);}}

function loadScript(src){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('로더를 불러오지 못함'));document.head.append(s);});}
// Harness.java 를 컴파일하면 나오는 .class 전부 (내부 클래스 Lim 포함)
const HARNESS_FILES=['Harness.class','Harness$Lim.class'];
async function init(){
  await loadScript(LOADER);
  await cheerpjInit({version:17,status:'none'});
  for(const f of HARNESS_FILES){
    const r=await fetch('cheerpj/'+encodeURIComponent(f),{cache:'no-cache'});
    if(!r.ok)throw new Error(f+' '+r.status);
    cheerpOSAddStringFile('/str/'+f,new Uint8Array(await r.arrayBuffer()));
  }
  const lib=await cheerpjRunLibrary('/str/');
  H=await lib.Harness;
  // javac·JVM 데우기
  cheerpOSAddStringFile('/str/W.java','public class W { public static void main(String[] a) { System.out.println(1); } }');
  const err=await H.compile('/str/W.java','/files/jt/W');
  if(err)throw new Error('워밍업 컴파일 실패: '+err);
  const out=await H.run('/files/jt/W','W','',3000);
  if(out.slice(0,2)!=='OK')throw new Error('워밍업 실행 실패: '+out);
}
function warm(){
  if(started)return;started=true;
  if(!/^https?:$/.test(location.protocol)){setStatus('off');return;}
  setStatus('loading');
  init().then(()=>setStatus('ready'),e=>{console.warn('Judge 사용 불가:',e);setStatus('off');});
}
function ready(){
  warm();
  if(status==='ready')return Promise.resolve(true);
  if(status==='off')return Promise.resolve(false);
  return new Promise(res=>onStatus(s=>{if(s==='ready'||s==='off'){res(s==='ready');return false;}}));
}

/* ---- 실행 ---- */
const paint=()=>new Promise(r=>{let d=0;const f=()=>{if(!d){d=1;setTimeout(r);}};requestAnimationFrame(f);setTimeout(f,100);});
async function execNow(cls,source,inputs,ms){
  if(!H)throw new Error('Judge 가 준비되지 않았습니다.');
  await paint();  // 자바가 메인 스레드를 막으므로 먼저 화면을 그리게 함
  const file='/str/'+cls+'.java',dir='/files/jt/'+cls;
  cheerpOSAddStringFile(file,instrument(source));
  const err=await H.compile(file,dir);
  if(err)return {verdict:'CE',message:err.replace(/\/str\//g,'')};
  const runs=[];
  for(const input of inputs){
    let r;try{r=await H.run(dir,cls,input,ms);}catch(e){r='RE\n\n---\n'+e;}
    const nl=r.indexOf('\n'),kind=r.slice(0,nl),rest=r.slice(nl+1);
    let out=rest,errTxt='';
    if(kind==='RE'){const k=rest.lastIndexOf('\n---\n');if(k>=0){out=rest.slice(0,k);errTxt=rest.slice(k+5);}
      const c=errTxt.indexOf('\n\tat jdk.internal.reflect.');if(c>=0)errTxt=errTxt.slice(0,c);}  // 하네스·리플렉션 프레임은 학생 코드와 무관
    runs.push({kind,out,err:errTxt});
    if(kind!=='OK')break;
  }
  return {verdict:'OK',runs};
}
let queue=Promise.resolve();
function exec(cls,source,inputs,ms){
  const job=queue.then(()=>execNow(cls,source,inputs,ms==null?3000:ms));
  queue=job.catch(()=>{});return job;
}
const norm=s=>String(s).replace(/\r/g,'').split('\n').map(l=>l.trimEnd()).join('\n').trim();
async function judge(cls,source,tests){
  const total=tests.length,r=await exec(cls,source,tests.map(t=>t.in));
  if(r.verdict==='CE')return {verdict:'CE',message:r.message,passed:0,total,cases:[]};
  let passed=0,first=null;
  const cases=tests.map((t,i)=>({input:t.in,expected:t.out,got:r.runs[i]?r.runs[i].out:'',status:'skip'}));
  r.runs.forEach((run,i)=>{
    const ok=run.kind==='OK'&&norm(run.out)===norm(tests[i].out);
    cases[i].status=ok?'ok':run.kind==='OK'?'ng':run.kind;
    if(ok){passed++;return;}
    if(!first)first={verdict:run.kind==='OK'?'WA':run.kind,message:run.err,idx:i,input:tests[i].in,expected:tests[i].out,got:run.out};
  });
  return first?Object.assign(first,{passed,total,cases}):{verdict:'AC',message:'',passed,total,cases};
}

const J={status,instrument,onStatus,warm,ready,exec,judge};
window.Judge=J;
})();
