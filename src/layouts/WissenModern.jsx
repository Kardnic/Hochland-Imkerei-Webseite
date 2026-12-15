import React, { useState, useEffect } from "react";
import "./WissenModern.css";

export function WissenKopf({ thema, icon, titel, untertitel }) {
  return <header className="wissen-hero"><div className="wissen-eyebrow">WISSENSWELT · {thema}</div><div className="wissen-symbol" aria-hidden="true">{icon}</div><h1>{titel}</h1><p>{untertitel}</p></header>;
}
export function WissenNavigation({ aktiv }) {
  return <nav className="wissen-tabs" aria-label="Wissensthemen">{[["Bienen","🐝"],["Honig","🍯"],["Wachs","⬡"]].map(([name,icon])=><a key={name} href={"/wissen_"+name} aria-current={aktiv===name?"page":undefined}>{icon} {name}</a>)}</nav>;
}
export function WissenQuiz({ frage, antworten, richtig, erklaerung }) {
  const [wahl,setWahl]=useState(null);
  return <section className="wissen-quiz"><div className="wissen-eyebrow">KLEINES WISSENSQUIZ</div><h2>{frage}</h2><div className="wissen-antworten">{antworten.map((a,i)=><button type="button" key={a} aria-pressed={wahl===i} onClick={()=>setWahl(i)}>{a}</button>)}</div><div aria-live="polite">{wahl!==null&&<p><strong>{wahl===richtig?"Richtig!":"Noch nicht ganz!"}</strong> {wahl===richtig?erklaerung:"Versuch es noch einmal."}</p>}</div></section>;
}
export function HonigRechner(){
 const [gramm,setGramm]=useState(500);
 return <section className="wissen-quiz"><div className="wissen-eyebrow">KLEINES RECHENEXPERIMENT</div><h2>Wie viele Blüten stecken im Honigglas?</h2><label htmlFor="honigmenge">Honigmenge: <strong>{gramm} g</strong></label><input id="honigmenge" type="range" min="100" max="1000" step="50" value={gramm} onChange={e=>setGramm(Number(e.target.value))}/><div className="wissen-zahl">{(gramm*3000).toLocaleString("de-DE")} – {(gramm*5000).toLocaleString("de-DE")}</div><p>Blütenbesuche, grob geschätzt anhand von 3–5 Millionen Besuchen pro Kilogramm. Die tatsächliche Zahl hängt von der Tracht ab.</p></section>;
}

export function FaktenKarte({ titel, fakten }) {
  const [index, setIndex] = useState(0);
  const [pause, setPause] = useState(false);
  useEffect(() => {
    if (pause || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setIndex(i => (i + 1) % fakten.length), 7000);
    return () => clearInterval(timer);
  }, [pause, fakten.length, index]);
  return <section className="fakten-karte">
    <h2>{titel}</h2>
    <div className="fakten-text" key={index}>{fakten[index]}</div>
    <div className="fakten-fortschritt" aria-hidden="true"><span key={`${index}-${pause}`} style={{animationPlayState:pause?"paused":"running"}} /></div>
    <div className="fakten-steuerung">
      <button type="button" aria-label="Vorheriger Fakt" onClick={()=>setIndex(i=>(i+fakten.length-1)%fakten.length)}>‹</button>
      <span>{index+1} / {fakten.length}</span>
      <button type="button" onClick={()=>setPause(p=>!p)}>{pause?"Weiter":"Pause"}</button>
      <button type="button" aria-label="Nächster Fakt" onClick={()=>setIndex(i=>(i+1)%fakten.length)}>›</button>
    </div>
  </section>;
}
