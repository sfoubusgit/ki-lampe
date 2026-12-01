---
title: "MiniMax H3 auf RunPod (2026): KI-Video mit Ton für 1,5 Cent pro Clip"
description: "MiniMax H3 in der Cloud: Schritt für Schritt auf RunPod mit RTX 4090. Getestet: 5-Sekunden-Clip mit Ton in 60 Sekunden, Modelle in 2 Minuten, ganzer Test 0,71 $."
topic: "KI-TOOLS"
level: "BEGINNER"
readTime: "11 MIN"
image: "/images/minimax-h3-runpod/hero.webp"
date: 2026-11-30
---

![MiniMax H3 auf RunPod: KI-Video mit Ton für 1,5 Cent pro Clip](/images/minimax-h3-runpod/hero.webp)

MiniMax H3 erzeugt Video und Ton in einem Durchgang, braucht aber 42 GB Modelle und 32 GB Arbeitsspeicher. **Auf einer gemieteten RTX 4090 entsteht ein 5-Sekunden-Clip mit Ton in 60 Sekunden und kostet rund 1,5 Cent.** Wir haben das komplett durchgespielt, inklusive des Fehlers, an dem die meisten scheitern werden: ein zu kurzes Passwort, das ComfyUI kommentarlos stoppt.

> 📌 **Stand: 30. November 2026** · RunPod-Template „ComfyUI 0.45.0“ (Template 2.5.0, CUDA 13.2) · RTX 4090 (24 GB) · 0,91 $/h · alle Zahlen aus unserem eigenen Testlauf

**Was dich erwartet:**
- Kosten vorab: pro Stunde, pro Clip, für den ganzen Test
- Pod starten und vor Kostenfallen schützen
- Die 12-Zeichen-Regel, ohne die ComfyUI nicht startet
- 39 GB Modelle in 2 Minuten mit einem Klick
- Erster Clip in 480p und 768p mit echten Zeiten
- Pod sauber beenden

---

## Was kostet das?

| Posten | Preis |
|---|---|
| RTX 4090 (24 GB VRAM, 31 GB RAM) | 0,89 $/h |
| Container-Speicher 150 GB | 0,021 $/h |
| **Pod gesamt** | **0,91 $/h**, auf die Millisekunde abgerechnet |
| Clip 480p, 5 s (60 s Rechenzeit) | ≈ 1,5 Cent |
| Clip 768p, 5 s (2,7 min Rechenzeit) | ≈ 4 Cent |
| 10 Testclips in 480p + 1 finaler 768p-Clip | ≈ 20 Cent |
| **Unser kompletter Test** (46 min inkl. Fehlersuche) | **0,71 $** |

🔑 **Merke:** Bezahlt wird die Laufzeit des Pods, nicht die Rechenzeit. Wer 20 Minuten am Prompt feilt, zahlt diese 20 Minuten mit.

### Cloud oder eigener PC?

| Situation | Empfehlung |
|---|---|
| Keine NVIDIA-Karte, Laptop oder Mac | Cloud |
| Weniger als 32 GB Arbeitsspeicher | Cloud |
| Viel in 768p arbeiten | Cloud (6× schneller als eine RTX 3060) |
| Langsames Internet (42 GB Modelle) | Cloud (Download im Rechenzentrum) |
| Ab und zu ein 480p-Clip, 12 GB VRAM und 32 GB RAM vorhanden | lokal, siehe [MiniMax H3 auf der RTX 3060](/article/minimax-h3-lokal-rtx-3060) |

Neu bei RunPod? Konto, Guthaben und Speicheroptionen erklärt unser [RunPod-Grundlagenartikel](/article/runpod-artikel).

[[CLOUD_CTA]]

## Schritt 1: Pod starten

1. Öffne in RunPod links **Pods** und klicke auf **Deploy**.
2. Wähle als Template **ComfyUI** (bei uns Version 0.45.0).
3. Wähle die **RTX 4090**. Rechts siehst du den Stundenpreis.

![RunPod Deploy-Seite mit ComfyUI-Template und RTX 4090 für 0,91 $ pro Stunde](/images/minimax-h3-runpod/01_deploy.webp)

Ein Network Volume brauchst du für einen einmaligen Test nicht. Die 150 GB Container-Speicher reichen für die 42 GB Modelle und werden beim Beenden gelöscht.

## Schritt 2: Passwort setzen (mindestens 12 Zeichen!)

Das aktuelle ComfyUI-Template schützt die Weboberfläche mit einem Passwort und startet ohne gar nicht erst.

1. Klicke auf **Set overrides** und trage bei `COMFYUI_PASSWORD` und `FILEBROWSER_PASSWORD` je ein Passwort ein.
2. Erscheint der Fehler „Max README length is 10000 characters“: Dialog schließen, **Deploy Pod** klicken und das Passwort danach über **⋮ → Edit Pod** eintragen.

⚠️ **Achtung: mindestens 12 Zeichen.** Mit unserem ersten Passwort (7 Zeichen) lief der Pod, aber ComfyUI startete nie. Die Seite zeigte nur „Waiting for service to respond“, ohne Fehlermeldung. Das Startskript wertet ein kürzeres Passwort als „nicht gesetzt“ und lässt ComfyUI aus.

![Startskript des RunPod-Templates: COMFYUI_PASSWORD_MIN_LENGTH=12](/images/minimax-h3-runpod/02_passwort_12_zeichen.webp)

## Schritt 3: Automatischen Stopp einbauen

RunPod hat kein Dollar-Limit. Die Seite „Usage Limits“ begrenzt nur die Anzahl gleichzeitiger GPUs. Damit ein vergessener Pod nicht die Nacht durchläuft, baust du einen Selbstabschalter ein:

1. Klicke beim Pod auf **Connect → Web Terminal → Start → Connect**.
2. Füge diese Zeile ein und drücke Enter:

```
nohup sh -c "sleep 3600 && runpodctl stop pod $RUNPOD_POD_ID" > /dev/null 2>&1 &
```

Der Pod stoppt sich nach 60 Minuten selbst.

💡 **Tipp:** „Edit Pod“ startet den Pod neu und löscht den Selbstabschalter. Setze ihn erst, wenn das Passwort stimmt.

## Schritt 4: ComfyUI öffnen und das H3-Template laden

1. **Connect → ComfyUI (Port 8188)**. Der Browser fragt nach Benutzername und Passwort: Name beliebig, Passwort = dein `COMFYUI_PASSWORD`.
2. Links **Templates**, Suchbegriff **MiniMax H3 Text**, dann **„MiniMax H3: Text to Video“**.
3. Oben rechts erscheint **„5 issues found“**: Das sind die fehlenden Modelle.

![MiniMax-H3-Template auf RunPod mit Hinweis 5 issues found](/images/minimax-h3-runpod/03_template_issues.webp)

## Schritt 5: 39 GB Modelle in 2 Minuten laden

1. Klicke bei der Meldung auf **View details**.
2. Klicke auf **Download to Pod (5)**.

![Missing Models mit dem Knopf Download to Pod](/images/minimax-h3-runpod/04_download_to_pod.webp)

⚠️ **Nicht „Download all“ klicken.** Das lädt die 39 GB auf deinen eigenen PC statt in den Pod.

Der Download lief bei uns mit **380 MB/s**. Nach rund 2 Minuten waren alle fünf Dateien da. Zu Hause brauchten wir für dieselben Dateien drei Stunden.

![Download-Fortschritt mit 379 MB/s im Pod](/images/minimax-h3-runpod/05_download_380mbs.webp)

## Schritt 6: Den ersten Clip erzeugen

Im Knoten **„Image to Video (MiniMax H3)“** stellst du ein:

| Einstellung | Wert | Wirkung |
|---|---|---|
| `turbo_mode` | **true** (Standard: false) | 8 statt 20 Schritte |
| `megapixels` (Resolution Selector) | 0.40 = 864×480, 0.98 = 1344×768 | Auflösung |
| `duration` | 5.0 | 124 Frames |

Prompt einfügen, **Run** klicken. Unser Test-Prompt:

```
Cozy cinematic look, warm practical lighting: a small desk lamp switches on in a dark workshop at night, its warm light slowly spreading over old books, a sketchbook and a sleeping cat. The cat wakes up, stretches and looks into the light. Slow gentle push-in, shallow depth of field, soft film grain.

Audio: the click of the lamp switch, a quiet electric hum, the cat purring softly, light rain outside the window, a calm piano melody underneath.

No text, subtitles, logos or watermarks.
```

![Fertiger 768p-Clip im Save-Video-Knoten auf RunPod](/images/minimax-h3-runpod/06_ergebnis_768p.webp)

## Unsere Messwerte

| | RTX 4090 (RunPod) | RTX 3060 (lokal) |
|---|---|---|
| Modelle laden | ~2 min | ~3 h |
| 480p Turbo | **60 s** (inkl. Modell laden) | 4,0 min |
| 768p Turbo | **2,7 min** | 15,7 min |
| Kosten pro Clip | ~1,5 / ~4 Cent | 0 (Strom) |

![Gemessene Laufzeiten im Pod: 59,9 s für 480p und 164 s für 768p](/images/minimax-h3-runpod/07_terminal_zeiten.webp)

Der erste Lauf enthält das Laden der Modelle in den Grafikspeicher. Bei 768p rechnet die 4090 sechsmal so schnell wie unsere 3060, bei 480p viermal.

Die lokalen Zahlen und die komplette Heim-Einrichtung stehen in [MiniMax H3 lokal auf der RTX 3060](/article/minimax-h3-lokal-rtx-3060).

## Schritt 7: Pod beenden

1. **Pods → ⋮ → Stop Pod**.
2. **⋮ → Terminate Pod**. Erst damit verschwindet auch der Speicher, und nichts kostet mehr.
3. Kontrolle: Die Pod-Liste ist leer, das Guthaben ändert sich nicht mehr.

Speichere deine Videos vorher: Rechtsklick auf das Video → **Video speichern unter**.

## Fehler und Lösungen

| Problem | Ursache | Lösung |
|---|---|---|
| „Waiting for service to respond“, auch nach Minuten | Passwort kürzer als 12 Zeichen | über Edit Pod ein Passwort mit 12+ Zeichen setzen |
| „Max README length is 10000 characters“ | Fehler im Override-Dialog | deployen, dann ⋮ → Edit Pod |
| 39 GB landen im eigenen Downloads-Ordner | „Download all“ statt „Download to Pod“ | Download im Browser abbrechen, „Download to Pod“ |
| Selbstabschalter weg | Edit Pod hat den Pod neu gestartet | Befehl erneut im Terminal einfügen |
| Passwort steht in der Adresszeile (`?token=`) | Login per Link-Token | Screenshots vor dem Teilen schwärzen |

⚠️ **Lizenz:** Für kommerzielle Nutzung der H3-Videos brauchst du eine MiniMax-Lizenz (Vertrieb über Comfy). Ausprobieren ist frei.

## Fazit

**Für ein paar Cent pro Clip verwandelt RunPod jeden Laptop in eine H3-Workstation.** Die Einrichtung dauert zehn Minuten, wenn du die 12-Zeichen-Regel kennst. Mit Selbstabschalter und Terminate am Ende bleiben die Kosten im Cent-Bereich: Unser ganzer Test inklusive Fehlersuche kostete 0,71 $.

[[CLOUD_CTA]]

**Deine nächsten Schritte:**
- [MiniMax H3 lokal auf der RTX 3060](/article/minimax-h3-lokal-rtx-3060): die kostenlose Variante für zu Hause
- [ComfyUI auf RunPod einrichten](/article/runpod-artikel): Network Volume, wenn du öfter arbeitest
- Teil 2 der Serie: [Bild-zu-Video mit MiniMax H3](/article/minimax-h3-bild-zu-video): eigene Bilder animieren
