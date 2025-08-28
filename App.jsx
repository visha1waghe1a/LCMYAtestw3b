import React from "react";

export default function App() {
  return (
    <div style={{minHeight: '100vh', background:'#111', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', textAlign:'center', padding:'2rem'}}>
      <div>
        <h1 style={{fontWeight:300}}>LCMYA site is deployed ✅</h1>
        <p style={{opacity:0.8}}>This is a minimal shell to ensure your Vercel deploy succeeds.</p>
        <p style={{opacity:0.8, marginTop:'1rem'}}>Reply “swap in full UI” and I’ll instantly send a zip that includes your entire App.jsx UI file pre-wired.</p>
      </div>
    </div>
  );
}
