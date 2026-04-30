import { useState, useEffect, useRef, useMemo, useCallback } from "react";

const CARS = [
  { id:1, brand:"Volvo", model:"EX30", variant:"Plus Single Motor", type:"Elbil", hp:272, range:476, price:349900, acc:5.3, battery:69, charge:26, weight:1850, trunk:318, ncap:5, year:2024, seats:5, drive:"Forhjulsdrift", color:"#4FC3F7", imgMake:"volvo", imgFamily:"ex30" },
  { id:2, brand:"Volvo", model:"EX30", variant:"Twin Motor Performance", type:"Elbil", hp:428, range:450, price:429900, acc:3.6, battery:69, charge:26, weight:1950, trunk:318, ncap:5, year:2024, seats:5, drive:"Firehjulsdrift", color:"#4FC3F7", imgMake:"volvo", imgFamily:"ex30" },
  { id:3, brand:"Tesla", model:"Model Y", variant:"Long Range", type:"Elbil", hp:350, range:533, price:419900, acc:5.0, battery:75, charge:27, weight:1979, trunk:854, ncap:5, year:2024, seats:5, drive:"Firehjulsdrift", color:"#EF5350", imgMake:"tesla", imgFamily:"model-y" },
  { id:4, brand:"Tesla", model:"Model 3", variant:"Highland Long Range", type:"Elbil", hp:366, range:629, price:399900, acc:4.4, battery:78.1, charge:25, weight:1828, trunk:594, ncap:5, year:2024, seats:5, drive:"Firehjulsdrift", color:"#EF5350", imgMake:"tesla", imgFamily:"model-3" },
  { id:5, brand:"BMW", model:"iX3", variant:"Charged", type:"Elbil", hp:286, range:460, price:499900, acc:6.8, battery:80, charge:31, weight:2185, trunk:510, ncap:5, year:2024, seats:5, drive:"Bakhjulsdrift", color:"#1E88E5", imgMake:"bmw", imgFamily:"ix3" },
  { id:6, brand:"BMW", model:"i4", variant:"eDrive40", type:"Elbil", hp:340, range:590, price:529900, acc:5.7, battery:83.9, charge:31, weight:2125, trunk:470, ncap:5, year:2024, seats:5, drive:"Bakhjulsdrift", color:"#1E88E5", imgMake:"bmw", imgFamily:"i4" },
  { id:7, brand:"Volkswagen", model:"ID.4", variant:"Pro 77 kWh", type:"Elbil", hp:286, range:520, price:399900, acc:6.7, battery:77, charge:28, weight:2124, trunk:543, ncap:5, year:2024, seats:5, drive:"Bakhjulsdrift", color:"#42A5F5", imgMake:"volkswagen", imgFamily:"id.4" },
  { id:8, brand:"Volkswagen", model:"ID.7", variant:"Pro S", type:"Elbil", hp:286, range:700, price:549900, acc:6.5, battery:86, charge:26, weight:2190, trunk:532, ncap:5, year:2024, seats:5, drive:"Bakhjulsdrift", color:"#42A5F5", imgMake:"volkswagen", imgFamily:"id.7" },
  { id:9, brand:"Hyundai", model:"Ioniq 5", variant:"Long Range AWD", type:"Elbil", hp:325, range:507, price:449900, acc:5.1, battery:77.4, charge:18, weight:2100, trunk:527, ncap:5, year:2024, seats:5, drive:"Firehjulsdrift", color:"#26A69A", imgMake:"hyundai", imgFamily:"ioniq-5" },
  { id:10, brand:"Hyundai", model:"Ioniq 6", variant:"Long Range RWD", type:"Elbil", hp:229, range:614, price:429900, acc:7.4, battery:77.4, charge:18, weight:1985, trunk:401, ncap:5, year:2024, seats:5, drive:"Bakhjulsdrift", color:"#26A69A", imgMake:"hyundai", imgFamily:"ioniq-6" },
  { id:11, brand:"Kia", model:"EV6", variant:"Long Range AWD", type:"Elbil", hp:325, range:506, price:469900, acc:5.2, battery:77.4, charge:18, weight:2090, trunk:490, ncap:5, year:2024, seats:5, drive:"Firehjulsdrift", color:"#FF7043", imgMake:"kia", imgFamily:"ev6" },
  { id:12, brand:"Kia", model:"EV9", variant:"Long Range AWD", type:"Elbil", hp:384, range:497, price:649900, acc:6.0, battery:99.8, charge:24, weight:2614, trunk:828, ncap:5, year:2024, seats:7, drive:"Firehjulsdrift", color:"#FF7043", imgMake:"kia", imgFamily:"ev9" },
  { id:13, brand:"Mercedes-Benz", model:"EQA", variant:"250+", type:"Elbil", hp:190, range:528, price:449900, acc:8.6, battery:70.5, charge:32, weight:2040, trunk:340, ncap:5, year:2024, seats:5, drive:"Forhjulsdrift", color:"#78909C", imgMake:"mercedes-benz", imgFamily:"eqa" },
  { id:14, brand:"Audi", model:"Q4 e-tron", variant:"45 quattro", type:"Elbil", hp:286, range:490, price:499900, acc:6.2, battery:82, charge:28, weight:2215, trunk:520, ncap:5, year:2024, seats:5, drive:"Firehjulsdrift", color:"#90A4AE", imgMake:"audi", imgFamily:"q4-e-tron" },
  { id:15, brand:"Polestar", model:"2", variant:"Long Range Single Motor", type:"Elbil", hp:299, range:635, price:399900, acc:6.2, battery:82, charge:28, weight:2010, trunk:405, ncap:5, year:2024, seats:5, drive:"Bakhjulsdrift", color:"#FFD54F", imgMake:"polestar", imgFamily:"2" },
  { id:16, brand:"Skoda", model:"Enyaq", variant:"iV 80", type:"Elbil", hp:204, range:537, price:389900, acc:8.4, battery:77, charge:29, weight:2084, trunk:585, ncap:5, year:2024, seats:5, drive:"Bakhjulsdrift", color:"#66BB6A", imgMake:"skoda", imgFamily:"enyaq" },
  { id:17, brand:"Toyota", model:"bZ4X", variant:"AWD", type:"Elbil", hp:218, range:460, price:429900, acc:6.9, battery:71.4, charge:30, weight:2010, trunk:452, ncap:5, year:2024, seats:5, drive:"Firehjulsdrift", color:"#E53935", imgMake:"toyota", imgFamily:"bz4x" },
  { id:18, brand:"Nissan", model:"Ariya", variant:"87 kWh e-4ORCE", type:"Elbil", hp:306, range:493, price:469900, acc:5.7, battery:87, charge:28, weight:2230, trunk:468, ncap:5, year:2024, seats:5, drive:"Firehjulsdrift", color:"#B71C1C", imgMake:"nissan", imgFamily:"ariya" },
  { id:19, brand:"Ford", model:"Mustang Mach-E", variant:"Extended Range AWD", type:"Elbil", hp:351, range:540, price:479900, acc:5.4, battery:91, charge:38, weight:2260, trunk:402, ncap:5, year:2024, seats:5, drive:"Firehjulsdrift", color:"#1565C0", imgMake:"ford", imgFamily:"mustang-mach-e" },
  { id:20, brand:"Xpeng", model:"G6", variant:"Long Range RWD", type:"Elbil", hp:296, range:570, price:399900, acc:6.9, battery:87.5, charge:20, weight:2065, trunk:571, ncap:5, year:2024, seats:5, drive:"Bakhjulsdrift", color:"#00897B", imgMake:"xpeng", imgFamily:"g6" },
  { id:21, brand:"BYD", model:"Seal", variant:"Design AWD", type:"Elbil", hp:530, range:520, price:459900, acc:3.8, battery:82.5, charge:26, weight:2225, trunk:400, ncap:5, year:2024, seats:5, drive:"Firehjulsdrift", color:"#D32F2F", imgMake:"byd", imgFamily:"seal" },
  { id:22, brand:"Toyota", model:"RAV4", variant:"Plug-in Hybrid", type:"Hybrid", hp:306, range:75, price:529900, acc:6.0, battery:18.1, charge:150, weight:1965, trunk:490, ncap:5, year:2024, seats:5, drive:"Firehjulsdrift", color:"#E53935", imgMake:"toyota", imgFamily:"rav4" },
  { id:23, brand:"Volvo", model:"XC60", variant:"T8 Recharge", type:"Hybrid", hp:455, range:81, price:799900, acc:4.9, battery:18.8, charge:180, weight:2198, trunk:468, ncap:5, year:2024, seats:5, drive:"Firehjulsdrift", color:"#4FC3F7", imgMake:"volvo", imgFamily:"xc60" },
  { id:24, brand:"BMW", model:"X3", variant:"30e xDrive", type:"Hybrid", hp:299, range:55, price:649900, acc:6.1, battery:14.3, charge:210, weight:2060, trunk:450, ncap:5, year:2024, seats:5, drive:"Firehjulsdrift", color:"#1E88E5", imgMake:"bmw", imgFamily:"x3" },
];

const carImg = (car, angle = 23, w = 800) =>
  `https://cdn.imagin.studio/getimage?customer=img&make=${car.imgMake}&modelFamily=${car.imgFamily}&modelYear=${car.year}&angle=${angle}&zoomType=fullscreen&width=${w}`;

const CarImage = ({ car, angle = 23, w = 800, style = {} }) => {
  const [err, setErr] = useState(false);
  return err
    ? <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, color: T.dim, ...style }}>{car.brand.slice(0,2).toUpperCase()}</div>
    : <img src={carImg(car, angle, w)} alt={`${car.brand} ${car.model}`} onError={() => setErr(true)}
        style={{ width: "100%", height: "100%", objectFit: "contain", ...style }} loading="lazy" />;
};

const DEFAULTS = [
  { carId:1, status:"Pr\u00f8vekj\u00f8rt", rating:4, notes:"Fin st\u00f8rrelse for byen. Litt trangt i baksetet men god kj\u00f8reopplevelse og responsiv styring.", testDriveDate:"14. mars 2026", dealer:"Bilia Sk\u00f8yen", addedAt:"2026-03-10" },
  { carId:3, status:"Vurderer", rating:0, notes:"Venter p\u00e5 pr\u00f8vekj\u00f8ring. Sjekk pris p\u00e5 Long Range.", testDriveDate:"", dealer:"", addedAt:"2026-03-02" },
  { carId:16, status:"Pr\u00f8vekj\u00f8rt", rating:5, notes:"Overraskende god! Romslig, godt utstyrt og rimelig. Favoritt s\u00e5 langt.", testDriveDate:"22. feb 2026", dealer:"M\u00f8ller \u00d8kern", addedAt:"2026-02-15" },
];

const T = {
  bg:"#0A0A0F",card:"#11111a",elevated:"#15151f",
  border:"#1f1f25",borderStrong:"#2a2a35",
  text:"#ffffff",muted:"#aaaaaa",dim:"#666666",faint:"#444444",
  accent:"#FF8C42",accentDim:"rgba(255,140,66,0.10)",
  green:"#4DFF91",greenDim:"rgba(77,255,145,0.10)",
  cyan:"#00E5FF",cyanDim:"rgba(0,229,255,0.10)",
  red:"#FF4D6D",redDim:"rgba(255,77,109,0.10)",
  yellow:"#FFD54F",yellowDim:"rgba(255,213,79,0.10)",
  mono:"'JetBrains Mono','DM Mono',monospace",
  sans:"'DM Sans',-apple-system,BlinkMacSystemFont,sans-serif",
};

const STORAGE_KEY = "carctrl-userdata";
async function load() { try { const r = await window.storage.get(STORAGE_KEY); return r?.value ? JSON.parse(r.value) : null; } catch { return null; } }
async function save(d) { try { await window.storage.set(STORAGE_KEY, JSON.stringify(d)); } catch(e) { console.error("save:",e); } }
async function clear() { try { await window.storage.delete(STORAGE_KEY); } catch(e) {} }

const css = `@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=DM+Sans:opsz,wght@9..40,300..600&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:${T.borderStrong};border-radius:4px}
input,textarea,select{outline:none}select{appearance:none;-webkit-appearance:none}
@keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
@keyframes slideIn{from{opacity:0;transform:translateX(-8px)}to{opacity:1;transform:translateX(0)}}
@keyframes scaleIn{from{opacity:0;transform:scale(.95)}to{opacity:1;transform:scale(1)}}
@keyframes shimmer{0%{background-position:-200px 0}100%{background-position:200px 0}}
.fu{animation:fadeUp .4s ease-out both}.si{animation:slideIn .3s ease-out both}.sci{animation:scaleIn .3s ease-out both}`;

const Pill = ({children,active,onClick,color}) => <button onClick={onClick} style={{padding:"6px 14px",borderRadius:20,border:`1px solid ${active?(color||T.accent):T.border}`,background:active?(color?color+"18":T.accentDim):"transparent",color:active?(color||T.accent):T.muted,fontSize:12,fontFamily:T.mono,cursor:"pointer",transition:"all .2s",letterSpacing:.5,whiteSpace:"nowrap"}}>{children}</button>;

const StatBox = ({label,value,unit,hi}) => <div style={{background:T.elevated,borderRadius:10,padding:"14px 16px",border:hi?`1px solid ${T.accent}33`:"1px solid transparent"}}><div style={{fontSize:10,fontFamily:T.mono,color:T.dim,letterSpacing:1.5,marginBottom:4}}>{label}</div><div style={{fontSize:20,fontWeight:500,color:hi?T.accent:T.text}}>{value} <span style={{fontSize:11,color:T.dim,fontWeight:400}}>{unit}</span></div></div>;

const Stars = ({r,onChange,sz=18}) => <div style={{display:"flex",gap:2}}>{[1,2,3,4,5].map(i=><span key={i} onClick={()=>onChange?.(i)} style={{cursor:onChange?"pointer":"default",fontSize:sz,color:i<=r?T.accent:T.faint,transition:"color .15s"}}>{"\u2605"}</span>)}</div>;

const Badge = ({s}) => {const m={"Vurderer":{c:T.accent,b:T.accentDim},"Pr\u00f8vekj\u00f8rt":{c:T.green,b:T.greenDim},"Bestilt":{c:T.cyan,b:T.cyanDim},"Eid":{c:T.cyan,b:T.cyanDim},"Solgt":{c:T.yellow,b:T.yellowDim},"Avvist":{c:T.red,b:T.redDim}};const v=m[s]||m["Vurderer"];return <span style={{padding:"3px 10px",borderRadius:12,fontSize:10,fontFamily:T.mono,letterSpacing:1,color:v.c,background:v.b,whiteSpace:"nowrap"}}>{s.toUpperCase()}</span>};

const Toast = ({msg,onDone}) => {useEffect(()=>{const t=setTimeout(onDone,2200);return ()=>clearTimeout(t)},[onDone]);return <div className="si" style={{position:"fixed",bottom:24,left:"50%",transform:"translateX(-50%)",zIndex:999,background:T.card,border:`1px solid ${T.accent}44`,borderRadius:10,padding:"10px 20px",fontSize:13,color:T.accent,fontFamily:T.sans,boxShadow:"0 8px 32px rgba(0,0,0,.5)",display:"flex",alignItems:"center",gap:8}}><span style={{fontSize:15}}>{"\u2713"}</span> {msg}</div>};

export default function CarCtrl() {
  const [loading,setLoading] = useState(true);
  const [view,setView] = useState("search");
  const [search,setSearch] = useState("");
  const [typeFilter,setTypeFilter] = useState("Alle");
  const [sortBy,setSortBy] = useState("price-asc");
  const [selectedCar,setSelectedCar] = useState(null);
  const [compareList,setCompareList] = useState([]);
  const [myList,setMyList] = useState([]);
  const [myFilter,setMyFilter] = useState("Alle");
  const [brandFilter,setBrandFilter] = useState("Alle");
  const [toast,setToast] = useState(null);
  const [confirmReset,setConfirmReset] = useState(false);
  const saveRef = useRef(null);

  useEffect(()=>{(async()=>{const d=await load();if(d){d.myList&&setMyList(d.myList);d.compareList&&setCompareList(d.compareList);d.view&&setView(d.view);if(d.selectedCar!=null)setSelectedCar(d.selectedCar);}else{setMyList(DEFAULTS);}setLoading(false);})();},[]);

  const persist = useCallback(()=>{if(loading)return;if(saveRef.current)clearTimeout(saveRef.current);saveRef.current=setTimeout(()=>save({myList,compareList,view,selectedCar}),400);},[myList,compareList,view,selectedCar,loading]);
  useEffect(()=>{persist();},[persist]);

  const show = msg=>setToast(msg);
  const nav = (v,cid=null)=>{setView(v);setSelectedCar(cid);};
  const getCar = id=>CARS.find(c=>c.id===id);
  const brands = useMemo(()=>["Alle",...[...new Set(CARS.map(c=>c.brand))].sort()],[]);

  const filtered = useMemo(()=>{
    let l=CARS.filter(c=>{const q=search.toLowerCase();return(!q||c.brand.toLowerCase().includes(q)||c.model.toLowerCase().includes(q)||c.variant.toLowerCase().includes(q))&&(typeFilter==="Alle"||c.type===typeFilter)&&(brandFilter==="Alle"||c.brand===brandFilter);});
    const s={"price-asc":(a,b)=>a.price-b.price,"price-desc":(a,b)=>b.price-a.price,"range-desc":(a,b)=>b.range-a.range,"hp-desc":(a,b)=>b.hp-a.hp,"acc-asc":(a,b)=>a.acc-b.acc,"name-asc":(a,b)=>(a.brand+a.model).localeCompare(b.brand+b.model)};
    return l.sort(s[sortBy]||s["price-asc"]);
  },[search,typeFilter,brandFilter,sortBy]);

  const toggleComp = id=>{setCompareList(p=>{if(p.includes(id))return p.filter(x=>x!==id);if(p.length>=4){show("Maks 4 biler i sammenligning");return p;}return[...p,id];});};
  const addMy = id=>{if(!myList.find(m=>m.carId===id)){const c=getCar(id);setMyList(p=>[...p,{carId:id,status:"Vurderer",rating:0,notes:"",testDriveDate:"",dealer:"",addedAt:new Date().toISOString().slice(0,10)}]);show(`${c.brand} ${c.model} lagt til`);}};
  const updMy = (id,u)=>{setMyList(p=>p.map(m=>m.carId===id?{...m,...u}:m));};
  const rmMy = id=>{const c=getCar(id);setMyList(p=>p.filter(m=>m.carId!==id));show(`${c.brand} ${c.model} fjernet`);};
  const compCars = compareList.map(getCar).filter(Boolean);

  const doReset = async()=>{await clear();setMyList(DEFAULTS);setCompareList([]);nav("search");setConfirmReset(false);show("Data tilbakestilt");};

  if(loading) return <div style={{minHeight:"100vh",background:T.bg,display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:16}}><style>{css}</style><div style={{fontFamily:T.mono,fontSize:28,fontWeight:500,color:T.text}}>car<span style={{color:T.accent}}>ctrl</span></div><div style={{width:120,height:3,borderRadius:2,overflow:"hidden",background:T.border}}><div style={{width:"40%",height:"100%",background:T.accent,borderRadius:2,animation:"shimmer 1.2s infinite",backgroundImage:`linear-gradient(90deg,${T.accent} 0%,${T.accent}88 50%,${T.accent} 100%)`,backgroundSize:"200px 100%"}}/></div><div style={{fontSize:12,color:T.dim,fontFamily:T.mono}}>Laster dine data...</div></div>;

  // ── NAV ──
  const Nav = ()=>{const mc=myList.length,cc=compareList.length;return(
    <div style={{position:"sticky",top:0,zIndex:50,background:"rgba(10,10,15,.88)",backdropFilter:"blur(20px)",WebkitBackdropFilter:"blur(20px)",borderBottom:`1px solid ${T.border}`}}>
      <div style={{maxWidth:960,margin:"0 auto",padding:"0 20px",display:"flex",alignItems:"center",justifyContent:"space-between",height:56}}>
        <div style={{display:"flex",alignItems:"center",gap:20}}>
          <div style={{fontFamily:T.mono,fontSize:20,fontWeight:500,letterSpacing:-.5,cursor:"pointer",color:T.text}} onClick={()=>nav("search")}>car<span style={{color:T.accent}}>ctrl</span></div>
          <div style={{display:"flex",gap:2}}>
            {[{id:"search",l:"S\u00f8k",i:"\u2315",n:0},{id:"mylist",l:"Min liste",i:"\u2606",n:mc},{id:"compare",l:"Sammenlign",i:"\u21c4",n:cc}].map(x=>(
              <button key={x.id} onClick={()=>nav(x.id)} style={{padding:"6px 12px",border:"none",borderRadius:6,background:(view===x.id||(view==="detail"&&x.id==="search"))?T.accentDim:"transparent",color:(view===x.id||(view==="detail"&&x.id==="search"))?T.accent:T.dim,fontSize:13,fontFamily:T.sans,cursor:"pointer",transition:"all .2s",display:"flex",alignItems:"center",gap:5}}>
                <span style={{fontSize:14}}>{x.i}</span><span>{x.l}</span>
                {x.n>0&&<span style={{fontSize:10,fontFamily:T.mono,background:T.accent,color:T.bg,borderRadius:8,padding:"1px 6px",fontWeight:500,minWidth:18,textAlign:"center"}}>{x.n}</span>}
              </button>
            ))}
          </div>
        </div>
        <button onClick={()=>setConfirmReset(true)} title="Tilbakestill" style={{background:"none",border:`1px solid ${T.border}`,borderRadius:6,color:T.dim,fontSize:11,fontFamily:T.mono,padding:"5px 10px",cursor:"pointer"}}>{"\u21ba"} Nullstill</button>
      </div>
    </div>);
  };

  // ── CAR CARD ──
  const Card = ({car})=>{const ic=compareList.includes(car.id),il=myList.some(m=>m.carId===car.id),mi=myList.find(m=>m.carId===car.id);return(
    <div style={{background:T.card,border:`1px solid ${ic?T.accent+"66":T.border}`,borderRadius:12,overflow:"hidden",transition:"all .2s",cursor:"pointer"}}
      onMouseEnter={e=>{if(!ic)e.currentTarget.style.borderColor=T.borderStrong;e.currentTarget.style.transform="translateY(-2px)";}}
      onMouseLeave={e=>{e.currentTarget.style.borderColor=ic?T.accent+"66":T.border;e.currentTarget.style.transform="translateY(0)";}}>
      <div onClick={()=>nav("detail",car.id)} style={{height:120,background:`linear-gradient(135deg,${car.color}14,${car.color}04)`,display:"flex",alignItems:"center",justifyContent:"center",position:"relative",padding:"8px 16px",overflow:"hidden"}}>
        <CarImage car={car} w={400}/>
        <div style={{position:"absolute",top:8,left:8,display:"flex",gap:4}}>
          {car.type==="Elbil"&&<span style={{fontSize:9,fontFamily:T.mono,padding:"2px 7px",borderRadius:8,background:T.greenDim,color:T.green}}>EV</span>}
          {il&&<span style={{fontSize:9,fontFamily:T.mono,padding:"2px 7px",borderRadius:8,background:T.accentDim,color:T.accent}}>{"\u2605"}</span>}
        </div>
        {mi&&mi.rating>0&&<div style={{position:"absolute",top:8,right:8,fontSize:10,color:T.accent}}>{mi.rating}{"\u2605"}</div>}
      </div>
      <div style={{padding:"12px 14px"}} onClick={()=>nav("detail",car.id)}>
        <div style={{fontSize:10,fontFamily:T.mono,color:T.accent,letterSpacing:1.5}}>{car.brand.toUpperCase()}</div>
        <div style={{fontSize:15,fontWeight:500,margin:"2px 0",color:T.text}}>{car.model}</div>
        <div style={{fontSize:11,color:T.dim,marginBottom:8}}>{car.variant}</div>
        <div style={{fontSize:15,fontWeight:500,color:T.accent,fontFamily:T.mono,marginBottom:8}}>{car.price.toLocaleString("nb-NO")} kr</div>
        <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>{[`${car.hp} hk`,`${car.range} km`,`${car.acc}s`].map(s=><span key={s} style={{fontSize:10,color:T.dim,padding:"2px 7px",background:T.elevated,borderRadius:4}}>{s}</span>)}</div>
      </div>
      <div style={{display:"flex",borderTop:`1px solid ${T.border}`}}>
        <button onClick={e=>{e.stopPropagation();toggleComp(car.id);}} style={{flex:1,padding:"8px 0",border:"none",borderRight:`1px solid ${T.border}`,background:ic?T.accentDim:"transparent",color:ic?T.accent:T.dim,fontSize:11,fontFamily:T.mono,cursor:"pointer",transition:"all .15s"}}>{ic?"\u2713 VALGT":"\u21c4 COMPARE"}</button>
        <button onClick={e=>{e.stopPropagation();addMy(car.id);}} style={{flex:1,padding:"8px 0",border:"none",background:il?T.greenDim:"transparent",color:il?T.green:T.dim,fontSize:11,fontFamily:T.mono,cursor:"pointer",transition:"all .15s"}}>{il?"\u2713 I LISTEN":"\u2606 LEGG TIL"}</button>
      </div>
    </div>);
  };

  // ── SEARCH ──
  const Search = ()=>(
    <div className="fu">
      <div style={{padding:"20px 0 16px",display:"flex",flexDirection:"column",gap:12}}>
        <div style={{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"}}>
          <div style={{flex:1,minWidth:200,position:"relative"}}>
            <input type="text" value={search} onChange={e=>setSearch(e.target.value)} placeholder="S\u00f8k merke, modell eller variant..."
              style={{width:"100%",padding:"10px 16px 10px 38px",background:T.card,border:`1px solid ${T.border}`,borderRadius:10,color:T.text,fontSize:14,fontFamily:T.sans,transition:"border-color .2s"}}
              onFocus={e=>e.target.style.borderColor=T.accent} onBlur={e=>e.target.style.borderColor=T.border}/>
            <span style={{position:"absolute",left:14,top:"50%",transform:"translateY(-50%)",color:T.dim,fontSize:15}}>{"\u2315"}</span>
            {search&&<span onClick={()=>setSearch("")} style={{position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",color:T.dim,cursor:"pointer",fontSize:16}}>{"\u00d7"}</span>}
          </div>
          <select value={sortBy} onChange={e=>setSortBy(e.target.value)} style={{padding:"10px 30px 10px 14px",background:T.card,border:`1px solid ${T.border}`,borderRadius:10,color:T.muted,fontSize:12,fontFamily:T.mono,cursor:"pointer",backgroundImage:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6' fill='%23666'/%3E%3C/svg%3E")`,backgroundRepeat:"no-repeat",backgroundPosition:"right 10px center"}}>
            <option value="price-asc">Pris \u2191</option><option value="price-desc">Pris \u2193</option><option value="range-desc">Rekkevidde \u2193</option><option value="hp-desc">Effekt \u2193</option><option value="acc-asc">0-100 \u2191</option><option value="name-asc">A\u2013\u00c5</option>
          </select>
        </div>
        <div style={{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"}}>
          <span style={{fontSize:10,color:T.dim,fontFamily:T.mono,letterSpacing:1}}>TYPE</span>
          {["Alle","Elbil","Hybrid"].map(t=><Pill key={t} active={typeFilter===t} onClick={()=>setTypeFilter(t)}>{t}</Pill>)}
          <span style={{width:1,height:18,background:T.border,margin:"0 4px"}}/>
          <span style={{fontSize:10,color:T.dim,fontFamily:T.mono,letterSpacing:1}}>MERKE</span>
          <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>{brands.map(b=><Pill key={b} active={brandFilter===b} onClick={()=>setBrandFilter(b)}>{b}</Pill>)}</div>
        </div>
      </div>
      <div style={{fontSize:12,color:T.dim,fontFamily:T.mono,marginBottom:12}}>{filtered.length} biler</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(210px,1fr))",gap:12}}>
        {filtered.map((car,i)=><div key={car.id} className="fu" style={{animationDelay:`${Math.min(i*30,250)}ms`}}><Card car={car}/></div>)}
      </div>
      {filtered.length===0&&<div style={{textAlign:"center",padding:60,color:T.dim}}><div style={{fontSize:32,marginBottom:12}}>{"\u{1F50D}"}</div><div style={{fontSize:14}}>Ingen biler matcher</div><button onClick={()=>{setSearch("");setTypeFilter("Alle");setBrandFilter("Alle");}} style={{marginTop:12,padding:"8px 18px",borderRadius:8,border:`1px solid ${T.border}`,background:"transparent",color:T.muted,fontSize:12,cursor:"pointer",fontFamily:T.sans}}>Nullstill filtre</button></div>}
    </div>
  );

  // ── DETAIL ──
  const Detail = ()=>{const car=getCar(selectedCar);if(!car)return null;const mi=myList.find(m=>m.carId===car.id),ic=compareList.includes(car.id);return(
    <div className="fu">
      <button onClick={()=>nav("search")} style={{background:"none",border:"none",color:T.muted,fontSize:13,cursor:"pointer",fontFamily:T.sans,padding:"16px 0 12px",display:"flex",alignItems:"center",gap:6}}>{"\u2190"} Tilbake</button>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:24,marginBottom:24}}>
        <div style={{height:240,background:`linear-gradient(135deg,${car.color}15,${car.color}05)`,borderRadius:14,display:"flex",alignItems:"center",justifyContent:"center",border:`1px solid ${T.border}`,position:"relative",padding:16,overflow:"hidden"}}><CarImage car={car} w={800}/>{mi&&<div style={{position:"absolute",bottom:12,right:12}}><Badge s={mi.status}/></div>}</div>
        <div style={{display:"flex",flexDirection:"column",justifyContent:"center"}}>
          <div style={{fontSize:11,fontFamily:T.mono,color:T.accent,letterSpacing:2,marginBottom:4}}>{car.brand.toUpperCase()}</div>
          <h2 style={{fontSize:28,fontWeight:600,fontFamily:T.sans,marginBottom:2,color:T.text}}>{car.model}</h2>
          <div style={{fontSize:14,color:T.muted,marginBottom:16}}>{car.variant} {"\u00b7"} {car.year} {"\u00b7"} {car.type}</div>
          <div style={{fontSize:30,fontWeight:500,color:T.accent,fontFamily:T.mono,marginBottom:20}}>{car.price.toLocaleString("nb-NO")} <span style={{fontSize:14,color:T.dim}}>kr</span></div>
          <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
            {!mi?<button onClick={()=>addMy(car.id)} style={{padding:"10px 20px",borderRadius:8,border:"none",background:T.accent,color:T.bg,fontSize:13,fontWeight:500,cursor:"pointer",fontFamily:T.sans}}>{"\u2606"} Legg til i min liste</button>
            :<button onClick={()=>nav("mylist")} style={{padding:"10px 20px",borderRadius:8,border:"none",background:T.greenDim,color:T.green,fontSize:13,fontWeight:500,cursor:"pointer",fontFamily:T.sans}}>{"\u2713"} I min liste</button>}
            <button onClick={()=>toggleComp(car.id)} style={{padding:"10px 20px",borderRadius:8,border:`1px solid ${T.border}`,background:ic?T.accentDim:"transparent",color:ic?T.accent:T.muted,fontSize:13,cursor:"pointer",fontFamily:T.sans}}>{ic?"\u2713 I sammenligning":"\u21c4 Sammenlign"}</button>
          </div>
        </div>
      </div>
      <div style={{fontSize:11,fontFamily:T.mono,color:T.accent,letterSpacing:2,marginBottom:14}}>SPESIFIKASJONER</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(135px,1fr))",gap:10,marginBottom:24}}>
        <StatBox label="EFFEKT" value={car.hp} unit="hk"/><StatBox label="REKKEVIDDE" value={car.range} unit="km" hi/>
        <StatBox label="0-100 KM/T" value={car.acc} unit="sek"/><StatBox label="BATTERI" value={car.battery} unit="kWh"/>
        <StatBox label="LADING 10-80%" value={car.charge} unit="min"/><StatBox label="VEKT" value={car.weight.toLocaleString("nb-NO")} unit="kg"/>
        <StatBox label="BAGASJEROM" value={car.trunk} unit="liter"/><StatBox label="SETER" value={car.seats} unit=""/>
        <StatBox label="DRIVLINJE" value={car.drive} unit=""/><StatBox label="NCAP" value={`${car.ncap} \u2605`} unit=""/>
      </div>
      {mi&&<div className="sci" style={{background:T.card,borderRadius:14,border:`1px solid ${T.border}`,padding:20}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
          <div style={{fontSize:11,fontFamily:T.mono,color:T.accent,letterSpacing:2}}>DINE NOTATER OG VURDERING</div>
          <Badge s={mi.status}/>
        </div>
        <div style={{display:"flex",gap:16,alignItems:"flex-start",marginBottom:16,flexWrap:"wrap"}}>
          <div><div style={{fontSize:11,color:T.dim,marginBottom:6}}>Din vurdering</div><Stars r={mi.rating} onChange={r=>updMy(car.id,{rating:r})} sz={22}/></div>
          <div><div style={{fontSize:11,color:T.dim,marginBottom:6}}>Status</div>
            <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>{["Vurderer","Pr\u00f8vekj\u00f8rt","Bestilt","Eid","Solgt","Avvist"].map(s=><Pill key={s} active={mi.status===s} onClick={()=>updMy(car.id,{status:s})} color={s==="Pr\u00f8vekj\u00f8rt"?T.green:s==="Bestilt"||s==="Eid"?T.cyan:s==="Avvist"?T.red:s==="Solgt"?T.yellow:T.accent}>{s}</Pill>)}</div>
          </div>
        </div>
        <textarea value={mi.notes} onChange={e=>updMy(car.id,{notes:e.target.value})} placeholder="Skriv dine notater her... F\u00f8rsteinntrykk, komfort, teknologi..." rows={4}
          style={{width:"100%",padding:14,background:T.elevated,border:`1px solid ${T.border}`,borderRadius:10,color:T.text,fontSize:13,fontFamily:T.sans,resize:"vertical",lineHeight:1.6,transition:"border-color .2s"}}
          onFocus={e=>e.target.style.borderColor=T.accent+"66"} onBlur={e=>e.target.style.borderColor=T.border}/>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginTop:10}}>
          <div><div style={{fontSize:10,color:T.dim,fontFamily:T.mono,marginBottom:4,letterSpacing:1}}>PR{"\u00d8"}VEKJ{"\u00d8"}RING DATO</div>
            <input type="text" value={mi.testDriveDate} onChange={e=>updMy(car.id,{testDriveDate:e.target.value})} placeholder="f.eks. 14. mars 2026" style={{width:"100%",padding:"9px 12px",background:T.elevated,border:`1px solid ${T.border}`,borderRadius:8,color:T.text,fontSize:13,fontFamily:T.sans}}/></div>
          <div><div style={{fontSize:10,color:T.dim,fontFamily:T.mono,marginBottom:4,letterSpacing:1}}>FORHANDLER</div>
            <input type="text" value={mi.dealer} onChange={e=>updMy(car.id,{dealer:e.target.value})} placeholder="f.eks. Bilia Sk\u00f8yen" style={{width:"100%",padding:"9px 12px",background:T.elevated,border:`1px solid ${T.border}`,borderRadius:8,color:T.text,fontSize:13,fontFamily:T.sans}}/></div>
        </div>
        <div style={{display:"flex",justifyContent:"flex-end",marginTop:14}}>
          <button onClick={()=>rmMy(car.id)} style={{padding:"6px 14px",borderRadius:8,border:`1px solid ${T.border}`,background:"transparent",color:T.red,fontSize:12,fontFamily:T.mono,cursor:"pointer"}}>{"\u2715"} Fjern fra listen</button>
        </div>
      </div>}
    </div>);
  };

  // ── COMPARE ──
  const Compare = ()=>{
    if(!compCars.length) return <div className="fu" style={{textAlign:"center",padding:60}}><div style={{fontSize:44,marginBottom:16}}>{"\u21c4"}</div><div style={{fontSize:18,fontWeight:500,marginBottom:8,color:T.text}}>Ingen biler valgt</div><div style={{fontSize:13,color:T.dim,marginBottom:24}}>G\u00e5 til s\u00f8k og trykk {"\u00ab"}Compare{"\u00bb"} p\u00e5 opptil 4 biler</div><button onClick={()=>nav("search")} style={{padding:"10px 24px",borderRadius:8,border:"none",background:T.accent,color:T.bg,fontSize:13,fontWeight:500,cursor:"pointer",fontFamily:T.sans}}>G\u00e5 til s\u00f8k</button></div>;
    const specs=[{k:"price",l:"Fra-pris",f:v=>`${v.toLocaleString("nb-NO")} kr`,b:"min"},{k:"range",l:"Rekkevidde",f:v=>`${v} km`,b:"max"},{k:"hp",l:"Effekt",f:v=>`${v} hk`,b:"max"},{k:"acc",l:"0-100 km/t",f:v=>`${v} sek`,b:"min"},{k:"battery",l:"Batteri",f:v=>`${v} kWh`,b:"max"},{k:"charge",l:"Lading 10-80%",f:v=>`${v} min`,b:"min"},{k:"trunk",l:"Bagasjerom",f:v=>`${v} L`,b:"max"},{k:"weight",l:"Vekt",f:v=>`${v.toLocaleString("nb-NO")} kg`,b:"min"},{k:"ncap",l:"NCAP",f:v=>`${v} \u2605`,b:"max"},{k:"drive",l:"Drivlinje",f:v=>v,b:null}];
    const best=s=>{if(!s.b)return -1;const v=compCars.map(c=>c[s.k]);return s.b==="min"?v.indexOf(Math.min(...v)):v.indexOf(Math.max(...v));};
    return(<div className="fu">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"20px 0 16px"}}>
        <div><div style={{fontSize:11,fontFamily:T.mono,color:T.accent,letterSpacing:2}}>SAMMENLIGNING</div><div style={{fontSize:18,fontWeight:500,marginTop:4,color:T.text}}>{compCars.length} biler side om side</div></div>
        <div style={{display:"flex",gap:8}}><button onClick={()=>nav("search")} style={{padding:"6px 14px",borderRadius:8,border:`1px solid ${T.border}`,background:"transparent",color:T.muted,fontSize:12,cursor:"pointer",fontFamily:T.mono}}>+ Legg til</button><button onClick={()=>setCompareList([])} style={{padding:"6px 14px",borderRadius:8,border:`1px solid ${T.border}`,background:"transparent",color:T.dim,fontSize:12,cursor:"pointer",fontFamily:T.mono}}>T{"\u00f8"}m</button></div>
      </div>
      <div style={{overflowX:"auto",borderRadius:12,border:`1px solid ${T.border}`}}>
        <table style={{width:"100%",borderCollapse:"collapse",minWidth:480}}>
          <thead><tr><th style={{width:120,padding:14,textAlign:"left",background:T.card,borderBottom:`1px solid ${T.border}`}}></th>
            {compCars.map(car=><th key={car.id} style={{padding:"14px 10px",textAlign:"center",background:T.card,borderBottom:`1px solid ${T.border}`,borderLeft:`1px solid ${T.border}`}}>
              <div style={{width:80,height:50,marginBottom:6,cursor:"pointer"}} onClick={()=>nav("detail",car.id)}><CarImage car={car} w={400}/></div>
              <div style={{fontSize:10,fontFamily:T.mono,color:T.accent,letterSpacing:1}}>{car.brand.toUpperCase()}</div>
              <div style={{fontSize:14,fontWeight:500,cursor:"pointer",color:T.text}} onClick={()=>nav("detail",car.id)}>{car.model}</div>
              <div style={{fontSize:11,color:T.dim,marginBottom:6}}>{car.variant}</div>
              <button onClick={()=>toggleComp(car.id)} style={{padding:"3px 10px",borderRadius:6,border:`1px solid ${T.border}`,background:"transparent",color:T.dim,fontSize:10,fontFamily:T.mono,cursor:"pointer"}}>{"\u2715"}</button>
            </th>)}
          </tr></thead>
          <tbody>{specs.map((s,ri)=>{const bi=best(s);return(
            <tr key={s.k}><td style={{padding:"10px 14px",fontSize:11,color:T.dim,fontFamily:T.mono,letterSpacing:.5,background:ri%2===0?T.elevated:T.card,borderBottom:`1px solid ${T.border}`}}>{s.l}</td>
              {compCars.map((car,i)=><td key={car.id} style={{padding:"10px 14px",textAlign:"center",fontSize:13,background:ri%2===0?T.elevated:T.card,fontWeight:i===bi?500:400,color:i===bi?T.accent:T.text,borderBottom:`1px solid ${T.border}`,borderLeft:`1px solid ${T.border}`}}>{s.f(car[s.k])}{i===bi&&<span style={{marginLeft:4,fontSize:9,color:T.accent}}>{"\u2726"}</span>}</td>)}
            </tr>);})}</tbody>
        </table>
      </div>
    </div>);
  };

  // ── MY LIST ──
  const MyList = ()=>{
    const sf=["Alle","Vurderer","Pr\u00f8vekj\u00f8rt","Bestilt","Eid"];
    const fl=myFilter==="Alle"?myList:myList.filter(m=>m.status===myFilter);
    const st={t:myList.length,td:myList.filter(m=>m.status==="Pr\u00f8vekj\u00f8rt").length,v:myList.filter(m=>m.status==="Vurderer").length};
    return(<div className="fu">
      <div style={{padding:"20px 0 12px"}}>
        <div style={{fontSize:11,fontFamily:T.mono,color:T.accent,letterSpacing:2}}>MIN BILLISTE</div>
        <div style={{fontSize:18,fontWeight:500,marginTop:4,marginBottom:6,color:T.text}}>{st.t} {st.t===1?"bil":"biler"} lagret</div>
        <div style={{display:"flex",gap:12,marginBottom:14}}><span style={{fontSize:12,color:T.dim}}>{st.v} vurderer</span><span style={{fontSize:12,color:T.dim}}>{"\u00b7"}</span><span style={{fontSize:12,color:T.dim}}>{st.td} pr{"\u00f8"}vekj{"\u00f8"}rt</span></div>
        <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>{sf.map(s=><Pill key={s} active={myFilter===s} onClick={()=>setMyFilter(s)} color={s==="Pr\u00f8vekj\u00f8rt"?T.green:s==="Bestilt"||s==="Eid"?T.cyan:undefined}>{s} ({s==="Alle"?myList.length:myList.filter(m=>m.status===s).length})</Pill>)}</div>
      </div>
      {fl.length===0?<div style={{textAlign:"center",padding:50,color:T.dim}}><div style={{fontSize:32,marginBottom:12}}>{"\u2606"}</div><div style={{fontSize:14}}>{myFilter==="Alle"?"Ingen biler enn\u00e5":`Ingen biler med status \u00ab${myFilter}\u00bb`}</div><button onClick={()=>nav("search")} style={{marginTop:12,padding:"8px 18px",borderRadius:8,border:`1px solid ${T.border}`,background:"transparent",color:T.muted,fontSize:12,cursor:"pointer",fontFamily:T.sans}}>G\u00e5 til s\u00f8k</button></div>
      :<div style={{display:"flex",flexDirection:"column",gap:8}}>{fl.map((item,i)=>{const car=getCar(item.carId);if(!car)return null;return(
        <div key={item.carId} className="si" style={{animationDelay:`${i*50}ms`,background:T.card,border:`1px solid ${T.border}`,borderRadius:12,padding:16,transition:"border-color .2s"}}
          onMouseEnter={e=>e.currentTarget.style.borderColor=T.borderStrong} onMouseLeave={e=>e.currentTarget.style.borderColor=T.border}>
          <div style={{display:"flex",alignItems:"center",gap:14,cursor:"pointer"}} onClick={()=>nav("detail",car.id)}>
            <div style={{width:56,height:42,background:`linear-gradient(135deg,${car.color}15,${car.color}05)`,borderRadius:8,overflow:"hidden",flexShrink:0}}><CarImage car={car} angle={23} w={400}/></div>
            <div style={{flex:1,minWidth:0}}>
              <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}><span style={{fontSize:15,fontWeight:500,color:T.text}}>{car.brand} {car.model}</span><span style={{fontSize:12,color:T.dim}}>{car.variant}</span></div>
              <div style={{fontSize:12,color:T.dim,marginTop:2}}>{item.testDriveDate?`Pr\u00f8vekj\u00f8rt ${item.testDriveDate}${item.dealer?` \u00b7 ${item.dealer}`:""}`:item.addedAt?`Lagt til ${item.addedAt}`:item.status}</div>
            </div>
            <div style={{display:"flex",alignItems:"center",gap:10,flexShrink:0}}>{item.rating>0&&<Stars r={item.rating} sz={13}/>}<Badge s={item.status}/></div>
          </div>
          {item.notes&&<div style={{marginTop:10,padding:"10px 12px",background:T.elevated,borderRadius:8,fontSize:12,color:T.muted,lineHeight:1.5,cursor:"pointer"}} onClick={()=>nav("detail",car.id)}>{item.notes.length>120?item.notes.slice(0,120)+"...":item.notes}</div>}
          <div style={{display:"flex",gap:6,marginTop:10,justifyContent:"flex-end"}}>
            <button onClick={e=>{e.stopPropagation();toggleComp(car.id);}} style={{padding:"4px 10px",borderRadius:6,border:`1px solid ${T.border}`,background:compareList.includes(car.id)?T.accentDim:"transparent",color:compareList.includes(car.id)?T.accent:T.dim,fontSize:10,fontFamily:T.mono,cursor:"pointer"}}>{compareList.includes(car.id)?"\u2713 COMPARE":"\u21c4 COMPARE"}</button>
            <button onClick={e=>{e.stopPropagation();nav("detail",car.id);}} style={{padding:"4px 10px",borderRadius:6,border:`1px solid ${T.border}`,background:"transparent",color:T.muted,fontSize:10,fontFamily:T.mono,cursor:"pointer"}}>Rediger {"\u2192"}</button>
            <button onClick={e=>{e.stopPropagation();rmMy(car.id);}} style={{padding:"4px 10px",borderRadius:6,border:`1px solid ${T.border}`,background:"transparent",color:T.red,fontSize:10,fontFamily:T.mono,cursor:"pointer"}}>{"\u2715"}</button>
          </div>
        </div>);})}</div>}
    </div>);
  };

  const ResetModal = ()=><div style={{position:"fixed",top:0,left:0,right:0,bottom:0,zIndex:100,background:"rgba(0,0,0,.7)",display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(4px)"}} onClick={()=>setConfirmReset(false)}>
    <div className="sci" onClick={e=>e.stopPropagation()} style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:14,padding:28,maxWidth:380,width:"90%"}}>
      <div style={{fontSize:16,fontWeight:500,marginBottom:8,color:T.text}}>Tilbakestille all data?</div>
      <div style={{fontSize:13,color:T.muted,lineHeight:1.5,marginBottom:20}}>Dette sletter din billiste, notater, vurderinger og sammenligninger. Du kan ikke angre dette.</div>
      <div style={{display:"flex",gap:10,justifyContent:"flex-end"}}>
        <button onClick={()=>setConfirmReset(false)} style={{padding:"8px 18px",borderRadius:8,border:`1px solid ${T.border}`,background:"transparent",color:T.muted,fontSize:13,cursor:"pointer",fontFamily:T.sans}}>Avbryt</button>
        <button onClick={doReset} style={{padding:"8px 18px",borderRadius:8,border:"none",background:T.red,color:"#fff",fontSize:13,fontWeight:500,cursor:"pointer",fontFamily:T.sans}}>Ja, tilbakestill</button>
      </div>
    </div>
  </div>;

  return(
    <div style={{minHeight:"100vh",background:T.bg,color:T.text,fontFamily:T.sans}}>
      <style>{css}</style>
      <Nav/>
      <div style={{maxWidth:960,margin:"0 auto",padding:"0 20px 80px"}}>
        {view==="search"&&<Search/>}
        {view==="detail"&&<Detail/>}
        {view==="compare"&&<Compare/>}
        {view==="mylist"&&<MyList/>}
      </div>
      {toast&&<Toast msg={toast} onDone={()=>setToast(null)}/>}
      {confirmReset&&<ResetModal/>}
    </div>
  );
}
