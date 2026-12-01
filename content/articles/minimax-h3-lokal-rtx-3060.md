---
title: "MiniMax H3 lokal auf der RTX 3060 (2026): KI-Video mit Ton in 4 Minuten"
description: "MiniMax H3 auf 12 GB VRAM getestet: 5-Sekunden-Clip mit Stereo-Ton in 4 Minuten. Komplette Anleitung, echte Messwerte, RAM-Bedarf und wann sich die Cloud lohnt."
topic: "KI-TOOLS"
level: "INTERMEDIATE"
readTime: "13 MIN"
image: "/images/minimax-h3-lokal/hero.webp"
date: 2026-11-30
---

![MiniMax H3 lokal auf der RTX 3060: KI-Video mit Ton in 4 Minuten](/images/minimax-h3-lokal/hero.webp)

Laut Launch-Blog läuft MiniMax H3, das offene Videomodell für Bild **und** Ton in einem Durchgang, sogar auf einer RTX 3060. Keine Zeitangabe, keine Auflösung, kein Wort zum Arbeitsspeicher. **Wir haben es auf genau dieser Karte getestet: Ein 5-Sekunden-Clip mit Stereo-Ton dauert 4 Minuten, solange du 32 GB RAM hast und in 480p arbeitest.** Hier findest du alle Messwerte, die komplette Einrichtung und die drei Stolpersteine, an denen wir selbst hängen geblieben sind.

> 📌 **Stand: 30. November 2026** · ComfyUI portable 0.46.0 · NVIDIA-Studio-Treiber 621.14 · RTX 3060 12 GB · 32 GB DDR4 · NVMe-SSD · Windows 10 · alle Zahlen aus unserem eigenen Test

**Was dich erwartet:**
- Drei Testläufe mit Zeit, VRAM und RAM pro Clip
- 480p gegen 768p, Turbo gegen Standard
- Die echte Mindest-Hardware (der Engpass ist nicht die Grafikkarte)
- Schritt für Schritt: Treiber, ComfyUI, 42 GB Modelle, erster Clip
- Fehlertabelle für die typischen Startprobleme
- Lokal oder Cloud: die Entscheidungstabelle

---

## Das Testergebnis auf einen Blick

| Test | Auflösung | Schritte | Zeit pro Clip | Sek. pro Schritt | VRAM | RAM-Spitze |
|---|---|---|---|---|---|---|
| 1 | 864×480 | 8 (Turbo) | **4,0 min** | 25 | 11,6 GB | 30,7 GB |
| 2 | 864×480 | 20 (Standard) | 8,4 min | 23,5 | 11,7 GB | 29,8 GB |
| 3 | 1344×768 | 8 (Turbo) | 15,7 min | ~110 | 11,6 GB | **32,0 GB** |

Alle Clips: 5,2 Sekunden (124 Frames), 24 fps, Stereo-Ton, gleicher Prompt, gleicher Seed. Die Zeit gilt vom Klick bis zur fertigen MP4, inklusive Laden der Modelle.

🔑 **Merke:** H3 läuft auf 12 GB VRAM. Der Engpass ist der Arbeitsspeicher: Bei 768p waren alle 32 GB belegt.

## Was MiniMax H3 kann

| Eigenschaft | Wert |
|---|---|
| Modi | Text-zu-Video, Bild-zu-Video, Referenz-zu-Video |
| Auflösung | bis ~768p kurze Seite (16:9 = 1344×768) |
| Länge | bis ~15 Sekunden bei 24 fps |
| Ton | Stereo: Dialog, Geräusche, Musik, synchron zum Bild |
| Offene Gewichte | seit 3. August 2026, nativ in ComfyUI |
| Lizenz | lokal frei nutzbar; **kommerzielle Nutzung der Videos braucht eine MiniMax-Lizenz** (Vertrieb über Comfy) |

## Der Testclip: Lampe, Katze, Regen

Unser Prompt verlangt eine Lampe, die in einer dunklen Werkstatt angeht, eine schlafende Katze, die aufwacht, und dazu Klick, Schnurren, Regen und Klavier.

![Vier Frames aus dem MiniMax-H3-Testclip in 480p: Lampe geht an, Katze wacht auf](/images/minimax-h3-lokal/05_frames_480p_turbo.webp)

H3 hält die Reihenfolge ein: erst Dunkelheit, dann Licht, dann wacht die Katze auf und schaut ins Licht. Die Geräusche sitzen auf der Handlung. Für ein offenes Modell auf einer Mittelklassekarte ist das bemerkenswert.

## 480p oder 768p?

![MiniMax H3 im Vergleich: links 480p, rechts 768p, jeweils das letzte Frame](/images/minimax-h3-lokal/06_vergleich_480p_768p.webp)

Gleicher Prompt, gleicher Seed, trotzdem eine andere Katze: Bei anderer Auflösung erfindet H3 die Szene neu. Vergleichbar ist deshalb die Detailschärfe, nicht das Motiv.

768p zeigt Regentropfen am Fenster, einzelne Stifte und die Skizzen im Buch. In 480p verschwimmen diese Details. Der Preis: Die 2,5-fache Pixelzahl macht jeden Rechenschritt 4,4-mal langsamer, aus 4 werden fast 16 Minuten.

💡 **Tipp:** Teste Prompt und Bewegung in 480p mit Turbo, 4 Minuten pro Versuch. Erst den besten Seed renderst du einmal in 768p.

## Turbo oder Standard?

Die Turbo-LoRA verkürzt den Lauf von 20 auf 8 Schritte. **Bei 480p sehen wir keinen Qualitätsverlust, die Zeit halbiert sich.** Die Standard-Version wirkt etwas ruhiger, die Turbo-Version kontrastreicher. Auf der 3060 gibt es keinen Grund, Turbo auszuschalten.

![MiniMax H3 bei 480p: links Turbo mit 8 Schritten, rechts Standard mit 20 Schritten](/images/minimax-h3-lokal/07_vergleich_turbo_standard.webp)

## Welche Hardware du wirklich brauchst

| Komponente | Reicht | Wird eng | Reicht nicht |
|---|---|---|---|
| VRAM | 12 GB (getestet) | 8 GB (nicht getestet) | – |
| RAM | 32 GB für 480p | 32 GB für 768p | 16 GB |
| Speicher | NVMe-SSD, 50 GB frei | Festplatte: Laden dauert Minuten | – |
| Treiber | NVIDIA ab Version 580 (CUDA 13) | – | 560er-Treiber: Absturz beim Start |

Warum reichen 12 GB Grafikspeicher für ein 21-GB-Modell? ComfyUI lädt es blockweise („dynamic VRAM loading“). Was gerade nicht gebraucht wird, wartet im RAM. Deshalb steigt der RAM-Bedarf mit der Auflösung, nicht der VRAM-Bedarf.

⚠️ **Achtung:** Schließe während eines 768p-Laufs Browser-Tabs, Spiele und Launcher. Bei vollem RAM lagert Windows auf die Festplatte aus, und der Lauf dauert ein Vielfaches.

## Anleitung: MiniMax H3 lokal einrichten

Rechne mit 20 Minuten Arbeit plus Download-Zeit. Bei unserer Leitung (~5 MB/s) dauerten die 42 GB Modelle rund 3 Stunden.

### Schritt 1: NVIDIA-Treiber aktualisieren

Unser erster Startversuch stürzte sofort ab. ComfyUI 0.46 bringt PyTorch für CUDA 13 mit, unser Treiber 560.94 kannte nur CUDA 12.6.

1. Öffne die [NVIDIA-Treibersuche](https://www.nvidia.com/de-de/drivers/).
2. Wähle **GeForce → GeForce RTX 30 Series → GeForce RTX 3060 → Windows 10 64-bit → Studio-Treiber** und klicke auf **Suchen**.
3. Lade den neuesten Treiber herunter (~1 GB) und starte ihn.
4. Wähle **NVIDIA-Grafiktreiber**, dann **Benutzerdefiniert**, und setze den Haken bei **Neuinstallation durchführen**.
5. Starte den PC neu.

Prüfe danach in der Eingabeaufforderung:

```
nvidia-smi
```

Oben rechts muss **CUDA Version: 13.x** stehen.

### Schritt 2: ComfyUI portable herunterladen und entpacken

Installiere H3 in einen **eigenen Ordner**, nicht in deine bestehende ComfyUI. So bleiben deine anderen Workflows und Erweiterungen unberührt. Neu bei ComfyUI? Die Grundlagen zeigt unsere Anleitung [Flux.1 Dev mit ComfyUI installieren](/article/comfyui-flux-lokal-einrichten).

1. Lade `ComfyUI_windows_portable_nvidia.7z` von der [ComfyUI-Releaseseite](https://github.com/Comfy-Org/ComfyUI/releases) (2,1 GB).
2. Entpacke die Datei mit [7-Zip](https://www.7-zip.org/) nach `C:\ComfyUI_H3`.

⚠️ **Achtung:** Das in Windows eingebaute Entpacken scheitert an dieser Datei („LZMA codec is unsupported“). Nimm 7-Zip.

### Schritt 3: Die Modelle herunterladen (42 GB)

Alle Dateien liegen im Hugging-Face-Repo [Comfy-Org/MiniMax-H3](https://huggingface.co/Comfy-Org/MiniMax-H3).

| Datei | Größe | Zielordner |
|---|---|---|
| `minimax_h3_fl2va_pruned_int8_convrot.safetensors` | 20,97 GB | `models/diffusion_models` |
| `qwen3vl_32b_minimax_h3_nvfp4_awq.safetensors` | 15,69 GB | `models/text_encoders` |
| `minimax_h3_video_vae_int8_convrot.safetensors` | 2,81 GB | `models/vae` |
| `minimax_h3_audio_vae_fp32.safetensors` | 0,61 GB | `models/vae` |
| `minimax_h3_fl2v_turbo_8step_v1.0_comfyui_bf16.safetensors` | 1,96 GB | `models/loras` |

```
📁 C:\ComfyUI_H3\ComfyUI_windows_portable\ComfyUI\models
├── 📁 diffusion_models
│   └── minimax_h3_fl2va_pruned_int8_convrot.safetensors
├── 📁 text_encoders
│   └── qwen3vl_32b_minimax_h3_nvfp4_awq.safetensors
├── 📁 vae
│   ├── minimax_h3_video_vae_int8_convrot.safetensors
│   └── minimax_h3_audio_vae_fp32.safetensors
└── 📁 loras
    └── minimax_h3_fl2v_turbo_8step_v1.0_comfyui_bf16.safetensors
```

💡 **Tipp:** Große Downloads von Hugging Face brechen gern ab oder bleiben still stehen. Bei uns hing ein Download zwei Tage lang bei 0 MB/s, ohne Fehlermeldung. Mit `curl` (in Windows eingebaut) setzt du jederzeit fort. Wiederhole die Zeile, bis die Datei die volle Größe hat:

```
curl -L -C - -o minimax_h3_fl2va_pruned_int8_convrot.safetensors https://huggingface.co/Comfy-Org/MiniMax-H3/resolve/main/diffusion_models/minimax_h3_fl2va_pruned_int8_convrot.safetensors
```

Für die anderen Dateien tauschst du Dateiname und Ordner in der URL aus (z. B. `.../resolve/main/vae/minimax_h3_audio_vae_fp32.safetensors`).

### Schritt 4: ComfyUI starten und das H3-Template laden

1. Doppelklick auf `run_nvidia_gpu.bat` im Ordner `ComfyUI_windows_portable`.
2. Der Browser öffnet `http://127.0.0.1:8188`.
3. Klicke in der linken Leiste auf **Templates**.
4. Tippe oben rechts ins Suchfeld **MiniMax H3 Text** und klicke auf **„MiniMax H3: Text to Video“**.

![ComfyUI-Template-Dialog mit den MiniMax-H3-Vorlagen](/images/minimax-h3-lokal/01_template_suche.webp)

Das Template öffnet sich als neuer Tab. Es erwartet genau die Dateinamen aus der Tabelle. Liegen alle Dateien richtig, erscheint keine Warnung über fehlende Modelle.

![Geladenes MiniMax-H3-Template in ComfyUI 0.46 mit Notizen, Resolution Selector und Hauptknoten](/images/minimax-h3-lokal/02_template_geladen.webp)

### Schritt 5: Den ersten Clip erzeugen

Das Template ist fertig verdrahtet. Alle Regler sitzen im Knoten **„Image to Video (MiniMax H3)“**. Lass dich vom Namen nicht irritieren: Ohne Startbild arbeitet derselbe Knoten als Text-zu-Video. Die Auflösung stellst du im **„Resolution Selector“** links daneben ein. Für die RTX 3060 gilt:

| Einstellung | Wo | Wert für die 3060 | Warum |
|---|---|---|---|
| `turbo_mode` | Hauptknoten | **true** (Standard: false) | halbiert die Zeit, kein sichtbarer Verlust |
| `megapixels` | Resolution Selector | **0.40** (= 864×480, voreingestellt) | 4 statt 16 Minuten pro Clip |
| `duration` | Hauptknoten | **5.0** (voreingestellt) | ergibt 124 Frames |

⚠️ **Achtung:** `turbo_mode` steht im Template auf **false**. Klicke auf den Schalter, sonst rechnet H3 mit 20 Schritten und braucht doppelt so lange.

Unser Test-Prompt zum Nachbauen:

```
Cozy cinematic look, warm practical lighting: a small desk lamp switches on in a dark workshop at night, its warm light slowly spreading over old books, a sketchbook and a sleeping cat. The cat wakes up, stretches and looks into the light. Slow gentle push-in, shallow depth of field, soft film grain.

Audio: the click of the lamp switch, a quiet electric hum, the cat purring softly, light rain outside the window, a calm piano melody underneath.

No text, subtitles, logos or watermarks.
```

Ersetze den Beispiel-Prompt im großen Textfeld durch deinen eigenen und klicke oben rechts auf **Run**. Oben rechts erscheint ein Fortschrittsbalken.

![MiniMax-H3-Template mit turbo_mode true während der Generierung](/images/minimax-h3-lokal/03_einstellungen_turbo.webp)

Nach gut 4 Minuten spielt der **Save Video**-Knoten den Clip mit Ton direkt ab. Die Datei liegt in `ComfyUI\output\video`. Über die Oberfläche mit offenem Browser brauchte unser Lauf 4,7 Minuten.

![Fertiger MiniMax-H3-Clip im Save-Video-Knoten von ComfyUI](/images/minimax-h3-lokal/04_ergebnis_clip.webp)

🔑 **Merke:** Beschreibe den Ton in einem eigenen Absatz „Audio:“. H3 setzt Geräusche, Musik und Stimmen dann, wenn sie im Bild passieren.

Du brauchst nur eine Stimme ohne Video, etwa für einen Sprecher? Dafür reicht ein deutlich kleineres Modell: [Vibe Voice in ComfyUI installieren](/article/so-installierst-du-vibe-voice-in-comfyui-dein-einstieg-in-die-open-source-sprachsynthese).

## Wenn es nicht startet: Fehler und Lösungen

| Fehler | Ursache | Lösung |
|---|---|---|
| ComfyUI stürzt beim Start ab: `cudaErrorNotSupported` oder „access violation“ | Treiber zu alt für CUDA 13 | Treiber ab Version 580 (Schritt 1) |
| „LZMA codec is unsupported“ beim Entpacken | Windows-Entpacker kann diese .7z nicht | 7-Zip verwenden |
| Download bleibt stehen, keine Fehlermeldung | Hugging-Face-Verbindung hängt | mit `curl -L -C -` fortsetzen |
| Warnung „missing models“ im Template | Datei im falschen Ordner oder umbenannt | Ordnerbaum aus Schritt 3 prüfen |
| PC wird extrem langsam bei 768p | RAM voll, Windows lagert aus | andere Programme schließen, 480p nutzen oder Cloud |

## Lokal oder Cloud?

| Situation | Lokal (RTX 3060) | Cloud (RunPod) |
|---|---|---|
| Ein paar Clips zum Ausprobieren | ✅ kostenlos, 4 min pro Clip | unnötig |
| Viele Versuche in 768p | ⚠️ 16 min pro Clip | ✅ deutlich schneller |
| Nur 16 GB RAM | ❌ | ✅ |
| Längere Clips (10–15 s) | ⚠️ von uns nicht getestet, RAM-Grenze | ✅ |
| Videos verkaufen | MiniMax-Lizenz nötig | MiniMax-Lizenz nötig |

[[CLOUD_CTA]]

## Fazit: Das Versprechen stimmt, mit Sternchen

**MiniMax H3 läuft auf der RTX 3060, und zwar brauchbar schnell.** 4 Minuten für einen vertonten 5-Sekunden-Clip sind auf einer Mittelklassekarte ein starkes Ergebnis. Das Sternchen: Die echte Mindestanforderung heißt 32 GB RAM, ein aktueller Treiber und Geduld beim 42-GB-Download. Wer viel in 768p arbeitet oder weniger RAM hat, fährt in der Cloud besser.

**Deine nächsten Schritte:**
- [MiniMax H3 auf RunPod](/article/minimax-h3-runpod): dieselben Clips in der Cloud, 768p in 2,7 statt 16 Minuten
- [ComfyUI auf RunPod einrichten](/article/runpod-artikel): die Cloud-Grundlagen mit echten Kosten
- Teil 2 der Serie: [Bild-zu-Video mit MiniMax H3](/article/minimax-h3-bild-zu-video): eigene Bilder animieren
