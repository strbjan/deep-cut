# DEEP CUT

[Jetzt spielen](https://deepcut.jnstbr.com/) · [Katalogdokumentation](docs/catalog-volume-two.md)

Ein Hip-Hop-Quiz im U-Boot. Je seltener dein gültiger Pick, desto mehr Punkte bekommst du und desto tiefer tauchst du. Das Spiel läuft im Browser, auf Deutsch oder Englisch und ohne Konto.

## So läuft ein Tauchgang

- Wähle **6 oder 10 Runden** und **Mix** oder **Nische**.
- Gib je nach Prompt ein Album, einen Track, einen Act oder einen Producer ein. Finde einen ungewöhnlichen Treffer oder überspringe eine Frage.
- Ein Punkt entspricht **10 Metern**. Ein Tipp begrenzt die Runde auf 60 Punkte. Die Seltenheit ist kuratiert und basiert nicht auf einer Live-Spielerstatistik.
- Je nach Frage kann ein Online-Abgleich mit Wikidata weitere Antworten prüfen. Das ist keine Garantie für vollständige Katalogabdeckung. Der lokale Fragen- und Antwortkatalog ist ohne diese Abfrage spielbar.
- Am Ende kannst du das Ergebnis kopieren. Der Beat ist optional.

## Lokal starten und testen

Statische Seite aus HTML, CSS und JavaScript-Modulen. Kein Paket-Install oder Build nötig:

```sh
python3 -m http.server 8000
```

Öffne [http://localhost:8000](http://localhost:8000). Die Tests laufen mit Node.js:

```sh
for check in tests/*-checks.mjs; do node "$check" || exit; done
```

Die Tests prüfen unter anderem Fragenrotation, Antwortabgleich, Übersetzungen, Sound und die Animationen des Tauchgangs.
