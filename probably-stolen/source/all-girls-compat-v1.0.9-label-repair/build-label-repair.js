// Exact v1.0.8 DLL baseline 137836d58c35134d2a0ef50741e94747279416f8
const groups = [
  [
    "conditionOpenBox",
    "open_box factory_sealed"
  ],
  [
    "conditionRusted",
    "hidden rusted"
  ],
  [
    "conditionDented",
    "dented hidden"
  ],
  [
    "conditionExpired",
    "expired non_expired"
  ],
  [
    "conditionIngotPurity",
    "perfect_purity very_high_purity high_purity fair_purity low_purity very_low_purity"
  ],
  [
    "conditionWaterPurity",
    "pure_water high_quality_water basewater ghostwater rustwater gutterflow"
  ],
  [
    "conditionFoodFreshness",
    "very_fresh fresh stale spoiled"
  ],
  [
    "conditionGenuineCigarette",
    "counterfeit genuine"
  ],
  [
    "conditionGenuineStamp",
    "counterfeit genuine"
  ],
  [
    "conditionGenuineInjector",
    "counterfeit expired unusable genuine"
  ],
  [
    "conditionModuleStuck",
    "normal stuck"
  ],
  [
    "conditionFree",
    "free normal"
  ],
  [
    "conditionEquipmentCondition",
    "equip_new equip_excellent equip_good equip_fair equip_poor"
  ],
  [
    "conditionReplica",
    "replica functional"
  ],
  [
    "conditionChemicalPurity",
    "lab_pure pharma_grade near_pharma street_standard cut_product junk_grade starch_grade"
  ],
  [
    "conditionWineQuality",
    "wine_master_vintage wine_reserve wine_production wine_homebrew wine_bucket_brew wine_undrinkable"
  ]
];
function build(input,groups){
const A="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function decode(s){let a=[],v=0,n=0;for(const c of s){let k=A.indexOf(c);if(k<0)continue;v=v<<6|k;n+=6;if(n>=8){n-=8;a.push(v>>n&255)}}return a}
function encode(a){let s=[];for(let i=0;i<a.length;i+=3){let v=a[i]<<16|(a[i+1]||0)<<8|(a[i+2]||0);s.push(A[(v>>>18)&63]+A[(v>>>12)&63]+(i+1<a.length?A[(v>>>6)&63]:"=")+(i+2<a.length?A[v&63]:"="))}return s.join("")}
function ok(x,m){if(!x)throw Error(m)}
let b=decode(input),d=new DataView(Uint8Array.from(b).buffer),u8=p=>d.getUint8(p),u16=p=>d.getUint16(p,true),u32=p=>d.getUint32(p,true),str=p=>{let s="";while(u8(p))s+=String.fromCharCode(u8(p++));return s},pe=u32(60),opt=pe+24,sec=opt+u16(pe+20),ns=u16(pe+6),dirs=opt+96,align=(n,a)=>(n+a-1)&~(a-1),le=(v,n=4)=>Array.from({length:n},(_,i)=>(v>>>(8*i))&255),set=(a,p,v,n=4)=>{for(let i=0;i<n;i++)a[p+i]=(v>>>(8*i))&255};
function rva(x){for(let i=0;i<ns;i++){let p=sec+i*40,va=u32(p+12);if(x>=va&&x<va+Math.max(u32(p+8),u32(p+16)))return u32(p+20)+x-va}throw Error("rva")}
ok(u32(pe)===0x4550&&u16(opt)===0x10b&&ns===3,"PE layout");
let cli=rva(u32(dirs+112)),md=rva(u32(cli+8)),p=md+16+align(u32(md+12),4),cnt=u16(p+2);p+=4;let rh=b.slice(md,p),ss={};for(let i=0;i<cnt;i++){let n=str(p+8);ss[n]={p:md+u32(p),size:u32(p+4)};p+=8+align(n.length+1,4)}
let t=ss["#~"].p,valid=BigInt(u32(t+8))|(BigInt(u32(t+12))<<32n),rows=Array(64).fill(0);p=t+24;for(let i=0;i<64;i++)if(valid>>BigInt(i)&1n){rows[i]=u32(p);p+=4}ok(u8(t+6)===0,"heaps");
let schema={0:[2,2,2,2,2],1:[2,2,2],2:[4,2,2,2,2,2],4:[2,2,2],6:[4,2,2,2,2,2],8:[2,2,2],9:[2,2],10:[2,2,2],11:[2,2,2],12:[2,2,2],17:[2],21:[2,2],23:[2,2,2],24:[2,2,2],27:[2],32:[4,2,2,2,2,4,2,2,2],35:[2,2,2,2,4,2,2,2,2],41:[2,2],43:[2,2]},tab={};
for(let i=0;i<64;i++)if(rows[i]){ok(schema[i],"schema "+i);let stride=schema[i].reduce((a,b)=>a+b,0);tab[i]={p,stride,raw:b.slice(p,p+stride*rows[i]),extra:[]};p+=stride*rows[i]}ok(ss["#~"].size+t-p===2,"table size "+(ss["#~"].size+t-p));
function row(i,j){let q=tab[i].p+(j-1)*tab[i].stride;return schema[i].map(s=>{let v=s===2?u16(q):u32(q);q+=s;return v})}
const oldRows=rows.slice(),S=x=>str(ss["#Strings"].p+x),hp=k=>b.slice(ss[k].p,ss[k].p+ss[k].size);
function addRow(i,vs){ok(vs.length===schema[i].length,"row shape");let a=vs.flatMap((v,j)=>{ok(v>=0&&(schema[i][j]===4||v<65536),"row width");return le(v,schema[i][j])});tab[i].extra.push(...a);return ++rows[i]}
function readBlob(x){let q=ss["#Blob"].p+x,n=u8(q++);if(n&128){if(n&64)n=(n&31)<<24|u8(q++)<<16|u8(q++)<<8|u8(q++);else n=(n&63)<<8|u8(q++)}return b.slice(q,q+n)}
let strings=hp("#Strings"),blob=hp("#Blob"),us=hp("#US"),usmap=new Map();
function cp(v){ok(v>=0&&v<0x20000000,"compressed");return v<128?[v]:v<16384?[128|(v>>8),v&255]:[192|(v>>24),v>>16&255,v>>8&255,v&255]}
function addS(s){let at=strings.length;strings.push(...Array.from(s,c=>c.charCodeAt(0)),0);return at}
function addB(a){let at=blob.length;blob.push(...cp(a.length),...a);return at}
function addU(s){if(usmap.has(s))return usmap.get(s);let at=us.length,a=[];for(let i=0;i<s.length;i++)a.push(s.charCodeAt(i)&255,s.charCodeAt(i)>>8);a.push(0);us.push(...cp(a.length),...a);let v=0x70000000|at;usmap.set(s,v);return v}
ok(S(row(1,38)[1])==="ItemCondition"&&S(row(1,32)[1])==="List`1"&&S(row(2,14)[1])==="Owned","types");
ok(S(row(6,23)[3])==="RefreshReady"&&S(row(6,37)[3])==="Refresh"&&S(row(6,49)[3])==="TrySnapshot","methods");
let it=[0x12,...cp((38<<2)|1)],ls=[0x15,0x12,...cp((32<<2)|1),1,...it],tr=addRow(1,[row(1,38)[0],addS("ItemConditionList"),0]),ts=addRow(27,[addB(ls)]),fs=addB([6,...ls]);
let ft=groups.map(([n])=>0x0a000000|addRow(10,[(tr<<3)|1,addS(n),fs]));
let ct=0x0a000000|addRow(10,[(ts<<3)|4,addS("get_Count"),addB([0x20,0,8])]),gt=0x0a000000|addRow(10,[(ts<<3)|4,addS("get_Item"),addB([0x20,1,0x13,0,8])]);
let ol=readBlob(row(17,8)[0]),ds=readBlob(row(27,1)[0]);ok(ol.join(",")==="7,2,18,60,8"&&ds.join(",")==="21,18,93,2,14,14","local sig");
let lt=0x11000000|addRow(17,[addB([7,10,...ol.slice(2),...ls,8,...it,0x12,...cp(14<<2),14,14,14,...ds])]);
ok(strings.length<65536&&blob.length<65536&&rows[1]<2048&&rows[10]<2048&&rows[27]<2048,"index widths");
let om=rva(row(6,23)[0]);ok(u16(om)===0x3013&&u32(om+4)===63&&b[om+74]===0x2a,"old method");
let code=b.slice(om+12,om+74),start=code.length,labels=new Map(),fix=[],inst=[];
function emit(op,args,delta,branch=null,end=false){let at=code.length;code.push(op,...args);inst.push({at,next:code.length,delta,branch,end});return at}
const op=(o,d)=>emit(o,[],d),tok=(o,i,d)=>emit(o,le(i),d),loc=i=>emit(0x11,[i],1),st=i=>emit(0x13,[i],-1),addr=i=>emit(0x12,[i],1),label=n=>{ok(!labels.has(n),"duplicate");labels.set(n,code.length)},br=(o,n,d=0)=>{let at=emit(o,[0,0,0,0],d,n);fix.push([at+1,n])};
const K={owned:0x0400000e,display:0x0a00005d,original:0x0400001b,applied:0x0400001c,ownedTry:0x0a000069,ownedRemove:0x0a00006a,ownedAdd:0x0a00006d,dictTry:0x0a000020,dictGet:0x0a00008c,dictSet:0x0a0000b2,eq:0x0a000025,neq:0x0a000017,isError:0x06000024,usable:0x06000019,snapshot:0x06000031,pending:0x0600001d,newOwned:0x06000038,stringType:0x0100003b,log:0x0a000012,concat:0x0a000014,toString:0x0a000059};
const c=(i,d)=>tok(0x28,i,d),cv=(i,d)=>tok(0x6f,i,d),fld=i=>tok(0x7b,i,0),sf=i=>tok(0x7e,i,1),put=i=>tok(0x7d,i,-2),lit=s=>tok(0x72,addU(s),1);
op(0x16,1);st(1);
for(let g=0;g<groups.length;g++){
 let P="g"+g+"_",keys=groups[g][1].split(" ").map(s=>"mech_condition_"+s);
 sf(ft[g]);st(2);loc(2);br(0x39,P+"end",-1);op(0x16,1);st(3);br(0x38,P+"test");
 label(P+"body");loc(2);loc(3);cv(gt,-1);st(4);loc(4);br(0x39,P+"next",-1);
 sf(K.owned);loc(4);addr(5);cv(K.ownedTry,-2);op(0x26,-1);loc(5);br(0x39,P+"unowned",-1);
 loc(4);fld(K.display);loc(5);fld(K.applied);c(K.neq,-1);br(0x39,P+"owned",-1);
 sf(K.owned);loc(4);cv(K.ownedRemove,-1);op(0x26,-1);op(0x14,1);st(5);br(0x38,P+"unowned");
 label(P+"owned");loc(5);fld(K.original);st(6);br(0x38,P+"match");
 label(P+"unowned");loc(4);fld(K.display);st(6);label(P+"match");
 keys.forEach((key,k)=>{loc(6);lit(key);c(K.isError,-1);br(0x39,P+"key"+k,-1);lit(key);st(7);br(0x38,P+"found");label(P+"key"+k)});br(0x38,P+"next");
 label(P+"found");op(0x02,1);loc(7);addr(8);cv(K.dictTry,-2);br(0x3a,P+"validate",-1);
 op(0x17,1);tok(0x8d,K.stringType,0);op(0x25,1);op(0x16,1);loc(7);op(0xa2,-3);addr(9);c(K.snapshot,-1);br(0x3a,P+"lookup",-1);
 op(0x17,1);c(K.pending,-1);br(0x38,P+"next");
 label(P+"lookup");loc(9);loc(7);cv(K.dictGet,-1);st(8);op(0x02,1);loc(7);loc(8);cv(K.dictSet,-3);
 label(P+"validate");loc(8);loc(7);c(K.usable,-1);br(0x3a,P+"valid",-1);op(0x17,1);c(K.pending,-1);br(0x38,P+"next");
 label(P+"valid");loc(5);br(0x3a,P+"apply",-1);tok(0x73,K.newOwned,1);st(5);loc(5);loc(4);fld(K.display);put(K.original);sf(K.owned);loc(4);loc(5);cv(K.ownedAdd,-3);
 label(P+"apply");loc(5);loc(8);put(K.applied);loc(4);fld(K.display);loc(8);c(K.eq,-1);br(0x3a,P+"next",-1);
 loc(4);loc(8);put(K.display);loc(1);op(0x17,1);op(0x58,-1);st(1);
 label(P+"next");loc(3);op(0x17,1);op(0x58,-1);st(3);label(P+"test");loc(3);loc(2);cv(ct,0);br(0x3f,P+"body",-2);label(P+"end");
}
loc(1);br(0x39,"done",-1);lit("[AllGirlsCompat] Repaired shared vanilla condition labels: ");addr(1);c(K.toString,0);c(K.concat,-1);c(K.log,-1);label("done");emit(0x2a,[],0,null,true);
for(let [at,n] of fix){ok(labels.has(n),"missing label");set(code,at,labels.get(n)-(at+4))}
let map=new Map(inst.map(i=>[i.at,i])),seen=new Map(),work=[[start,0]],max=0;
while(work.length){let [at,h]=work.pop();if(seen.has(at)){ok(seen.get(at)===h,"stack merge "+at);continue}let i=map.get(at);ok(i,"branch operand "+at);seen.set(at,h);let hh=h+i.delta;ok(hh>=0,"stack underflow");max=Math.max(max,h,hh);if(i.end){ok(hh===0,"return");continue}if(i.branch)work.push([labels.get(i.branch),hh]);if(!(i.branch&&code[i.at]===0x38))work.push([i.next,hh])}ok(seen.size===inst.length,"unreachable generated code");
let body=[...le(0x3013,2),...le(Math.max(3,max),2),...le(code.length),...le(lt),...code];
let rm=rva(row(6,37)[0]),ra=rm+(u16(rm)>>12)*4+0x3a,e=[0x06,0x28,0x26,0,0,6,0x16,0x28,0x1d,0,0,6];ok(b.slice(ra,ra+12).join(",")===e.join(","),"Refresh pending sequence");
let original=b.slice();b.splice(ra,12,...e.slice(6),...e.slice(0,6));
let sa=u32(opt+32),fa=u32(opt+36),oh=u32(opt+60),nh=align(sec+(ns+1)*40,fa),shift=nh-oh;
ok(shift===512&&oh===512&&u32(dirs+32)===0&&u32(pe+12)===0&&u32(cli+32)===0,"PE shift");
let end=0;for(let i=0;i<ns;i++){let q=sec+i*40;end=Math.max(end,u32(q+12)+Math.max(u32(q+8),u32(q+16)))}
let va=align(end,sa),raw=align(b.length+shift,fa),mo=align(body.length,4);
set(tab[6].raw,22*tab[6].stride,va);
// The new cross-type call to the existing readiness setter requires assembly visibility.
let pendingFlags=row(6,29)[2];ok(S(row(6,29)[3])==='set_Pending'&&(pendingFlags&7)===1,'pending setter');set(tab[6].raw,28*tab[6].stride+6,(pendingFlags&~7)|3,2);
let nt=b.slice(t,t+24);for(let i=0;i<64;i++)if(valid>>BigInt(i)&1n)nt.push(...le(rows[i]));for(let i=0;i<64;i++)if(rows[i])nt=nt.concat(tab[i].raw,tab[i].extra);while(nt.length%4)nt.push(0);
let newSS={"#~":nt,"#Strings":strings,"#US":us,"#GUID":hp("#GUID"),"#Blob":blob},names=Object.keys(ss),off=align(rh.length+names.reduce((a,n)=>a+8+align(n.length+1,4),0),4),root=rh.slice(),ent={};
for(let n of names){let z=newSS[n];ent[n]={offset:off,size:z.length};root.push(...le(off),...le(z.length),...Array.from(n,c=>c.charCodeAt(0)),0);while(root.length%4)root.push(0);off=align(off+z.length,4)}
for(let n of names){while(root.length<ent[n].offset)root.push(0);root=root.concat(newSS[n])}while(root.length%4)root.push(0);
let section=body.slice();while(section.length<mo)section.push(0);section=section.concat(root);let vs=section.length,rs=align(vs,fa);while(section.length<rs)section.push(0);
let dbgChanged=[],dr=u32(dirs+48),dz=u32(dirs+52);if(dr){ok(dz%28===0,"debug");let q=rva(dr);for(let i=0;i<dz/28;i++){let at=q+i*28+24,ptr=u32(at);if(ptr){ok(ptr>=oh&&ptr<b.length,"debug pointer");set(b,at,ptr+shift);dbgChanged.push(at)}}}
set(b,cli+8,va+mo);set(b,cli+12,root.length);
let out=b.slice(0,oh).concat(Array(shift).fill(0),b.slice(oh));while(out.length<raw)out.push(0);out=out.concat(section);
set(out,pe+6,ns+1,2);set(out,opt+4,u32(opt+4)+rs);set(out,opt+56,align(va+vs,sa));set(out,opt+60,nh);set(out,opt+64,0);
for(let i=0;i<ns;i++){let q=sec+i*40;set(out,q+20,u32(q+20)+shift)}
let sh=sec+ns*40;for(let i=0;i<8;i++)out[sh+i]=".ilpatch".charCodeAt(i);set(out,sh+8,vs);set(out,sh+12,va);set(out,sh+16,rs);set(out,sh+20,raw);set(out,sh+36,0x60000020);
let od=new DataView(Uint8Array.from(out).buffer),o16=p=>od.getUint16(p,true),o32=p=>od.getUint32(p,true);
ok(o16(pe+6)===4&&o32(cli+shift+8)===va+mo&&o32(cli+shift+12)===root.length,"new metadata");
ok(o32(raw+4)===code.length&&o32(raw+8)===lt&&o32(raw+mo)===0x424a5342,"new method");
let allowed=new Set();for(let i=ra;i<ra+12;i++)allowed.add(i);for(let i=cli+8;i<cli+16;i++)allowed.add(i);for(let x of dbgChanged)for(let i=x;i<x+4;i++)allowed.add(i);
let changed=0;for(let i=oh;i<original.length;i++)if(original[i]!==out[i+shift]){ok(allowed.has(i),"unexpected body change "+i);changed++}
let q=raw+mo+ent["#~"].offset+24;for(let i=0;i<64;i++)if(valid>>BigInt(i)&1n){ok(o32(q)===rows[i],"count");q+=4}
for(let i=0;i<64;i++)if(rows[i]){if(i===6){ok(o32(q+22*tab[i].stride)===va,"new RVA");for(let j=1;j<=oldRows[i];j++)if(j!==23)ok(o32(q+(j-1)*tab[i].stride)===row(i,j)[0],"unrelated RVA "+j)}q+=tab[i].stride*rows[i]}
ok(q<=raw+mo+ent["#~"].offset+ent["#~"].size,"new tables");
return {base64:encode(out),report:{originalBytes:original.length,patchedBytes:out.length,groups:groups.length,conditions:groups.reduce((n,g)=>n+g[1].split(" ").length,0),uniqueKeys:new Set(groups.flatMap(g=>g[1].split(" "))).size,generatedInstructions:inst.length,branchTargets:fix.length,verifiedMaxStack:max,reachable:seen.size,modifiedOriginalBytes:changed,metadataRowsAdded:rows.map((v,i)=>[i,v-oldRows[i]]).filter(x=>x[1]),method23Rva:va,method37Rva:row(6,37)[0],metadataRva:va+mo,originalMethods:oldRows[6],newMethods:rows[6],debugPointersAdjusted:dbgChanged.length,fieldRefs:ft.map(x=>x.toString(16)),candidate:"structurally verified IL rewrite; runtime not executed"}}
}
// Invoke build(inputBase64, groups).
