import React from "react";
import HauptLayout from "../layouts/HauptLayout";
import { WissenKopf, WissenNavigation, WissenQuiz, HonigRechner, FaktenKarte } from "../layouts/WissenModern";

export default function WissenBienen() {
  return (
    <HauptLayout>
      <div className="wissen-container wissen-modern">
        <WissenKopf thema="Bienen" icon="🐝" titel="Die faszinierende Welt der Bienen" untertitel="Entdeckt das Leben im Bienenvolk, seine Aufgaben und den Rhythmus der Jahreszeiten." />
        <WissenNavigation aktiv="Bienen" />
        <WissenQuiz frage="Wie teilen Bienen ihren Artgenossinnen eine Futterquelle mit?" antworten={["Durch den Schwänzeltanz","Durch Klopfen","Durch Farbwechsel"]} richtig={0} erklaerung="Der Schwänzeltanz vermittelt Informationen über Richtung und Entfernung." />
        <p className="einleitung">
          Die Honigbiene ist eines der faszinierendsten und zugleich wichtigsten
          Lebewesen unserer Erde. Ohne sie gäbe es viele unserer Früchte,
          Gemüse- und Pflanzenarten nicht. Hier sind 20 spannende Fakten rund um
          Haltung, Verhalten und Lebensweise der Bienen.
        </p>

        {/* Abschnitt 1 */}
        <FaktenKarte titel="Allgemeines Verhalten" fakten={["Eine Königin legt bis zu 2.000 Eier pro Tag – mehr als ihr eigenes Körpergewicht.","Arbeiterinnen wechseln im Laufe ihres Lebens die Aufgaben: von Brutpflege bis Sammeln.","Drohnen dienen ausschließlich der Begattung – danach sterben sie.","Bienen kommunizieren über den „Schwänzeltanz“.","Eine Arbeiterin besucht täglich bis zu 2.000 Blüten."]} />

        {/* Abschnitt 2 */}
        <FaktenKarte titel="Jahreszeitliches Verhalten" fakten={["Im Frühling wächst das Volk stark an und sammelt Nektar von Frühblühern.","Im Sommer erreicht das Volk bis zu 50.000 Bienen.","Bei Hitze erzeugen sie durch Flügelfächeln Kühlung.","Im Herbst entstehen langlebige Winterbienen.","Im Winter bildet das Volk eine wärmende Traube im Stock."]} />

        {/* Abschnitt 3 */}
        <FaktenKarte titel="Honig & Nahrung" fakten={["Bienen verwandeln Nektar durch Enzyme und Wasserentzug in Honig.","Für 1 kg Honig müssen 3–5 Millionen Blüten angeflogen werden.","Pollen ist die wichtigste Eiweißquelle der Bienen.","Honig dient als Energievorrat für den Winter."]} />

        {/* Abschnitt 4 */}
        <FaktenKarte titel="Bienenhaltung & Imkerei" fakten={["Ein Bienenstand sollte sonnig, windgeschützt und bienenfreundlich gelegen sein.","Der Imker überwacht Brut, Honigraum und Gesundheit der Bienen regelmäßig.","Die Varroamilbe ist der größte Feind der Honigbiene.","Nach der Honigernte wird eingefüttert, um Vorräte für den Winter zu sichern.","Bienenhaltung unterstützt die Bestäubung vieler Pflanzen und schützt die Umwelt.","Gesunde Bienen sind ein Zeichen für eine intakte Natur."]} />
      </div>
    </HauptLayout>
  );
}
