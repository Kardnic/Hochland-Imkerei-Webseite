import React from "react";
import HauptLayout from "../layouts/HauptLayout";
import { WissenKopf, WissenNavigation, WissenQuiz, HonigRechner, FaktenKarte } from "../layouts/WissenModern";

export default function WissenHonig() {
  return (
    <HauptLayout>
      <div className="wissen-container wissen-modern">
        <WissenKopf thema="Honig" icon="🍯" titel="Vom Nektar zum Honig" untertitel="Entdeckt, wie Honig entsteht, warum jede Sorte anders schmeckt und wie ihr ihn richtig lagert." />
        <WissenNavigation aktiv="Honig" />
        <HonigRechner />

        <p className="einleitung">
          Honig ist eines der ältesten und natürlichsten Lebensmittel der Welt.
          Seit Jahrtausenden schätzen Menschen seinen süßen Geschmack und seine
          gesundheitsfördernden Eigenschaften. Hier erfährst du 20 spannende
          Fakten über die Entstehung, Vielfalt und Besonderheiten des Honigs.
        </p>

        <FaktenKarte titel="Entstehung und Verarbeitung" fakten={["Honig entsteht, wenn Bienen Nektar oder Honigtau sammeln und ihn durch Enzyme und Wasserentzug im Bienenstock umwandeln.","Der Wassergehalt eines reifen Honigs liegt bei etwa 16–18 %. Dadurch ist er lange haltbar.","Bienen lagern den Honig in sechseckigen Waben, die aus Wachs bestehen – eine perfekte Konstruktion für maximale Stabilität bei minimalem Materialverbrauch.","Imker schleudern den Honig nach der Ernte aus den verdeckelten Waben. Danach wird er gesiebt, gerührt und in Gläser abgefüllt.","Bei zu hoher Luftfeuchtigkeit kann Honig gären – deshalb wird er erst geschleudert, wenn er ausreichend „reif“ ist."]} />

        <FaktenKarte titel="Sorten und Geschmacksvielfalt" fakten={["Die Farbe des Honigs reicht von fast farblos (z. B. Akazienhonig) bis dunkelbraun (z. B. Waldhonig).","Der Geschmack hängt von der Pflanzenart ab, deren Nektar gesammelt wurde – jeder Honig ist einzigartig.","Blütenhonige stammen aus Blütennektar, während Waldhonige aus dem Honigtau von Blattläusen oder anderen Insekten gewonnen werden.","Sortenhonig (z. B. Lindenhonig, Rapshonig) darf nur so heißen, wenn der überwiegende Teil aus einer bestimmten Tracht stammt.","Rapshonig kristallisiert besonders schnell und fein, während Akazienhonig sehr lange flüssig bleibt."]} />

        <FaktenKarte titel="Gesundheit und Inhaltsstoffe" fakten={["Honig enthält rund 200 verschiedene Inhaltsstoffe – darunter Enzyme, Aminosäuren, Mineralstoffe, Vitamine und Antioxidantien.","Die Enzyme im Honig stammen aus den Speicheldrüsen der Bienen und machen ihn zu einem biologisch aktiven Produkt.","Honig wirkt leicht antibakteriell, entzündungshemmend und kann bei Halsschmerzen und Husten lindernd wirken.","Echter Honig ist ein Naturprodukt – er enthält keine Konservierungsstoffe oder Zusatzstoffe.","Wird Honig über 40 °C erwärmt, gehen viele Enzyme und Nährstoffe verloren."]} />

        <FaktenKarte titel="Lagerung, Verwendung und Nachhaltigkeit" fakten={["Honig sollte kühl, trocken und lichtgeschützt gelagert werden – ideal sind Temperaturen zwischen 10 und 18 °C.","Honig zieht Feuchtigkeit an (hygroskopisch) – daher immer gut verschließen.","Wenn Honig kristallisiert, ist das kein Qualitätsmangel – durch Erwärmen im Wasserbad (max. 40 °C) wird er wieder flüssig.","Honig eignet sich nicht nur zum Süßen, sondern auch zum Kochen und Backen. Besonders aromatisch in Dressings und Marinaden!","Regionaler Honig unterstützt lokale Imkereien, kurze Transportwege und nachhaltige Bestäubung in der Region."]} />
      </div>
    </HauptLayout>
  );
}
