"use client";

import { useState, useEffect, useRef } from "react";

const CONTRACT_ADDRESS = "0x809D1CE57A1AF6B4ef362450abbC274E1a5A15E0";
const TOKEN_ADDRESS    = "0xc9bAa181BaaAb809CB05b06b59a3Dc32AF6ba33D";
const shortAddr = (a) => (a ? a.slice(0, 6) + "…" + a.slice(-4) : "");

/* ── Hex grid background ─────────────────────────────────────── */
function HexGrid() {
 return (
   <div style={{ position:"fixed", inset:0, zIndex:0, pointerEvents:"none", overflow:"hidden" }}>
     <svg width="100%" height="100%" style={{ opacity:0.07 }}>
       <defs>
         <pattern id="hex" x="0" y="0" width="56" height="48" patternUnits="userSpaceOnUse">
           <polygon points="14,2 42,2 56,24 42,46 14,46 0,24"
             fill="none" stroke="#b044ff" strokeWidth="0.8" />
         </pattern>
       </defs>
       <rect width="100%" height="100%" fill="url(#hex)" />
     </svg>
     <div style={{ position:"absolute", top:"-20%", left:"-10%", width:600, height:600, borderRadius:"50%", background:"radial-gradient(circle, #7b00ff18, transparent 65%)", animation:"blob1 12s ease-in-out infinite" }} />
     <div style={{ position:"absolute", bottom:"-15%", right:"-5%", width:500, height:500, borderRadius:"50%", background:"radial-gradient(circle, #ff006622, transparent 65%)", animation:"blob2 16s ease-in-out infinite" }} />
     <div style={{ position:"absolute", top:"40%", left:"50%", width:400, height:400, borderRadius:"50%", background:"radial-gradient(circle, #00d4ff12, transparent 65%)", animation:"blob3 10s ease-in-out infinite" }} />
     <div style={{ position:"absolute", left:0, right:0, height:2, background:"linear-gradient(90deg, transparent, #b044ff44, transparent)", animation:"scanLine 4s linear infinite" }} />
   </div>
 );
}

/* ── Glitch text ─────────────────────────────────────────────── */
function GlitchText({ text, size = 36, color = "#ff00aa" }) {
 return (
   <div style={{ position:"relative", display:"inline-block" }}>
     <span style={{
       fontFamily:"'Orbitron', sans-serif", fontSize:size,
       fontWeight:900, color, letterSpacing:"0.06em",
       textShadow:`0 0 20px ${color}88, 0 0 40px ${color}44`,
       animation:"glitchMain 6s infinite",
       display:"inline-block",
     }}>{text}</span>
     <span style={{
       position:"absolute", inset:0,
       fontFamily:"'Orbitron', sans-serif", fontSize:size,
       fontWeight:900, color:"#00d4ff", letterSpacing:"0.06em",
       opacity:0, animation:"glitchR 6s infinite",
       clipPath:"polygon(0 20%, 100% 20%, 100% 40%, 0 40%)",
     }}>{text}</span>
     <span style={{
       position:"absolute", inset:0,
       fontFamily:"'Orbitron', sans-serif", fontSize:size,
       fontWeight:900, color:"#ff006a", letterSpacing:"0.06em",
       opacity:0, animation:"glitchB 6s infinite",
       clipPath:"polygon(0 60%, 100% 60%, 100% 80%, 0 80%)",
     }}>{text}</span>
   </div>
 );
}

/* ── Cyber border card ───────────────────────────────────────── */
function CyberCard({ children, style = {}, accent = "#b044ff" }) {
 return (
   <div style={{
     position:"relative",
     background:"rgba(8,0,20,0.85)",
     backdropFilter:"blur(20px)",
     border:`1px solid ${accent}44`,
     borderRadius:4,
     boxShadow:`0 0 0 1px ${accent}11, inset 0 0 60px rgba(0,0,0,0.5), 0 8px 40px rgba(0,0,0,0.6)`,
     ...style,
   }}>
     {[
       { top:0,    left:0,  borderTop:`2px solid ${accent}`, borderLeft:`2px solid ${accent}` },
       { top:0,    right:0, borderTop:`2px solid ${accent}`, borderRight:`2px solid ${accent}` },
       { bottom:0, left:0,  borderBottom:`2px solid ${accent}`, borderLeft:`2px solid ${accent}` },
       { bottom:0, right:0, borderBottom:`2px solid ${accent}`, borderRight:`2px solid ${accent}` },
     ].map((c, i) => (
       <div key={i} style={{ position:"absolute", width:18, height:18, ...c, zIndex:1 }} />
     ))}
     {children}
   </div>
 );
}

/* ── Neon button ─────────────────────────────────────────────── */
function NeonBtn({ children, onClick, disabled, color = "#b044ff", danger, done, loading: isLoading, full }) {
 const c = danger ? "#ff003c" : done ? "#00ff9d" : color;
 return (
   <button
     onClick={onClick}
     disabled={disabled}
     style={{
       width: full ? "100%" : "auto",
       padding:"11px 20px",
       background: done
         ? "rgba(0,255,157,0.08)"
         : `rgba(${danger ? "255,0,60" : "176,68,255"},0.1)`,
       border:`1px solid ${c}${done ? "99" : "66"}`,
       borderRadius:3,
       color: disabled && !isLoading ? `${c}44` : c,
       fontFamily:"'Rajdhani', sans-serif",
       fontSize:14, fontWeight:700, letterSpacing:"0.15em",
       textTransform:"uppercase",
       cursor: disabled ? "not-allowed" : "pointer",
       transition:"all .2s",
       display:"flex", alignItems:"center", justifyContent:"center", gap:8,
       textShadow: disabled ? "none" : `0 0 12px ${c}88`,
       boxShadow: disabled ? "none" : `inset 0 0 20px ${c}08`,
       position:"relative", overflow:"hidden",
     }}
   >
     {!disabled && !done && (
       <div style={{
         position:"absolute", inset:0,
         background:`linear-gradient(90deg, transparent, ${c}08, transparent)`,
         animation:"shimmer 2.5s infinite",
       }} />
     )}
     <span style={{ position:"relative", zIndex:1, display:"flex", alignItems:"center", gap:8 }}>
       {children}
     </span>
   </button>
 );
}

/* ── Alert notifications ─────────────────────────────────────── */
function Alerts({ items }) {
 return (
   <div style={{ position:"fixed", top:20, right:20, display:"flex", flexDirection:"column", gap:8, zIndex:999, maxWidth:300 }}>
     {items.map((a) => {
       const c = a.type==="success" ? "#00ff9d" : a.type==="error" ? "#ff003c" : a.type==="loading" ? "#ffcc00" : "#00d4ff";
       return (
         <div key={a.id} style={{
           background:"rgba(5,0,15,0.95)",
           border:`1px solid ${c}55`,
           borderLeft:`3px solid ${c}`,
           borderRadius:"0 4px 4px 0",
           padding:"10px 16px",
           fontFamily:"'Rajdhani', sans-serif",
           fontSize:13, fontWeight:600, letterSpacing:"0.08em",
           color:c, textShadow:`0 0 10px ${c}66`,
           animation:"alertIn .25s ease",
           boxShadow:`0 4px 20px rgba(0,0,0,0.5), 0 0 16px ${c}22`,
           display:"flex", alignItems:"center", gap:10,
         }}>
           <span style={{ fontSize:15 }}>
             {a.type==="success" ? "⬡" : a.type==="error" ? "⊗" : a.type==="loading" ? "◎" : "◈"}
           </span>
           {a.msg}
         </div>
       );
     })}
   </div>
 );
}

/* ── Main component ──────────────────────────────────────────── */
export default function Home() {
 const [account, setAccount]   = useState("");
 const [amount, setAmount]     = useState("");
 const [approved, setApproved] = useState(false);
 const [staked, setStaked]     = useState(false);
 const [loading, setLoading]   = useState("");
 const [alerts, setAlerts]     = useState([]);
 const [focused, setFocused]   = useState(false);
 const [tick, setTick]         = useState(0);

 useEffect(() => {
   const id = setInterval(() => setTick((t) => t + 1), 1000);
   return () => clearInterval(id);
 }, []);

 const notify = (msg, type = "info") => {
   const id = Date.now();
   setAlerts((p) => [...p, { id, msg, type }]);
   setTimeout(() => setAlerts((p) => p.filter((a) => a.id !== id)), 3500);
 };

 const stepsComplete = (account?1:0) + (approved?1:0) + (staked?1:0);
 const now = new Date();
 const timeStr = [now.getHours(), now.getMinutes(), now.getSeconds()]
   .map((n) => String(n).padStart(2, "0")).join(":");

 // 🔗 Кошелек қосу
 const connect = async () => {
   try {
     if (!window.ethereum) { notify("MetaMask not detected", "error"); return; }
     notify("Initiating handshake...", "loading");
     const accs = await window.ethereum.request({ method:"eth_requestAccounts" });
     setAccount(accs[0]);
     notify("Neural link established", "success");
   } catch(e) { notify(e.message, "error"); }
 };

 // ✅ APPROVE
 const approve = async () => {
   if (!account) { notify("No wallet linked", "error"); return; }
   if (!amount)  { notify("Specify token amount", "error"); return; }
   try {
     setLoading("approve");
     notify("Broadcasting approval...", "loading");
     const { ethers } = await import("ethers");
     const provider = new ethers.BrowserProvider(window.ethereum);
     const signer   = await provider.getSigner();
     const token    = new ethers.Contract(
       TOKEN_ADDRESS,
       ["function approve(address,uint256)"],
       signer
     );
     const tx = await token.approve(CONTRACT_ADDRESS, ethers.parseUnits(amount, 18));
     await tx.wait();
     setApproved(true);
     notify("Approval confirmed", "success");
   } catch(e) { notify(e.message, "error"); }
   finally { setLoading(""); }
 };

 // 🔥 STAKE
 const stake = async () => {
   if (!account)  { notify("No wallet linked", "error"); return; }
   if (!amount)   { notify("Specify token amount", "error"); return; }
   if (!approved) { notify("Run APPROVE first", "error"); return; }
   try {
     setLoading("stake");
     notify("Injecting stake protocol...", "loading");
     const { ethers } = await import("ethers");
     const provider = new ethers.BrowserProvider(window.ethereum);
     const signer   = await provider.getSigner();
     const contract = new ethers.Contract(
       CONTRACT_ADDRESS,
       ["function stake(uint256)"],
       signer
     );
     const tx = await contract.stake(ethers.parseUnits(amount, 18));
     await tx.wait();
     setStaked(true);
     notify("Tokens locked in matrix", "success");
     setAmount("");
   } catch(e) { notify(e.message, "error"); }
   finally { setLoading(""); }
 };

 // 💰 UNSTAKE
 const unstake = async () => {
   if (!account) { notify("No wallet linked", "error"); return; }
   try {
     setLoading("unstake");
     notify("Extracting from matrix...", "loading");
     const { ethers } = await import("ethers");
     const provider = new ethers.BrowserProvider(window.ethereum);
     const signer   = await provider.getSigner();
     const contract = new ethers.Contract(
       CONTRACT_ADDRESS,
       ["function unstake()"],
       signer
     );
     const tx = await contract.unstake();
     await tx.wait();
     setStaked(false);
     setApproved(false);
     notify("Tokens extracted", "success");
   } catch(e) { notify(e.message, "error"); }
   finally { setLoading(""); }
 };

 const Spin = ({ color = "#b044ff" }) => (
   <span style={{
     width:13, height:13,
     border:`2px solid ${color}44`, borderTopColor:color,
     borderRadius:"50%", display:"inline-block",
     animation:"spin .5s linear infinite",
   }} />
 );

 return (
   <>
     <style>{`
       @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@400;500;600;700&display=swap');
       *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
       body { background:#050010; font-family:'Rajdhani',sans-serif; }

       @keyframes blob1    { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(60px,40px) scale(1.1)} }
       @keyframes blob2    { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(-40px,60px) scale(0.9)} }
       @keyframes blob3    { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(-60px,-30px) scale(1.05)} }
       @keyframes scanLine { from{top:-2px} to{top:100vh} }
       @keyframes spin     { to{transform:rotate(360deg)} }
       @keyframes shimmer  { 0%{transform:translateX(-100%)} 100%{transform:translateX(100%)} }
       @keyframes alertIn  { from{opacity:0;transform:translateX(20px)} to{opacity:1;transform:translateX(0)} }
       @keyframes fadeUp   { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
       @keyframes pulse    { 0%,100%{opacity:1} 50%{opacity:0.3} }
       @keyframes glitchMain { 0%,90%,100%{transform:translate(0)} 92%{transform:translate(-2px,1px)} 94%{transform:translate(2px,-1px)} 96%{transform:translate(0)} }
       @keyframes glitchR    { 0%,90%,100%{opacity:0;transform:translate(0)} 92%{opacity:0.7;transform:translate(3px,0)} 94%{opacity:0} }
       @keyframes glitchB    { 0%,90%,100%{opacity:0;transform:translate(0)} 93%{opacity:0.7;transform:translate(-3px,0)} 95%{opacity:0} }
       @keyframes borderGlow { 0%,100%{box-shadow:0 0 8px #b044ff44} 50%{box-shadow:0 0 20px #b044ff88} }

       input[type=number]::-webkit-inner-spin-button { -webkit-appearance:none; }
       input:focus { outline:none; }
       button { cursor:pointer; border:none; }
       button:disabled { cursor:not-allowed; }
       ::-webkit-scrollbar { width:3px; }
       ::-webkit-scrollbar-thumb { background:#b044ff44; }
     `}</style>

     <HexGrid />
     <Alerts items={alerts} />

     <div style={{
       minHeight:"100vh", display:"flex", alignItems:"center",
       justifyContent:"center", padding:"28px 16px",
       position:"relative", zIndex:1,
     }}>
       <div style={{ width:"100%", maxWidth:500, animation:"fadeUp .5s ease both" }}>

         {/* ── Top HUD bar ── */}
         <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24, padding:"0 4px" }}>
           <div>
             <div style={{ fontFamily:"'Orbitron',sans-serif", fontSize:9, color:"#b044ff66", letterSpacing:"0.2em", marginBottom:3 }}>
               // PROTOCOL_ID: STK-7749
             </div>
             <div style={{ display:"flex", alignItems:"baseline", gap:8 }}>
               <GlitchText text="STAKING" size={32} color="#ff00aa" />
               <span style={{ fontFamily:"'Orbitron',sans-serif", fontSize:18, fontWeight:400, color:"#00d4ff", letterSpacing:"0.1em", textShadow:"0 0 16px #00d4ff88" }}>
                 MATRIX
               </span>
             </div>
           </div>
           <div style={{ textAlign:"right" }}>
             <div style={{ fontFamily:"'Orbitron',sans-serif", fontSize:11, color:"#b044ff", letterSpacing:"0.1em", textShadow:"0 0 10px #b044ff88" }}>
               {timeStr}
             </div>
             <div style={{ fontSize:11, color: account?"#00ff9d":"#ff003c", letterSpacing:"0.1em", marginTop:4, display:"flex", alignItems:"center", gap:6, justifyContent:"flex-end" }}>
               <span style={{ width:6, height:6, borderRadius:"50%", background: account?"#00ff9d":"#ff003c", display:"inline-block", animation:"pulse 1.5s infinite", boxShadow: account?"0 0 6px #00ff9d":"0 0 6px #ff003c" }} />
               {account ? "ONLINE" : "OFFLINE"}
             </div>
           </div>
         </div>

         {/* ── Status bar ── */}
         <CyberCard style={{ padding:"12px 20px", marginBottom:14 }} accent="#00d4ff">
           <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
             <div style={{ display:"flex", gap:28 }}>
               {[
                 { label:"APY",   val:"12.4%",  c:"#ff00aa" },
                 { label:"TVL",   val:"$1.24M", c:"#b044ff" },
                 { label:"NODES", val:"3,241",  c:"#00d4ff" },
               ].map(({ label, val, c }) => (
                 <div key={label}>
                   <div style={{ fontSize:9, color:"#ffffff33", letterSpacing:"0.15em", marginBottom:2 }}>{label}</div>
                   <div style={{ fontFamily:"'Orbitron',sans-serif", fontSize:14, color:c, textShadow:`0 0 10px ${c}88` }}>{val}</div>
                 </div>
               ))}
             </div>
             <div style={{ display:"flex", gap:6 }}>
               {[0,1,2].map((i) => (
                 <div key={i} style={{
                   width:28, height:6, borderRadius:2,
                   background: i < stepsComplete ? "linear-gradient(90deg,#ff00aa,#b044ff)" : "rgba(255,255,255,0.06)",
                   boxShadow: i < stepsComplete ? "0 0 8px #ff00aa88" : "none",
                   transition:"all .4s",
                 }} />
               ))}
             </div>
           </div>
         </CyberCard>

         {/* ── Main card ── */}
         <CyberCard style={{ padding:28 }} accent="#b044ff">

           {/* Wallet */}
           <div style={{ marginBottom:24 }}>
             <div style={{ fontSize:10, color:"#b044ff88", letterSpacing:"0.2em", marginBottom:8 }}>// NEURAL_LINK</div>
             <NeonBtn onClick={connect} disabled={!!account} color={account?"#00ff9d":"#b044ff"} done={!!account} full>
               {account
                 ? <><span style={{fontSize:11}}>⬡</span> {shortAddr(account)} — LINKED</>
                 : <><span style={{fontSize:11}}>◈</span> CONNECT WALLET</>}
             </NeonBtn>
           </div>

           {/* Divider */}
           <div style={{ height:1, background:"linear-gradient(90deg,transparent,#b044ff33,transparent)", marginBottom:24 }} />

           {/* Amount input */}
           <div style={{ marginBottom:24 }}>
             <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
               <span style={{ fontSize:10, color:"#b044ff88", letterSpacing:"0.2em" }}>// TOKEN_AMOUNT</span>
               {amount && (
                 <span style={{ fontSize:11, color:"#ff00aa", letterSpacing:"0.08em" }}>
                   YLD: +{(parseFloat(amount||0) * 12.4 / 100).toFixed(2)} TKN/yr
                 </span>
               )}
             </div>
             <div style={{
               display:"flex", alignItems:"center",
               background: focused ? "rgba(176,68,255,0.08)" : "rgba(176,68,255,0.03)",
               border:`1px solid ${focused ? "#b044ff88" : "#b044ff22"}`,
               borderRadius:3,
               boxShadow: focused ? "0 0 0 2px #b044ff22, 0 0 20px #b044ff11" : "none",
               transition:"all .2s",
               animation: focused ? "borderGlow 2s infinite" : "none",
             }}>
               <span style={{ padding:"0 12px", color:"#b044ff66", fontSize:16, fontFamily:"'Orbitron',sans-serif" }}>{">"}</span>
               <input
                 type="number"
                 placeholder="0.000"
                 value={amount}
                 onChange={(e) => setAmount(e.target.value)}
                 onFocus={() => setFocused(true)}
                 onBlur={() => setFocused(false)}
                 style={{
                   flex:1, background:"transparent", border:"none",
                   padding:"13px 0", fontSize:20,
                   fontFamily:"'Orbitron',sans-serif", fontWeight:700,
                   color:"#e8b4ff", caretColor:"#ff00aa",
                   textShadow: amount ? "0 0 12px #b044ff66" : "none",
                 }}
               />
               <span style={{ padding:"0 14px", fontSize:11, color:"#b044ff66", letterSpacing:"0.15em" }}>TKN</span>
             </div>
           </div>

           {/* Step labels */}
           <div style={{ display:"flex", gap:8, marginBottom:10 }}>
             {["01 · APPROVE","02 · STAKE","03 · UNSTAKE"].map((s, i) => (
               <div key={i} style={{
                 flex:1, textAlign:"center", fontSize:9,
                 color: i < stepsComplete ? "#ff00aa" : "#ffffff22",
                 letterSpacing:"0.1em",
                 borderBottom:`1px solid ${i < stepsComplete ? "#ff00aa44" : "#ffffff0a"}`,
                 paddingBottom:6, transition:"color .3s",
               }}>{s}</div>
             ))}
           </div>

           {/* Buttons */}
           <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
             <NeonBtn onClick={approve} disabled={!!loading||approved} done={approved} loading={loading==="approve"} color="#b044ff" full>
               {loading==="approve" ? <><Spin /> PROCESSING</> : approved ? <><span>⬡</span> APPROVED</> : <><span>◈</span> APPROVE</>}
             </NeonBtn>

             <NeonBtn onClick={stake} disabled={!!loading||!approved||staked} done={staked} loading={loading==="stake"} color="#ff00aa" full>
               {loading==="stake" ? <><Spin color="#ff00aa" /> PROCESSING</> : staked ? <><span>⬡</span> STAKED</> : <><span>◈</span> STAKE TOKENS</>}
             </NeonBtn>

             <NeonBtn onClick={unstake} disabled={!!loading||!staked} loading={loading==="unstake"} danger full>
               {loading==="unstake" ? <><Spin color="#ff003c" /> EXTRACTING</> : <><span>⊗</span> UNSTAKE ALL</>}
             </NeonBtn>
           </div>
         </CyberCard>

         {/* Footer */}
         <div style={{ marginTop:14, display:"flex", justifyContent:"space-between", padding:"0 4px" }}>
           <span style={{ fontSize:9, color:"#ffffff14", fontFamily:"'Orbitron',sans-serif", letterSpacing:"0.1em" }}>
             {CONTRACT_ADDRESS.slice(0,10)}…{CONTRACT_ADDRESS.slice(-6)}
           </span>
           <span style={{ fontSize:9, color:"#b044ff44", letterSpacing:"0.15em" }}>
             NON-CUSTODIAL · v5.0.1
           </span>
         </div>

       </div>
     </div>
   </>
 );
}