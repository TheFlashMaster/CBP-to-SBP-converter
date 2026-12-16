# CBP → Satisfactory Blueprint

Wandelt `.cbp`(Megaprint)-Dateien vom Satisfactory-Calculator in spielbare Satisfactory-Blueprints (`.sbp` + `.sbpcfg`) um.
Alles läuft lokal im Browser, es wird nichts hochgeladen.

**Web-Tool:** https://theflashmaster.github.io/CBP-to-SBP-converter/

## Funktionen

- `.cbp` → `.sbp` / `.sbpcfg` (Spielversion 1.2)
- Entfernt Gebäude, die in Blueprints nicht erlaubt sind (Miner, Pumpen, Fracking, Geothermie, HUB, Space Elevator, Drohnen)
- Optional: Schienen/Züge und Blueprint-Proxys mitnehmen (experimentell)
- Optional: **Spielstand (`.sav`) hochladen** und nicht freigeschaltete Förderbänder, Lifts und Rohrleitungen automatisch herabstufen (z. B. Mk6 → Mk5)

## Ablage im Spiel

`%LOCALAPPDATA%\FactoryGame\Saved\SaveGames\blueprints\<Spielstandname>\`
Beide Dateien (`.sbp` und `.sbpcfg`) mit gleichem Namen hineinlegen.

## Kommandozeile

```
node cbp2sbp.js Eingabe.cbp [Ausgabename] [--keep-rail] [--keep-proxy] [--keep-miner] [--save world.sav]
```

## Selbst bauen

```
npm install
npm run build
```

Erzeugt `index.html` (das komplette Web-Tool in einer Datei) und `cbp2sbp.js`.

## Hinweise

- Die Blueprints sind nur eingeschränkt im Spiel getestet. Sehr große Blueprints (größer als ein Mk.3-Designer, 48 m) sind möglich,
  lassen sich aber nicht im Designer bearbeiten.
- Rezepte-Kosten im Header kommen aus Daten von Version 1.0 plus Nachträgen, einzelne Gebäude können fehlen.
- Inoffiziell, nicht mit Coffee Stain Studios verbunden.

Lizenz: MIT. Drittanbieter: siehe `THIRD_PARTY_NOTICES.md`.
