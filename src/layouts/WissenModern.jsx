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
  const [wechsel, setWechsel] = useState(0);
  const move = direction => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIndex(i => (i + direction + fakten.length) % fakten.length);
    } else {
      setWechsel(direction);
    }
  };
  useEffect(() => {
    if (pause || wechsel || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setWechsel(1), 7000);
    return () => clearTimeout(timer);
  }, [pause, wechsel, index]);
  useEffect(() => {
    if (!wechsel) return;
    const timer = setTimeout(() => {
      setIndex(i => (i + wechsel + fakten.length) % fakten.length);
      setWechsel(0);
    }, 350);
    return () => clearTimeout(timer);
  }, [wechsel, fakten.length]);
  return <section className="fakten-karte">
    <h2>{titel}</h2>
    <div className={`fakten-text${wechsel ? " fakten-ausblenden" : ""}`} key={index}>{fakten[index]}</div>
    <div className="fakten-steuerung">
      <button type="button" aria-label="Vorheriger Fakt" disabled={!!wechsel} onClick={()=>move(-1)}>‹</button>
      <span>{index+1} / {fakten.length}</span>
      <button type="button" onClick={()=>setPause(p=>!p)}>{pause?"Weiter":"Pause"}</button>
      <button type="button" aria-label="Nächster Fakt" disabled={!!wechsel} onClick={()=>move(1)}>›</button>
    </div>
  </section>;
}
