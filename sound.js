/* Sounds are made in code. Voices come from the device. */
const HV=[['Friendly',1.1,.95],['Calm',.85,.82],['Cheerful',1.4,1.05],['Storyteller',.7,.88],['Robot',.2,.9]],DV=[['Squeaky',2,1.25,1.5],['Silly',1.55,.8,1.1],['Tiny',1.9,1.5,1.9],['Cool',.65,.95,.8],['Sleepy',.9,.65,.7]];
let AC,out,mus,primed=0,acAt=0,fresh1=0,stale=0;
/* iPad only unlocks sound when a finger lifts, so listen for that as well as the press.
   A new Home Screen app can also hand out a sound engine that says it is running but is silent, so a tap replaces it when:
   its clock is not moving, the app was in the background, or it is the first engine of the visit (once). */
/* a brand new engine needs a moment to start, so sounds asked for right then are kept, not dropped */
const live=()=>AC&&(AC.state==='running'||Date.now()-acAt<500);
const newAC=()=>{const old=AC;if(navigator.audioSession)try{navigator.audioSession.type='playback'}catch(x){}
 AC=new(window.AudioContext||window.webkitAudioContext)();const c=AC.createDynamicsCompressor();c.connect(AC.destination);out=AC.createGain();out.connect(c);mus=AC.createGain();mus.gain.value=0;mus.connect(out);mk0='';acAt=Date.now();stale=0;
 const b=AC.createBufferSource();b.buffer=AC.createBuffer(1,1,22050);b.connect(AC.destination);b.start(0);if(old)try{old.close().catch(()=>{})}catch(x){}};
const wake=e=>{const lift=e&&(e.type==='touchend'||e.type==='click'||e.type==='keydown'||e.type==='pointerup'&&e.pointerType==='mouse');try{const age=Date.now()-acAt;
 if(lift){if(!AC)newAC();else if(age>1200&&(stale||!fresh1||AC.state!=='running')){fresh1=1;newAC()}}
 if(AC&&AC.state!=='running')AC.resume().catch(()=>{});}catch(x){}
 if(!primed&&lift&&'speechSynthesis' in window){primed=1;try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}catch(x){}}};
/* watch the engine's clock: if it says running but time stands still, the next tap makes a new one */
let acL=-1;setInterval(()=>{if(!AC||document.hidden)return;if(AC.state==='running'&&AC.currentTime===acL)stale=1;acL=AC.currentTime},700);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stale=1});
for(const k of['pointerdown','pointerup','touchend','click','keydown'])addEventListener(k,wake,true);
const tone=(f,t=0,d=.15,type='sine',v=.2,to,dest=out)=>{if(!S.snd||!live())return;const o=AC.createOscillator(),g=AC.createGain(),s=AC.currentTime+t;o.type=type;o.frequency.setValueAtTime(f,s);if(to)o.frequency.exponentialRampToValueAtTime(to,s+d);g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(v,s+.012);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g).connect(dest);o.start(s);o.stop(s+d+.03)};
const noise=(t,d,fq,v=.2)=>{if(!S.snd||!live())return;const n=AC.sampleRate*d,b=AC.createBuffer(1,n,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=fq;g.gain.value=v;s.connect(f).connect(g).connect(out);s.start(AC.currentTime+t)};
const seq=(a,gap=.1,d=.18,ty='triangle',v=.2)=>a.forEach((f,i)=>tone(f,i*gap,d,ty,v));
const fx={pop(){tone(420,0,.09,'sine',.14,760)},whoosh(){noise(0,.28,700,.16)},step(){noise(0,.04,500,.05)},win(){seq([523,523,523,698,880],.13,.22,'triangle',.2);seq([1047,1175,1319,1397],.09,.3,'sine',.07);tone(698,.65,.7,'triangle',.18)},coin(){tone(988,0,.08,'square',.07);tone(1319,.07,.28,'square',.07)},yes(){seq([523,659,784,1047])},no(){tone(330,0,.16,'sine',.16);tone(277,.15,.22,'sine',.16)},key(){tone(520,0,.05,'triangle',.1)},count(i){tone(392*Math.pow(2,Math.min(i,20)/12),0,.2,'triangle',.24)},
quack(p=DV[S.dv][3]){for(const t of[0,.2]){tone(430*p,t,.15,'sawtooth',.11,250*p);tone(860*p,t,.13,'square',.03,520*p)}},munch(){for(let i=0;i<6;i++)noise(i*.36,.1,900,.5)},splash(){for(let i=0;i<7;i++){noise(i*.35,.3,1500+R(1500),.25);tone(500+R(500),i*.35,.1,'sine',.08,1300)}},spend(){tone(700,0,.08,'triangle',.14);tone(480,.08,.14,'triangle',.14)},toy(){seq([392,523,392,659,523,784],.2,.16,'square',.06)},nap(){seq([523,440,392,440,392,330,294,262],.32,.5,'sine',.14)},big(){seq([392,523,659,784,1047,1319],.11,.35,'triangle',.22)},sad(){tone(392,0,.3,'triangle',.13,300);tone(294,.3,.45,'triangle',.13,210)},crack(){for(let i=0;i<4;i++)noise(i*.3,.08,2500,.7)},leaf(){noise(0,.25,3000,.3)},plop(){tone(900,0,.12,'sine',.2,200);noise(.05,.2,1200,.2)},ring(){for(const t of[0,.6])for(let i=0;i<6;i++)tone(i%2?880:1100,t+i*.06,.06,'square',.05)},drum(){for(let i=0;i<8;i++)tone(150-(i%2)*30,i*.2,.14,'triangle',.35,60)},disco(){seq([262,330,392,523,392,330,294,370,440,587,440,370],.18,.17,'square',.06)},secret(){seq([659,784,988,1319,1175,1568],.12,.3,'triangle',.2)}};
let VX=[];const loadV=()=>{try{VX=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang))}catch(e){}};if('speechSynthesis' in window){loadV();try{speechSynthesis.addEventListener('voiceschanged',loadV)}catch(e){}}
let talkT=0,talkN;const hush=()=>{clearTimeout(talkN);talkT=0;try{speechSynthesis.cancel()}catch(e){}};
/* joke voices on Apple devices are hard to understand, so they are only used if a grown-up picks one */
const JOKE=/^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Hysterical|Deranged|Pipe Organ)/i,okV=()=>{const a=VX.filter(v=>!JOKE.test(v.name));return a.length?a:VX};
const helperV=()=>VX.find(v=>v.name===S.hvn)||okV().find(v=>v.default&&/US/.test(v.lang))||okV().find(v=>/US/.test(v.lang))||okV()[0];
const speak=(t,voice,p,r,cut)=>{if(!S.snd||!S.voice||!('speechSynthesis' in window))return;try{const u=window.lastSaid=new SpeechSynthesisUtterance(t);u.lang='en-US';if(voice)u.voice=voice;u.pitch=p;u.rate=r;u.onend=u.onerror=()=>{if(window.lastSaid===u)talkT=0};talkT=Date.now()+900+t.length*90/r;/* a short gap, because iPads can drop speech that starts right after a cancel */if(cut){hush();talkT=Date.now()+900+t.length*90/r;talkN=setTimeout(()=>speechSynthesis.speak(u),50)}else speechSynthesis.speak(u)}catch(e){}};
const say=(t,cut=1)=>speak(t,helperV(),HV[S.hv][1],HV[S.hv][2],cut);
/* the duck always uses a different device voice than the helper when there is one */
const duckV=()=>{const h=helperV(),a=okV().filter(v=>v!==h),o=a.filter(v=>/^en[-_](US|GB|AU|IE|ZA)/i.test(v.lang)),l=o.length?o:a;return l.length?l[S.dv%l.length]:h};
const duckVoice=t=>{fx.quack();after(420,()=>speak(t,duckV(),DV[S.dv][1],DV[S.dv][2],1))};

/* ---------- music: soft tunes made in code. Off during math so it does not pull attention away. ---------- */
const CH=[[48,64,67],[45,60,64],[41,60,65],[43,59,62]],TA=[76,0,79,0,76,0,72,0,69,0,72,0,76,0,0,0,77,0,76,0,72,0,69,0,74,0,71,0,67,0,0,0],TB=[79,0,76,79,84,0,79,0,76,0,72,76,81,0,76,0,77,0,81,0,79,77,76,0,74,0,76,0,74,0,0,0],FORM=[TA,TA,TB,TA,null];
const TUNE={hall:[.3,3,'sine',.9],yard:[.21,0,'triangle',.3],room:[.27,-3,'sine',.4],night:[.33,-5,'sine',.7],pond:[.23,2,'sine',.4],shell:[.19,5,'triangle',.25],snow:[.25,7,'sine',.6],moon:[.36,-2,'sine',1]};
let mt=0,ms0=0,mk0='';const hz=m=>440*Math.pow(2,(m-69)/12);
const music=k=>{if(!AC||AC.state!=='running')return;const T0=TUNE[k],on=T0&&S.snd&&S.mus,n=AC.currentTime;mus.gain.setTargetAtTime(on?(Date.now()<talkT?.22:.6):0,n,.25);if(!on){mk0='';return}if(k!==mk0){mk0=k;ms0=0;mt=n+.35}if(mt<n)mt=n+.05;
 while(mt<n+.35){const d=mt-n,i=ms0%32,f=FORM[Math.floor(ms0/32)%5],c=CH[i>>3],[b,tr,ty,len]=T0,b8=i%8;if(b8===0||b8===4)tone(hz(c[0]+tr+(b8?7:0)),d,b*3,'sine',.17,0,mus);if(b8===2||b8===6)for(const x of[c[1],c[2]])tone(hz(x+tr),d,b*1.6,'sine',.05,0,mus);if(f&&f[i])tone(hz(f[i]+tr),d,b+len,ty,.11,0,mus);ms0++;mt+=b}};
