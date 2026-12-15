import React, { useState } from "react";
import HauptLayout from "../layouts/HauptLayout";
import { WissenKopf, WissenNavigation, WissenQuiz, HonigRechner } from "../layouts/WissenModern";

export default function WissenWachs() {
    const [fullscreenSrc, setFullscreenSrc] = useState(null);
  return (
    <HauptLayout>
      <div className="wissen-container wissen-modern">
        <WissenKopf thema="Wachs" icon="⬡" titel="Unser eigener Wachskreislauf" untertitel="Vom alten Wabenbau zur neuen Mittelwand – ein Einblick in unsere eigene Wachsverarbeitung." />
        <WissenNavigation aktiv="Wachs" />
        <WissenQuiz frage="Was entsteht aus unserem aufbereiteten Bienenwachs?" antworten={["Neue Mittelwände","Honig","Pollen"]} richtig={0} erklaerung="Wir geben unser eigenes Wachs als neue Mittelwände an die Bienenvölker zurück." />
        <section className="wachs-schritt"><h2>01 · Altwachs einschmelzen und reinigen</h2>
            <p>
            Von Anfang an haben wir uns entschlossen, unser eigenes Bienenwachs wieder unseren Bienenvölkern zurückzugeben, da es uns wichtig war, unverfälschtes Bienenwachs zu haben. 
            </p>
            <p>
            Alte und schlecht ausgebaute Waben werden in einem Kessel, indem Wasserdampf erzeugt wird, eingeschmolzen.
            </p>
            <p>
            Das dadurch gewonnene Wachs wird anschließend noch einmal auf 130 Grad Celsius für ca. 30 Minuten erhitzt, bevor es sich dann bei ca. 80 Grad Celsius über 6 Stunden langsam abkühlen kann.   
            </p>
            <p>
            Bis dahin hat der im Wachs verbliebene Schmutz Zeit, sich auf dem Boden abzusetzen.  
            </p>
            <p>
            Über einen Hahn, der sich ca. 5cm oberhalb des Bodens befindet, wird dann das Wachs in kleine viereckige Silikonformen gefüllt, die nach der Abkühlung einen kleinen Wachsballen von ca. 1kg ergeben.
            </p>
            <button type="button" className="wachs-foto" aria-label="Wachs Block vergrößern" onClick={() => setFullscreenSrc("/Bilder/Wachs1.jpg")}><img src="/Bilder/Wachs1.jpg" alt="Wachs Block" loading="lazy" /></button>
            
        </section>
        <section className="wachs-schritt"><h2>02 · Wachs für die Mittelwandpresse vorbereiten</h2>
            <p>So bearbeitetes Bienenwachs kann nun zur Herstellung von neuen Mittelwänden (Wachsplatten mit vorgegebener Wabenprägung) verwendet werden.
            </p>
            <p>
            Diese Wachsblöcke werden nun wieder eingeschmolzen, so dass das flüssige Wachs in eine Mittelwandpresse eingefüllt werden kann.
            </p>
            <button type="button" className="wachs-foto" aria-label="Wachs flüssig vergrößern" onClick={() => setFullscreenSrc("/Bilder/Wachs2.jpg")}><img src="/Bilder/Wachs2.jpg" alt="Wachs flüssig" loading="lazy" /></button>
            <button type="button" className="wachs-foto" aria-label="Wachs Form vergrößern" onClick={() => setFullscreenSrc("/Bilder/Wachs3.jpg")}><img src="/Bilder/Wachs3.jpg" alt="Wachs Form" loading="lazy" /></button>
            <button type="button" className="wachs-foto" aria-label="Wachs Rohform vergrößern" onClick={() => setFullscreenSrc("/Bilder/Wachs4.jpg")}><img src="/Bilder/Wachs4.jpg" alt="Wachs Rohform" loading="lazy" /></button>
            
            
            
        </section>
        <section className="wachs-schritt"><h2>03 · Neue Mittelwände gießen und zuschneiden</h2>
            <p>
            Die Mittelwandpresse wird nun für ca. einer Minute geschlossen, damit das Wachs soweit erkaltet, dass die Gießform wieder geöffnet werden kann.
            </p>
            <button type="button" className="wachs-foto" aria-label="Wachs in Presse vergrößern" onClick={() => setFullscreenSrc("/Bilder/Wachs5.jpg")}><img src="/Bilder/Wachs5.jpg" alt="Wachs in Presse" loading="lazy" /></button>
            
            <p>
            Nun wird die Wachsplatte herausgenommen und mittels einer Schablone in das benötigte Maß geschnitten.   
            </p>
            <button type="button" className="wachs-foto" aria-label="Wachs geschnitten vergrößern" onClick={() => setFullscreenSrc("/Bilder/Wachs6.jpg")}><img src="/Bilder/Wachs6.jpg" alt="Wachs geschnitten" loading="lazy" /></button>
            
            <p>
            So entstehen Stück für Stück neue Mittelwände, aus dem Wachs unserer eigenen Bienen.   
            </p>
            <button type="button" className="wachs-foto" aria-label="Wachs Mittelwände vergrößern" onClick={() => setFullscreenSrc("/Bilder/Wachs7.jpg")}><img src="/Bilder/Wachs7.jpg" alt="Wachs Mittelwände" loading="lazy" /></button>
            
        </section>
      </div>
      {fullscreenSrc && (
          <div className="fullscreen-overlay" onClick={() => setFullscreenSrc(null)}>
            <span className="close-button">&times;</span>
            <img src={fullscreenSrc} alt="Vollbild" className="fullscreen-image" />
          </div>
        )}
    </HauptLayout>
  );
}
