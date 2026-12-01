---
title: "MiniMax H3 Bild-zu-Video (2026): Eigene KI-Bilder animieren, mit Ton"
description: "So animierst du eigene Bilder mit MiniMax H3 in ComfyUI: Startbild, Prompt-Rezept, Start- und Endbild. Getestet auf der RTX 3060: 4 Minuten pro Clip mit Ton."
topic: "KI-TOOLS"
level: "INTERMEDIATE"
readTime: "10 MIN"
image: "/images/minimax-h3-bild-zu-video/hero.webp"
date: 2026-12-01
---

![MiniMax H3 Bild-zu-Video: eigene KI-Bilder animieren, mit Ton](/images/minimax-h3-bild-zu-video/hero.webp)

Text-zu-Video erfindet jedes Mal eine neue Szene. **Mit Bild-zu-Video gibst du MiniMax H3 dein eigenes Bild vor, und es erweckt genau dieses Motiv zum Leben, samt passendem Ton.** Wir haben zwei unserer Poster animiert, eines in Aquarell, eines im Bilderbuch-Stil. Der Stil blieb in beiden Fällen erhalten, jeder Clip dauerte 4 Minuten auf einer RTX 3060.

> 📌 **Stand: 30. November 2026** · ComfyUI 0.46.0 · Template „MiniMax H3: Image to Video“ · RTX 3060 12 GB · 32 GB RAM · Turbo-LoRA (8 Schritte)

**Was dich erwartet:**
- Was du gegenüber Teil 1 zusätzlich brauchst (fast nichts)
- Startbild richtig vorbereiten, auch im Hochformat für Reels
- Das Prompt-Rezept, mit dem der Stil deines Bildes erhalten bleibt
- Start- und Endbild: H3 als Übergang zwischen zwei Bildern
- Messwerte für 480p und 768p

---

## Voraussetzungen

Du brauchst die Installation aus Teil 1: [MiniMax H3 lokal einrichten](/article/minimax-h3-lokal-rtx-3060) oder [MiniMax H3 auf RunPod](/article/minimax-h3-runpod). **Bild-zu-Video nutzt exakt dieselben fünf Modelldateien.** Neu ist nur ein Knoten, der dein Bild lädt.

## Schritt 1: Startbild vorbereiten

H3 übernimmt Format und Bildaufbau deines Startbilds. Bring es vorher auf eine passende Größe:

| Format | Größe (480p-Klasse) | Größe (768p-Klasse) | Einsatz |
|---|---|---|---|
| Hochformat 2:3 | 512×768 | 768×1152 | Reels, Pinterest, Poster |
| Querformat 16:9 | 864×480 | 1344×768 | YouTube, Blog |
| Quadrat | 640×640 | 768×768 | Feed-Posts |

💡 **Tipp:** Beide Seiten müssen durch 32 teilbar sein. Skaliere das Bild vorher genau auf diese Größe, dann passt das Video exakt zu deinem Motiv.

🔑 **Merke:** Ein Startbild im Hochformat liefert das Reel-Format gleich mit. Für Instagram oder Pinterest musst du danach nichts mehr zuschneiden.

## Schritt 2: Template laden

1. In ComfyUI links **Templates** öffnen.
2. **MiniMax H3 Image** suchen und **„MiniMax H3: Image to Video“** wählen.
3. Im Knoten **Load Image** auf **choose file to upload** klicken und dein Bild wählen.
4. Im **Resolution Selector** das Seitenverhältnis passend zum Bild wählen, bei einem Hochformat-Poster **„2:3 (Portrait Photo)“**. `megapixels` 0.40 ergibt 512×768.
5. Im Hauptknoten `turbo_mode` auf **true** stellen und den Beispiel-Prompt durch deinen eigenen ersetzen.

![MiniMax-H3-Bild-zu-Video-Template mit geladenem Startbild und turbo_mode true](/images/minimax-h3-bild-zu-video/06_template_startbild.webp)

⚠️ **Achtung:** Das Template steht ab Werk auf **1:1 (Square)** und `turbo_mode` **false**. Passt das Seitenverhältnis nicht zum Bild, passt auch das Video nicht zu deinem Motiv.

## Schritt 3: Das Prompt-Rezept

Der wichtigste Unterschied zu Text-zu-Video: **Du beschreibst nicht das Bild, sondern was darin passiert.** Das Template zeigt die Formel, wir haben sie auf vier Bausteine verdichtet:

| Baustein | Beispiel |
|---|---|
| 1. Stil festnageln | „keeping the exact painterly watercolor style, colors and composition of image 1“ |
| 2. Startpunkt | „The scene opens exactly on image 1.“ |
| 3. Bewegung | „The crane slowly spreads its wings and lifts off …“ |
| 4. Ton | „Audio: soft wind, crystal chimes, a quiet choir …“ |

Das Bild sprichst du im Prompt als `<Picture 1>` an. Unser vollständiger Prompt für den Kranich:

```
Ethereal painted fantasy film. The woman and the crystalline white crane from <Picture 1> in their original scene, keeping the exact painterly watercolor style, colors and composition of image 1. The scene opens exactly on image 1. The crane slowly spreads its translucent iridescent wings and lifts off from her shoulder in a graceful wingbeat, scattering glittering prism shards that drift through the air. Her long silver hair and flowing robe ripple softly in the wind; she calmly turns her head to follow the crane. Her face stays calm and consistent. Slow gentle camera push-in.

Audio: soft wind, delicate glassy wing flutters and crystal chimes as the shards scatter, a quiet ethereal choir and harp melody underneath.

No text, subtitles, logos or watermarks.
```

🔑 **Merke:** Gesichter sind die heikelste Stelle bei Bild-zu-Video. Der Satz „Her face stays calm and consistent“ und eine ruhige Bewegung halten sie stabil, in unserem Test blieb das Gesicht in allen Frames erkennbar dasselbe.

## Ergebnis 1: Aquarell-Poster

![Links das Startbild, rechts vier Frames: Der Kranich hebt ab (512×768)](/images/minimax-h3-bild-zu-video/01_kranich_480p.webp)

Der Kranich breitet die Flügel aus und fliegt davon, Haar und Kristallsplitter wehen mit. Der Aquarell-Look des Posters bleibt in jedem Frame erhalten.

In 768×1152 (13,2 Minuten) wird es noch eindrucksvoller: Der Kranich fliegt über sie hinweg, sie hebt den Blick und schaut ihm nach.

![Vier Frames in 768×1152: Der Kranich fliegt über sie hinweg](/images/minimax-h3-bild-zu-video/04_kranich_768p.webp)

## Ergebnis 2: Bilderbuch-Illustration

![Links das Startbild, rechts vier Frames: Lachen, Käse anschneiden, Brot greifen](/images/minimax-h3-bild-zu-video/02_kaesetisch_480p.webp)

Prompt-Kern: beide lachen, er schneidet den Käse an, sie greift nach dem Brot. Ton: Lachen, Messer, Vögel, Fidel. H3 setzt alles um. Ein Schwachpunkt: Kleine Details wie die Beeren flackern für einige Frames.

## Start- und Endbild: Übergang zwischen zwei Bildern

Verbinde ein zweites **Load Image** mit dem Eingang `last_frame`. H3 erzeugt dann die Bewegung **zwischen** beiden Bildern. Wir haben zwei Poster derselben Serie verbunden: Der Kranich zerfällt in Splitter, die sich in Schmetterlinge verwandeln.

![Startbild und Endbild: Kranich und Schmetterlinge aus derselben Poster-Serie](/images/minimax-h3-bild-zu-video/05_start_und_endbild.webp)

![Vier Frames des Übergangs: Der Kranich zerfällt in Splitter, daraus werden Schmetterlinge](/images/minimax-h3-bild-zu-video/03_uebergang_kranich_schmetterlinge.webp)

Im Prompt beschreibst du die Verwandlung und das Ziel: „… until it ends exactly on image 2.“ Mit 4,3 Minuten kostet der Übergang kaum mehr als ein normaler Clip.

## Messwerte

| Test | Größe | Zeit (RTX 3060) |
|---|---|---|
| Kranich | 512×768 | **4,0 min** |
| Käsetisch | 512×768 | 4,0 min |
| Start- und Endbild | 512×768 | 4,3 min |
| Kranich | 768×1152 | 13,2 min |

VRAM-Spitze 11,6 GB, RAM-Spitze knapp 31 GB, also wie bei Text-zu-Video.

## Wenn es nicht klappt

| Problem | Wahrscheinliche Ursache | Lösung |
|---|---|---|
| Stil kippt ins Fotorealistische | Stil nicht festgenagelt | Baustein 1 ergänzen, Stil konkret benennen |
| Erstes Frame weicht vom Bild ab | Startpunkt fehlt | „The scene opens exactly on image 1“ |
| Gesicht verzieht sich | starke Kopfbewegung | „face stays calm and consistent“, ruhige Bewegung |
| Video passt nicht zum Bildausschnitt | Seitenverhältnis im Resolution Selector falsch | Seitenverhältnis wie das Bild wählen, Bild exakt skalieren |
| Kleine Details flackern | Grenze bei 480p | in 768p rendern |

⚠️ **Lizenz:** Für kommerzielle Nutzung der Videos brauchst du die MiniMax-Lizenz (über Comfy). Das Startbild muss natürlich dir gehören.

## Fazit

**Bild-zu-Video ist der Modus, in dem H3 für Künstler richtig nützlich wird.** Du bestimmst Motiv und Stil, H3 liefert Bewegung und Ton. Für Reels aus eigenen Postern reichen 4 Minuten pro Versuch in 480p. Den finalen Clip in 768p rechnet die 3060 in gut 13 Minuten, eine gemietete RTX 4090 schafft vergleichbare Größen in rund 3 Minuten (siehe [Teil 1 auf RunPod](/article/minimax-h3-runpod)).

[[CLOUD_CTA]]

**Deine nächsten Schritte:**
- [MiniMax H3 lokal auf der RTX 3060](/article/minimax-h3-lokal-rtx-3060)
- [MiniMax H3 auf RunPod](/article/minimax-h3-runpod)
