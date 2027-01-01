
(function(){
"use strict";
const norm=s=>String(s||"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
const round=n=>Math.round((Number(n)||0)*1000)/1000;
let indexes=null;
function idx(){
 if(indexes)return indexes;
 const W=window.WDATA||{trades:[],metamaterials:{}},C=window.CRAFTING_DATA||{recipes:[]};
 const recipes=new Map(),meta=new Map(),trades=new Map();
 for(const r of C.recipes||[])if(!recipes.has(norm(r.n)))recipes.set(norm(r.n),r);
 for(const [name,m] of Object.entries(W.metamaterials||{}))meta.set(norm(name),m);
 for(const t of W.trades||[])if(!trades.has(norm(t.name)))trades.set(norm(t.name),t);
 indexes={recipes,meta,trades};return indexes;
}
function fromW(i){return {name:i.item,qty:Number(i.qty),unit:i.unit||"×",minQuality:Number(i.minQuality)||0,kind:"item"};}
function fromC(i){return {name:i.n,qty:Number(i.q),unit:i.u||"×",minQuality:Number(i.mq)||0,kind:i.k||"item"};}
function favorRoutes(){
 return ((window.WDATA&&window.WDATA.trades)||[]).filter(t=>/^wikelo favor(?: for |$)/i.test(t.name)&&!t.disabledInLive);
}
function sub(entry,opts){
 if(entry.kind==="resource")return null;
 const x=idx(),k=norm(entry.name);
 if(x.meta.has(k))return {label:"Craft",items:(x.meta.get(k).ingredients||[]).map(fromW)};
 if(k==="wikelo favor"){
   const routes=favorRoutes();
   const t=routes.find(t=>String(t.id)===String(opts.favorRoute))||routes[0];
   if(t)return {label:"Wikelo exchange: "+t.name,items:t.items.map(fromW)};
 }
 if(k==="polaris bit"){
   const t=((window.WDATA&&window.WDATA.trades)||[]).find(t=>/^polaris bit for /i.test(t.name));
   if(t)return {label:"Wikelo exchange; Quantainium must be refined",items:t.items.map(fromW)};
 }
 if(x.recipes.has(k))return {label:"Craft",items:(x.recipes.get(k).ings||[]).map(fromC)};
 const t=x.trades.get(k);
 if(t&&!t.disabledInLive&&t.category!=="Ships"&&t.category!=="Ground vehicles")return {label:"Wikelo trade",items:(t.items||[]).map(fromW)};
 return null;
}
function aggregate(entries){
 const m=new Map();
 for(const e of entries){
   const k=norm(e.name)+"|"+(e.unit||"×")+"|"+(e.minQuality||0);
   if(m.has(k))m.get(k).qty=round(m.get(k).qty+Number(e.qty));
   else m.set(k,{...e,qty:Number(e.qty)});
 }
 return [...m.values()];
}
function expand(entries,opts={},start=0){
 const out=[];let seq=start;
 function add(e,parentId,path){
   if(!e.name||!Number.isFinite(Number(e.qty))||Number(e.qty)<=0)throw new Error("Every item needs a name and a quantity greater than 0.");
   if(out.length>=500)throw new Error("This project has too many items (maximum 500).");
   const id="i"+(++seq);
   const item={id,parentId:parentId||null,name:String(e.name).slice(0,160),required:round(e.qty),unit:e.unit==="SCU"?"SCU":"×",minQuality:Number(e.minQuality)||0,note:"",claims:[]};
   out.push(item);
   const k=norm(e.name);
   if(path.includes(k)||path.length>=8)return;
   const s=sub(e,opts);
   if(s&&s.items.length){
     item.note=s.label;
     const mult=e.unit==="SCU"?Number(e.qty):(Number.isInteger(Number(e.qty))?Number(e.qty):Math.ceil(Number(e.qty)));
     for(const c of aggregate(s.items))add({...c,qty:round(c.qty*mult)},id,path.concat(k));
   }
 }
 for(const e of aggregate(entries))add(e,null,[]);
 return out;
}
function inferUnit(name){
 const x=idx(),k=norm(name);
 for(const c of ((window.TRADE_DATA&&window.TRADE_DATA.commodities)||[]))if(norm(c.n)===k)return c.u==="ea"?"×":"SCU";
 for(const r of x.recipes.values())for(const i of r.ings||[])if(norm(i.n)===k)return i.u||"×";
 return "×";
}
function listEntries(list){
 const out=[];
 for(const it of list||[]){
   const id=String(it.id||"");
   const count=Math.max(1,Number(it.need)||1);
   if(id.startsWith("wikelo:")){
     const t=((window.WDATA&&window.WDATA.trades)||[]).find(t=>"wikelo:"+t.id===id);
     if(t){out.push(...t.items.map(i=>({...fromW(i),qty:Number(i.qty)*count})));continue;}
   }
   const x=idx();
   let unit=it.unit||inferUnit(it.name);
   out.push({name:it.name,qty:count,unit,minQuality:Number(it.minQuality)||0,kind:"item"});
 }
 return out;
}
function build(opts){
 const W=window.WDATA||{trades:[]},C=window.CRAFTING_DATA||{recipes:[]};
 const mult=opts.quantity==null?1:Number(opts.quantity);
 if(!Number.isInteger(mult)||mult<1||mult>1000)throw new Error("Enter a whole number of batches from 1 to 1,000.");
 let name="",entries=[];
 if(opts.type==="wikelo"){
   const t=W.trades.find(t=>String(t.id)===String(opts.sourceId));if(!t)throw new Error("Wikelo trade not found.");
   name=t.name;entries=t.items.map(fromW);
 }else if(opts.type==="crafting"){
   const r=C.recipes.find(r=>String(r.id)===String(opts.sourceId));if(!r)throw new Error("Crafting blueprint not found.");
   name=r.n;entries=r.ings.map(fromC);
 }else if(opts.type==="custom"){
   name="Custom project";entries=opts.entries||[];
 }else if(opts.type==="list"){
   name="My List project";entries=listEntries(opts.list);
 }else throw new Error("Choose a project type.");
 if(!entries.length)throw new Error("Add at least one item.");
 return {
   name:String(opts.name||name).trim().slice(0,100)||name,
   type:opts.type,sourceId:opts.sourceId?String(opts.sourceId):null,quantity:mult,
   items:expand(entries.map(e=>({...e,qty:round(Number(e.qty)*mult)})),opts)
 };
}
window.SCProjectData={build,expand,listEntries,favorRoutes,inferUnit,norm};
})();
