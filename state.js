const VERSION='Beta 8';
/* Saved data, shop lists, growth, and the math ladder.
   RULE: never rename KEY, item ids, or saved fields. Add new ones with a default in fresh(). Old saves must keep loading. */
const KEY='duckpal1',$=i=>document.getElementById(i),R=n=>Math.floor(Math.random()*n),pick=a=>a[R(a.length)],clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
/* u says what opens an item: {l:duck level} or {t:trip id}. No u means it is open from the start. */
const it=(id,n,c,need,v,t,u)=>({id,n,c,need,v,t,u}),L_=l=>({l}),T_=t=>({t});
const SHOP={
Food:[it('bread','Bread',3,'food',22,'eat'),it('peas','Peas',4,'food',30,'eat'),it('corn','Corn',5,'food',38,'eat'),it('melon','Melon',7,'food',55,'eat'),it('cake','Cake',12,'food',100,'eat'),it('apple','Apple',4,'food',32,'eat',L_(2)),it('pizza','Pizza',8,'food',64,'eat',L_(4)),it('icecone','Ice cream',6,'food',46,'eat',L_(7)),it('sushi','Sushi',9,'food',74,'eat',L_(11)),it('berries','Berries',5,'food',42,'eat',T_('forest')),it('coconut','Coconut',6,'food',50,'eat',T_('shell')),it('cocoa','Hot cocoa',6,'food',48,'eat',T_('snow')),it('pumpkin','Pumpkin',7,'food',58,'eat',T_('farm')),it('hotwing','Lava pepper',8,'food',66,'eat',T_('volcano')),it('lolly','Lollipop',7,'food',55,'eat',T_('candy')),it('moonpie','Moon pie',10,'food',90,'eat',T_('moon'))],
Bath:[it('towel','Towel rub',3,'clean',22,'dry'),it('soap','Soap',4,'clean',35,'bath'),it('brush','Scrub',6,'clean',50,'bath'),it('bubbles','Bubble bath',10,'clean',100,'bath'),it('toyduck','Duck bath',7,'clean',62,'bath',L_(3)),it('lilybath','Flower bath',8,'clean',76,'bath',T_('pond')),it('rainbath','Rainbow bath',9,'clean',90,'bath',L_(10))],
Toys:[it('ball','Ball',10,'fun',40,'toy'),it('boat','Boat',14,'fun',50,'toy'),it('drum','Drum',18,'fun',60,'toy'),it('board','Skateboard',25,'fun',75,'toy'),it('tramp','Trampoline',35,'fun',90,'toy'),it('hoop','Hoop',28,'fun',75,'toy',L_(6)),it('slide','Slide',40,'fun',90,'toy',L_(8)),it('piano','Piano',50,'fun',90,'toy',L_(12)),it('kite','Kite',24,'fun',70,'toy',T_('shell')),it('robot','Robot',60,'fun',100,'toy',T_('moon'))],
Care:[it('blanket','Nap',3,'rest',40,'nap'),it('book','Story',5,'rest',60,'nap'),it('song','Lullaby',8,'rest',100,'nap'),it('med','Medicine',8,'',0,'med'),it('teddy','Teddy nap',6,'rest',72,'nap',L_(5)),it('campnap','Camp nap',7,'rest',86,'nap',T_('forest'))],
Houses:[it('hut','Hut',0,'',0,'house'),it('house','Cottage',60,'',0,'house'),it('shroom','Mushroom',90,'',0,'house'),it('castle','Castle',200,'',0,'house'),it('rocket','Rocket',300,'',0,'house'),it('igloo','Igloo',120,'',0,'house',T_('snow')),it('treeh','Tree house',150,'',0,'house',L_(9)),it('pump','Pumpkin house',170,'',0,'house',T_('farm')),it('crystal','Crystal house',350,'',0,'house',T_('cave'))],
Room:[it('plant','Plant',12,'fun',10,'room'),it('poster','Poster',14,'fun',10,'room'),it('rug','Rug',15,'fun',10,'room'),it('lamp','Lamp',18,'fun',10,'room'),it('tank','Fish tank',30,'fun',20,'room'),it('pink','Pink walls',10,'fun',10,'wall'),it('green','Green walls',10,'fun',10,'wall'),it('space','Space walls',20,'fun',20,'wall'),it('beanbag','Beanbag',16,'fun',10,'room',L_(4)),it('strings','Party lights',20,'fun',10,'room',L_(6)),it('books','Bookshelf',24,'fun',10,'room',L_(8)),it('arcade','Arcade game',45,'fun',20,'room',L_(13)),it('globe','Globe',26,'fun',10,'room',T_('shell')),it('lavalamp','Lava lamp',28,'fun',10,'room',T_('volcano')),it('ocean','Ocean walls',16,'fun',10,'wall',T_('shell')),it('candyw','Candy walls',20,'fun',20,'wall',T_('candy'))],
Wear:[it('bow','Bow',10,'fun',10,'wear'),it('shades','Shades',15,'fun',10,'wear'),it('party','Party hat',18,'fun',10,'wear'),it('crown','Crown',40,'fun',20,'wear'),it('phones','Headphones',22,'fun',10,'wear',L_(5)),it('pirate','Pirate hat',26,'fun',10,'wear',L_(7)),it('wizard','Wizard hat',32,'fun',20,'wear',L_(11)),it('halo','Halo',60,'fun',20,'wear',L_(16)),it('flower','Flower crown',12,'fun',10,'wear',T_('pond')),it('straw','Straw hat',18,'fun',10,'wear',T_('farm')),it('beanie','Beanie',18,'fun',10,'wear',T_('snow')),it('helmet','Space helmet',36,'fun',20,'wear',T_('moon')),it('horns','Dino horns',34,'fun',20,'wear',T_('volcano'))],
Trips:[it('pond','Pond',20,'fun',100,'trip'),it('shell','Beach',35,'fun',100,'trip'),it('snow','Snow hill',45,'fun',100,'trip'),it('moon','Moon',70,'fun',100,'trip'),it('forest','Forest',25,'fun',100,'trip',T_('pond')),it('farm','Farm',30,'fun',100,'trip',T_('forest')),it('springs','Magic ponds',40,'fun',100,'trip',L_(5)),it('cave','Crystal cave',55,'fun',100,'trip',L_(8)),it('volcano','Volcano',65,'fun',100,'trip',T_('cave')),it('candy','Candy land',80,'fun',100,'trip',T_('moon'))],
Magic:[['stripe',40,5],['spot',40,5],['starry',40,5],['fire',80,9],['water',80,9],['leaf',80,9],['bolt',80,9]].map(([o,c,l])=>({...it('e_'+o,'',c,'',0,'evo',L_(l)),opt:o,set:l===5?'mark':'stone'})),
College:[it('college','College',100,'',0,'college')]};
/* One-time choices. A duck can pick one from each set, then the others close. A new egg can choose again. */
const EVO={feet:{n:'Magic pond',part:'feet',o:{lava:['Lava','#ff4a26'],ocean:['Ocean','#2f7bff'],slime:['Slime','#3fbf2c'],grape:['Grape','#9b4dff']}},hair:{n:'Crystal',part:'hair',o:{ruby:['Ruby','#e8174f'],emerald:['Emerald','#10a558'],sapphire:['Sapphire','#2a5fe8'],amber:['Amber','#ff9d14']}},mark:{n:'Feather paint',part:'feathers',o:{stripe:['Stripes','#40304a'],spot:['Spots','#40304a'],starry:['Stars','#ffd23f']}},stone:{n:'Evolution stone',part:'tail and trail',o:{fire:['Fire stone','#ff5a1f'],water:['Water stone','#1f9bff'],leaf:['Leaf stone','#3cb43c'],bolt:['Thunder stone','#ffc400']}}};
for(const i of SHOP.Magic)i.n=EVO[i.set].o[i.opt][0];
/* Duck levels. Levels 3, 6, 9, 12 and 15 match the growth stages below. */
const LVX=[0,5,15,35,55,80,120,165,220,290,365,450,550,670,800,950,1120,1300,1500,1720,1960,2220,2500,2800,3120],lvOf=x=>{let l=1;while(l<LVX.length&&x>=LVX[l])l++;return l};
const EGG=[it('towel','Wipe egg',2,'clean',30,'egg'),it('heat','Warm egg',3,'rest',35,'egg'),it('song','Sing to egg',3,'fun',35,'egg')];
const STAGES=[{n:'mystery egg',x:0},{n:'hatchling',x:15,c:'#ffdf4d',size:.66,neck:0},{n:'sky duckling',x:80,c:'#5cc8f7',size:.8,neck:.15},{n:'mint duck',x:220,c:'#58d6a0',size:.92,neck:.35},{n:'berry duck',x:450,c:'#ff7eb8',size:1,neck:.45},{n:'rainbow duck',x:800,c:'#ffd23f',size:1.08,neck:.55}];
const NEEDS=[['food','Food','bread','#ff9d4d'],['clean','Clean','soap','#33b5e8'],['fun','Fun','ball','#ff5a9c'],['rest','Rest','blanket','#7d8cf5']];
const SECRETS=[['coin','Money tree','Shake the trees.'],['nest','Bird house','One tree is a home. Shake it 3 times.'],['fish','Jumping fish','Tap the pond 5 times.'],['gnome','Garden gnome','Turn the view. Look behind the house.'],['dig','Buried treasure','One grass tile looks odd. Tap it 3 times.'],['dance','Backflip','Tickle your duck 10 times.'],['dial10','Ice cream truck','On the phone, dial 2 groups of 5.'],['dial12','Flower rain','On the phone, dial 3 groups of 4.'],['dial25','Disco','On the phone, dial 5 groups of 5.'],['star','Shooting star','Get 5 right in one Count it round with no help.'],['alien','Moon friend','Someone hides on the moon.'],['gold','Golden duck','Give all four kinds of care evenly, all the way to stage 4.']];
const SCHOOL={food:'chef school',clean:'science college',fun:'sports college',rest:'art school',all:'doctor school'};

const fresh=()=>({v:2,coins:6,xp:0,st:0,name:'',food:70,clean:70,fun:70,rest:70,sick:0,own:{},wall:'',wear:'',trips:{},snd:1,voice:1,lv:0,place:1,h:[],f:{},q:[],asked:0,right:0,tot:0,best:0,rounds:0,
 care:{food:0,clean:0,fun:0,rest:0},house:'hut',alumni:[],sec:{},hv:0,dv:0,hvn:'',wish:1,ease:0,calm:0,backup:0,gen:1,mus:1,top:0,seen:0,nw:{},evo:{},days:{},md:{},lvd:{},goal:10,adv:{},pet:-1,gran:0,fruit:{},bloom:0,gm:{},mt:{},tb:{d:'',n:0}});
let S=fresh();
const num=(v,a,b,d)=>typeof v==='number'&&isFinite(v)?clamp(v,a,b):d,HEX=/^#[0-9a-f]{6}$/i;
const evoOK=o=>{const r={};for(const k in EVO)if(o&&EVO[k].o[o[k]])r[k]=o[k];return r};
/* Reads any save, old or new. Throws if it is not a Duck Pal save. */
function clean(o){const f=fresh();if(!o||typeof o!=='object'||typeof o.coins!=='number')throw Error('not a save');
 for(const k in f)if(k!=='v'&&typeof o[k]===typeof f[k]&&(typeof f[k]!=='number'||isFinite(o[k]))&&(typeof f[k]!=='object'||(o[k]&&Array.isArray(o[k])===Array.isArray(f[k]))))f[k]=o[k];
 f.coins=num(f.coins,0,1e7,0)|0;f.xp=num(f.xp,0,1e7,0);f.st=clamp(f.st|0,0,5);f.lv=clamp(f.lv|0,0,LV.length-1);for(const [k] of NEEDS)f[k]=clamp(f[k],0,100);f.name=f.name.slice(0,14);f.hvn=f.hvn.slice(0,80);
 if(f.wall&&!SHOP.Room.some(i=>i.t==='wall'&&i.id===f.wall))f.wall='';const wearOK=w=>SHOP.Wear.some(i=>i.id===w)?w:'';f.wear=wearOK(f.wear);
 f.evo=evoOK(f.evo);const L=lvOf(f.xp);f.seen=f.seen?clamp(f.seen|0,1,LVX.length):L;f.top=Math.max(clamp(f.top|0,0,LVX.length),L,f.alumni.length?15:0);f.goal=num(f.goal,1,120,10);
 const DT=x=>/^\d{4}-\d\d-\d\d$/.test(x),AV={};for(let i=0;i<ADV.length;i++){const a=f.adv[i];if(a&&typeof a==='object'){const w=(Array.isArray(a.w)?a.w:[]).filter(DT).slice(0,3);AV[i]={w,c:clamp(a.c|0,0,TC.length-1),n:num(a.n,0,1e6,0),r:num(a.r,0,7,0),x:a.x?1:0,d:DT(a.d)?a.d:''}}}f.adv=AV;f.gran=num(f.gran,0,1e14,0);f.bloom=clamp(f.bloom|0,0,FLOWER.length-1);const FT={};for(const k of Object.keys(f.fruit).filter(DT).sort().slice(-14))FT[k]=(Array.isArray(f.fruit[k])?f.fruit[k]:[]).filter(t=>FRUIT[t]);f.fruit=FT;const GM={},MT={};for(const m in MODE){const x=f.gm[m];if(x&&typeof x==='object')GM[m]={n:num(x.n,0,1e6,0),r:num(x.r,0,1e6,0)};if(DT(f.mt[m]))MT[m]=f.mt[m]}f.gm=GM;f.mt=MT;f.tb={d:DT(f.tb.d)?f.tb.d:'',n:num(f.tb.n,0,99,0)};if(!(AV[f.pet]&&AV[f.pet].w.length))f.pet=-1;
 const D={};for(const k of Object.keys(f.days).filter(k=>/^\d{4}-\d\d-\d\d$/.test(k)).sort().slice(-120)){const d=f.days[k]||{};D[k]={};for(const x of['s','p','n','r','t','h','g','gr'])if(num(d[x],0,1e9,0))D[k][x]=d[x]}f.days=D;for(const k of['nw','md','lvd'])for(const x in f[k])if(k==='lvd'?!/^\d{4}-\d\d-\d\d$/.test(f[k][x]):typeof f[k][x]!=='number')delete f[k][x];if(!SHOP.Houses.some(h=>h.id===f.house))f.house='hut';
 f.hv=clamp(f.hv|0,0,HV.length-1);f.dv=clamp(f.dv|0,0,DV.length-1);
 f.care={food:num(f.care.food,0,1e6,0),clean:num(f.care.clean,0,1e6,0),fun:num(f.care.fun,0,1e6,0),rest:num(f.care.rest,0,1e6,0)};
 for(const k in f.trips)if(!SHOP.Trips.some(t=>t.id===k))delete f.trips[k];
 const g={};for(const k in f.f){const x=f.f[k];if(x&&typeof x.s==='number'&&parse(k))g[k]={s:num(x.s,0,1e6,0),n:num(x.n,0,1e6,0),m:num(x.m,0,1e6,0),t:num(x.t,0,1e7,0)}}f.f=g;
 f.q=f.q.filter(x=>x&&typeof x.k==='string'&&typeof x.d==='number'&&parse(x.k)).slice(0,60);f.h=f.h.filter(x=>Array.isArray(x)&&typeof x[1]==='number').slice(-12);
 f.alumni=f.alumni.filter(a=>a&&typeof a.name==='string'&&a.look&&HEX.test(a.look.c)).slice(-20).map(a=>{const l=a.look;return{name:a.name.slice(0,14),school:SCHOOL[a.school]?a.school:'all',look:{c:l.c,food:num(l.food,0,1.3,.4),play:num(l.play,0,1.5,.4),rest:num(l.rest,0,1.3,.4),neck:num(l.neck,0,1,.5),size:num(l.size,.5,1.3,1.08),rainbow:!!l.rainbow,gold:!!l.gold,wear:wearOK(l.wear),...evoOK(l)}}});
 return f}
/* what is open in the shop */
const owned=i=>S.own[i.t==='house'?'h_'+i.id:i.id],open_=i=>!i.u||!!owned(i)||(i.u.l?S.top>=i.u.l:!!S.trips[i.u.t]);
const ALL=()=>Object.values(SHOP).flat();
/* the practice log: one line per calendar day on this device. s = seconds of math, p = seconds of play, n = questions, r = right, t = ms for right answers, h = times help was used, g and gr = guided questions and how many were right */
const dkey=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const log=(k,v=1)=>{const t=dkey();if(!S.days[t]){S.days[t]={};const a=Object.keys(S.days).sort();while(a.length>120)delete S.days[a.shift()]}const d=S.days[t];d[k]=(d[k]||0)+v};
/* ---------- the math garden: a new flower for every 3 minutes of math in a day ---------- */
const FLOWER=['Sprout','Daisy','Tulip','Sunflower','Bluebell','Red rose','Fire lily','Star flower','Butterfly orchid','Moon flower','Rainbow dahlia','Cherry tree','Peacock bloom','Golden lotus','Crystal bloom','Galaxy bloom'];
/* flowers that drop a fruit: name, what it fills, how much */
const FRUIT={3:['Sun berry',{food:20}],5:['Bubble plum',{clean:25}],7:['Star melon',{fun:25}],9:['Moon pear',{rest:25}],11:['Rainbow cherry',{food:20,clean:20,fun:20,rest:20}],13:['Gold apple',{},15],15:['Cosmic peach',{food:40,clean:40,fun:40,rest:40},10]};
const tierOf=m=>clamp(Math.floor(m/3),0,FLOWER.length-1);
/* the last 7 days, today last: k date key, m minutes, t flower number */
const gdays=()=>Array.from({length:7},(_,i)=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-6+i);const k=dkey(d),m=mins((S.days[k]||{}).s||0);return{k,d,m,t:tierOf(m)}});
const fruitsLeft=d=>Object.keys(FRUIT).map(Number).filter(t=>t<=d.t&&!(S.fruit[d.k]||[]).includes(t)).reverse();
let saveOK=true;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));saveOK=true}catch(e){saveOK=false}};
const dn=()=>S.name||'Ducky';
const encode=()=>btoa(encodeURIComponent(JSON.stringify(S)));
/* accepts a save code or the text of a save file */
const decode=t=>{t=t.trim();return clean(JSON.parse(t[0]==='{'?t:decodeURIComponent(atob(t.replace(/\s/g,'')))))};

/* ---------- how care shapes the duck ---------- */
const mixC=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*clamp(t,0,1)).toString(16).padStart(2,'0')).join('')};
const shares=()=>{const c=S.care,t=c.food+c.clean+c.fun+c.rest;return{t,food:t?c.food/t:.25,clean:t?c.clean/t:.25,fun:t?c.fun/t:.25,rest:t?c.rest/t:.25}};
function look(){const s=shares(),k=Math.min(1,s.t/80),tr=n=>clamp(.4+(s[n]-.25)*2.6*k,.05,1.15),g=STAGES[S.st];if(!S.st)return{egg:1,size:.85,crack:S.xp/15};
 const gold=S.st>=4&&s.t>=200&&['food','clean','fun','rest'].every(n=>s[n]>=.15&&s[n]<=.35),top=['food','clean','fun','rest'].sort((a,b)=>s[b]-s[a])[0];
 let c=mixC('#a8a184',g.c,.5+tr('clean')*1.3);if(s[top]>.34)c=mixC(c,{food:'#ff6fae',clean:'#12c4ff',fun:'#ff7a2a',rest:'#8a6bf2'}[top],(s[top]-.34)*1.6*k);if(gold)c='#ffc71f';
 return{c,food:tr('food'),play:tr('fun')*1.15,rest:tr('rest'),neck:g.neck,size:g.size,wear:S.wear,...S.evo,rainbow:S.st===5&&!gold,gold,top:gold||s[top]<.32?'all':top}}

/* ---------- math ladder ---------- */
const rng=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i),PP=(k,A,B,ok=()=>1)=>A.flatMap(a=>(typeof B==='function'?B(a):B).filter(b=>ok(a,b)).map(b=>({k,a,b})));
const LV=[
['Add to 5',PP('add',rng(1,4),rng(1,2),(a,b)=>a>=b&&a+b<=5)],
['Count on 1, 2 or 3',PP('add',rng(3,9),rng(1,3),(a,b)=>a+b<=10)],
['Doubles to 10',PP('add',rng(1,5),a=>[a])],
['2 groups, up to 5 in each',PP('grp',[2],rng(1,5))],
['Take away 1, 2 or 3',PP('sub',rng(3,10),rng(1,3),(a,b)=>a>b)],
['Add to 10',PP('add',rng(1,9),rng(1,9),(a,b)=>a+b<=10)],
['Make 10',PP('miss',rng(3,9),[10])],
['Count by 2s, 5s and 10s',PP('skip',rng(3,6),[2,5,10])],
['Groups of 2, 5 and 10',PP('grp',rng(2,5),[2,5,10])],
['Subtract within 10',PP('sub',rng(4,10),rng(2,9),(a,b)=>a>b)],
['Add to 20',PP('add',rng(4,10),rng(4,10),(a,b)=>a+b>10)],
['Times 2, 5 and 10',PP('mul',rng(2,6),[2,5,10])],
['Subtract within 20',PP('sub',rng(11,20),rng(2,9),(a,b)=>a-b<=10)],
['Groups of 3 and 4',PP('grp',rng(2,5),[3,4])],
['Times 2, 3, 4, 5 and 10',PP('mul',rng(2,8),[2,3,4,5,10])],
/* add new steps only at the end, because saves keep the step number */
['Times 6',PP('mul',rng(2,10),[6])],
['Times 9',PP('mul',rng(2,10),[9])],
['Times 7 and 8',PP('mul',rng(2,10),[7,8])],
['All times tables to 10',PP('mul',rng(2,10),rng(2,10))]];
/* every math game: name, icon, color, what you do */
const MODE={count:['Count it','dots','#0f7f8c','Tap the blocks and count up'],line:['Number line','nline','#1d6fc4','Hop your duck along the numbers'],touch:['Touch dots','touch','#b3261e','Touch each dot and count'],dice:['Dice','dice','#7a3cc4','Throw two dice and add them'],build:['Build it','build','#2c7a35','Write the number sentence for a picture'],story:['Stories','story','#a14a00','Read a story and solve it'],memory:['Memory','cards','#5a4bb8','Look, hide, remember'],speed:['Speed','bolt','#b93c0a','Facts you know, in 1 minute']};
const key=q=>q.k+q.a+'_'+q.b,THING={block:'blocks',apple:'apples',fish:'fish',person:'people',duckie:'ducks'};
const ans=q=>q.k==='add'?q.a+q.b:q.k==='sub'?q.a-q.b:q.k==='miss'?q.b-q.a:q.a*q.b;
const mk=(q,lv)=>({k:q.k,a:q.a,b:q.b,lv,ans:ans(q),th:pick(ans(q)>40?['block']:ans(q)>30?['block','apple']:Object.keys(THING))});
const parse=k=>{const m=/^([a-z]+)(\d+)_(\d+)$/.exec(k);if(!m)return null;const lv=LV.findIndex(l=>l[1].some(x=>key(x)===k));return lv<0?null:mk({k:m[1],a:+m[2],b:+m[3]},lv)};
const text=q=>({add:`${q.a} + ${q.b}`,sub:`${q.a} − ${q.b}`,miss:`${q.a} + ? = ${q.b}`,grp:`${q.a} groups of ${q.b}`,mul:`${q.a} × ${q.b}`,skip:rng(1,q.a-1).map(i=>i*q.b).join(', ')+', ?'})[q.k];
const spoken=q=>({add:`${q.a} plus ${q.b}`,sub:`${q.a} take away ${q.b}`,miss:`${q.a} plus what makes ${q.b}`,grp:`${q.a} groups of ${q.b}. How many in all?`,mul:`${q.a} times ${q.b}. That is ${q.a} groups of ${q.b}`,skip:`Count by ${q.b}s. What comes next?`})[q.k];
/* ---------- adventures: one skill check for each math step ----------
   7 right with no more than 1 miss, no help. S.adv[i] = {w: dates it was passed (up to 3), c: color, n: tries, r: best score, x: 1 after a failed try, d: last try} */
const TC=[['Rose','#ff4f8b'],['Sky','#38a8ff'],['Mint','#25cf92'],['Sun','#ffab1f'],['Violet','#9a5cff'],['Ruby','#ff3535']],TIER=['','Sparkle glass','Gold','Cosmic'],
ADV=[['Crystal Palace','Sparkle rose'],['Lantern Bridge','Magic lantern'],['Mirror Castle','Mirror butterfly'],['Twin Moon Bay','Moon shell'],['Dragon Cave','Dragon egg'],['Giant Tree','Shining tree'],['Bridge of Ten','Magic key'],['Hopping Falls','Crystal frog'],["Queen's Garden",'Royal crown'],['Ice Temple','Snow star'],['Sky Castle','Sky ship'],['Clock Tower','Magic clock'],['Deep Sea Ruins','Sea trident'],['Phoenix Nest','Phoenix'],['Star Fortress','Tiny planet'],['Rainbow Falls','Rainbow feather'],['Thunder Peak','Storm bolt'],['Robot City','Robot heart'],['Champion Tower','Winged trophy']];
const pool=i=>LV[i][1].filter(x=>x.k!=='grp'||x.b>1),won=i=>S.adv[i]?S.adv[i].w.length:0,dayGap=a=>Math.round((new Date(dkey()+'T12:00')-new Date(a+'T12:00'))/864e5);
/* how close the skill is: facts he got right the last time they came up */
const near=i=>{const p=pool(i),need=Math.min(8,Math.ceil(p.length*.7));/* after a failed try, every missed fact has to be right again first */const miss=S.adv[i]&&S.adv[i].x?p.filter(x=>S.f[key(x)]&&!S.f[key(x)].s).length:0;return{need,have:Math.max(0,Math.min(need,p.filter(x=>S.f[key(x)]&&S.f[key(x)].s>0).length)-miss)}};
const ready=i=>{const n=near(i),a=S.adv[i];return i<=S.lv&&(n.have>=n.need||S.lv>i&&!(a&&a.x))};
/* a treasure can shine brighter on a later day, then again a week after that */
const due=i=>{const w=won(i);if(!w||w>2||S.adv[i].x&&S.adv[i].d===dkey())return false;return dayGap(S.adv[i].w[w-1])>=(w===1?1:7)},dueIn=i=>Math.max(1,(won(i)===1?1:7)-dayGap(S.adv[i].w[won(i)-1]));
const nextAdv=()=>ADV.findIndex((a,i)=>!won(i));
const skillQ=(i,last)=>{const p=shuffle(pool(i)).filter(x=>key(x)!==last).sort((a,b)=>{const g=x=>{const f=S.f[key(x)];return !f?1:f.s?2+Math.min(f.s,3):0};return g(a)-g(b)});return mk(pick(p.slice(0,3)),i)};
let lastQ=[];
function nextQ(){let q=null;S.asked++;const due=S.q.findIndex(x=>x.d<=S.asked),top=S.ease>0?Math.max(0,S.lv-2):S.lv;
 if(S.ease>0)S.ease--;else if(due>=0)q=parse(S.q.splice(due,1)[0].k);
 if(!q){const lv=top&&!S.place&&Math.random()<.22?R(top):top,ok=x=>x.k!=='grp'||x.b>1,p=LV[lv][1].filter(x=>ok(x)&&!lastQ.includes(key(x)));q=mk(pick(p.length?p:LV[lv][1].filter(ok)),lv)}
 lastQ.push(key(q));if(lastQ.length>3)lastQ.shift();return q}
const later1=(q,d)=>{const k=key(q);if(!S.q.some(x=>x.k===k))S.q.push({k,d:S.asked+d})};
/* returns the name of the new level when it goes up */
function record(q,ok,ms){const k=key(q),f=S.f[k]=S.f[k]||{s:0,n:0,m:0,t:0};f.n++;f.t=Math.round(ms);S.tot++;log('n');if(ok){log('r');log('t',Math.round(Math.min(ms,60000)))}
 if(ok){f.s++;S.right++;S.xp++}else{f.s=0;f.m++;later1(q,3)}
 if(q.lv!==S.lv){if(!ok)S.place=0;save();return ''}
 S.h.push([ok?1:0,ms]);S.h=S.h.slice(-12);const c=a=>a.reduce((t,x)=>t+x[0],0),l8=S.h.slice(-8),l5=S.h.slice(-5);let up=false;
 if(S.place){if(!ok)S.place=0;else if(S.h.length>=3&&S.h.slice(-3).every(x=>x[1]<8000))up=true}
 if(!up&&!S.place){const med=l8.map(x=>x[1]).sort((a,b)=>a-b)[4];up=l8.length===8&&c(l8)>=7&&med<15000||S.h.length===12&&c(S.h)>=11;if(!up&&l5.length===5&&c(l5)<=1&&S.lv>0){S.lv--;S.h=[]}}
 if(up){S.h=[];if(S.lv<LV.length-1){S.lv++;if(!S.lvd[S.lv])S.lvd[S.lv]=dkey();save();return LV[S.lv][0]}}
 save();return ''}
const known=()=>Object.keys(S.f).filter(k=>S.f[k].s>0&&!k.startsWith('skip'));
/* counting steps: the number said after i taps, how many taps, and the spot on the number line */
const val=(q,i)=>q.k==='add'?Math.max(q.a,q.b)+i:q.k==='sub'?q.a-i:q.k==='miss'?i:i*q.b,steps=q=>q.k==='add'?Math.min(q.a,q.b):q.k==='sub'?q.b:q.k==='miss'?q.b-q.a:q.a,spot=(q,i)=>q.k==='miss'?q.a+i:val(q,i);
