---
title: "Foto-Hintergrund ändern mit Flux Kontext – kostenlos & lokal in ComfyUI (2026)"
description: "Tausche den Hintergrund eines Fotos per Text – Person, Pose und Kleidung bleiben Pixel für Pixel gleich. Lokal getestet auf einer RTX 3060 (12 GB) mit Flux Kontext GGUF, ohne Abo."
topic: KI-TOOLS
level: "INTERMEDIATE"
readTime: "9 MIN"
image: "/images/foto-hintergrund-aendern-flux-kontext_article/01_explainer.webp"
date: 2026-07-15
---

![Foto-Hintergrund ändern mit Flux Kontext – dieselbe Person vor grauem Studio wird per Prompt in einen sonnigen Park gestellt, Pose und Kleidung bleiben gleich](/images/foto-hintergrund-aendern-flux-kontext_article/01_explainer.webp)

# Foto-Hintergrund ändern mit Flux Kontext – kostenlos & lokal in ComfyUI (2026)

Bitte ChatGPT, den Hintergrund deines Fotos zu tauschen – und du bekommst **eine neue Person** zurück. Anderes Gesicht, andere Pose, anderes Shirt. Der Hintergrund stimmt, aber das Motiv ist weg.

**Flux Kontext macht das Gegenteil: Es tauscht nur den Hintergrund.** Die Person, ihre Haltung und ihre Kleidung bleiben Pixel für Pixel dieselben – nur die Umgebung wird neu. Genau das ist der Unterschied zwischen „ein neues Bild" und „**dieses** Bild bearbeiten".

Diese Anleitung zeigt den kompletten Weg – **lokal getestet auf einer RTX 3060 mit 12 GB VRAM**, kostenlos, ohne Cloud-Zwang. Und ohne Zusatzmodell: Hintergrund-Tausch kann Kontext von Haus aus.

> **Stand: Juli 2026** · ComfyUI (aktuell) · Flux.1 Kontext Dev als GGUF · Custom Node „ComfyUI-GGUF"

**Was dich erwartet:**

- Warum Kontext die Person erhält – und ChatGPT sie neu erfindet
- Die 4 Modelldateien und **wohin genau** sie gehören
- Der Workflow in ComfyUI in 4 Schritten – mit dem GGUF-Trick für 12-GB-Karten
- Die richtige Prompt-Formulierung fürs Hintergrund-Tauschen
- Ein Foto, beliebig viele Hintergründe – die Prompt-Vorlagen
- Fixes, wenn sich die Person mitverändert

---

## Kontext vs. „das hätte ChatGPT auch gekonnt"

Der entscheidende Begriff heißt **Bildkonditionierung**. Kontext bekommt dein Originalbild nicht als vage Beschreibung, sondern als **festen Bezugspunkt** (im Workflow der Node `ReferenceLatent`). Das Modell hält alles, was du nicht erwähnst, konstant und rechnet ausschließlich die benannte Änderung ein.

Praktisch heißt das:

- **Ein Foto, ein Prompt, ein neuer Hintergrund** – kein Neuzeichnen der Person.
- Gesicht, Körperhaltung, Kleidung und Beleuchtung des Motivs bleiben erhalten.
- Du kannst **dasselbe Foto in beliebig viele Szenen** stellen – Studio, Café, Natur.

**Das ist der praktische Hebel:** Porträts, Team-Fotos, Model-Shots oder Produktbilder aus **einem** Ausgangsbild in jede Umgebung setzen – ohne zweites Shooting, ohne Freistellen von Hand.

![Vom Foto zum Ergebnis in vier Schritten: Modelle laden, Bild und Prompt, Kontext-Sampling, Ergebnis](/images/foto-hintergrund-aendern-flux-kontext_article/04_workflow_diagram.webp)

---

## Voraussetzungen

| Was | Empfehlung |
|---|---|
| Grafikkarte | **NVIDIA mit ≥ 8 GB VRAM** (getestet auf RTX 3060/12 GB) |
| Software | ComfyUI (aktuelle Version) |
| Custom Node | **ComfyUI-GGUF** (für den GGUF-Loader) |
| Speicher | ~ 12 GB frei für die Modelldateien |

> 💡 **Tipp:** Wir nutzen bewusst die **GGUF-Variante** von Flux Kontext (`Q4_K_M`, ~6,8 GB). GGUF ist ein komprimiertes Format – so läuft ein 12-Milliarden-Parameter-Modell flüssig auf einer 12-GB-Karte, für die die volle `fp16`-Version (~24 GB) viel zu groß wäre.

> ⚠️ **Achtung:** ComfyUI Desktop und die portable Version teilen sich Modelle **nicht**. Lege die Dateien in den `models`-Ordner der Version, die du wirklich startest.

[[CLOUD_CTA]]

---

## Schritt 1: Custom Node „ComfyUI-GGUF" installieren

Der GGUF-Loader ist kein Standard-Node – er kommt über den Manager:

1. ComfyUI starten → rechts auf **Manager** klicken.
2. **Custom Nodes Manager** öffnen → nach **`ComfyUI-GGUF`** suchen → **Install**.
3. ComfyUI **komplett neu starten**.

Ohne diesen Schritt fehlt später der Node „Unet Loader (GGUF)" und der Workflow bleibt rot.

---

## Schritt 2: Die vier Modelle herunterladen und einordnen

Flux Kontext besteht aus vier Bausteinen: dem Hauptmodell, zwei Text-Encodern und einem VAE. Kein Zusatzmodell nötig – der Hintergrund-Tausch steckt im Basismodell.

| Datei | Quelle | Ordner |
|---|---|---|
| `flux1-kontext-dev-Q4_K_M.gguf` | 🤗 HuggingFace: `QuantStack/FLUX.1-Kontext-dev-GGUF` | `models/unet/` |
| `t5xxl_fp8_e4m3fn.safetensors` | 🤗 `comfyanonymous/flux_text_encoders` | `models/text_encoders/` |
| `clip_l.safetensors` | 🤗 `comfyanonymous/flux_text_encoders` | `models/clip/` |
| `ae.safetensors` | 🤗 `black-forest-labs/FLUX.1-schnell` (VAE) | `models/vae/` |

Die Ordnerstruktur sieht danach so aus:

```
📁 ComfyUI/
└── 📁 models/
    ├── 📁 unet/
    │   └── flux1-kontext-dev-Q4_K_M.gguf
    ├── 📁 text_encoders/
    │   └── t5xxl_fp8_e4m3fn.safetensors
    ├── 📁 clip/
    │   └── clip_l.safetensors
    └── 📁 vae/
        └── ae.safetensors
```

![Wohin kommt welches Modell: unet, text_encoders, clip und vae mit den jeweiligen Dateien](/images/foto-hintergrund-aendern-flux-kontext_article/05_model_folders.webp)

> 📌 **Hinweis:** Nach dem Kopieren ComfyUI **einmal neu starten**, sonst tauchen die Modelle in den Dropdowns nicht auf.

---

## Schritt 3: Den Kontext-Workflow laden – mit dem GGUF-Trick

Du baust nichts von Hand. ComfyUI bringt den Workflow als Vorlage mit:

1. Oben auf **Workflow → Browse Templates** klicken.
2. Kategorie **Flux** → **„Flux.1 Kontext Dev (Basic)"** wählen. Der komplette Graph lädt automatisch.
3. Jetzt der eine wichtige Handgriff für 12-GB-Karten: Den Node **„Load Diffusion Model"** löschen. Rechtsklick auf die Leinwand → **Add Node → bootleg → Unet Loader (GGUF)** → `flux1-kontext-dev-Q4_K_M.gguf` auswählen → den **MODEL**-Ausgang wieder mit dem KSampler verbinden.

Kurz prüfen, dass die restlichen Loader stimmen:

- **DualCLIPLoader** → `t5xxl_fp8_e4m3fn` + `clip_l`, `type`: **flux**
- **VAELoader** → `ae.safetensors`

> 🔑 **Merke:** Der Standard-Template lädt das volle Modell über „Load Diffusion Model". Genau dieser eine Node wird gegen **Unet Loader (GGUF)** getauscht – der Rest des Workflows bleibt identisch.

---

## Schritt 4: Bild laden, Prompt schreiben, generieren

**1. Bild laden.** Im **Load Image**-Node dein Quellfoto hochladen.

**2. Prompt schreiben.** In den **positiven** Prompt die neue Szene eintragen – auf Englisch funktioniert Flux am zuverlässigsten. Der entscheidende Zusatz: **die Person explizit festhalten.**

```
change the background to a green city park on a sunny day, keep the person and clothing exactly the same
```

**3. Einstellungen setzen.** Die getesteten Werte für Kontext:

| Parameter | Wert | Warum |
|---|---|---|
| Sampler | `euler` | stabil für Flux |
| Scheduler | `simple` | Standard für Kontext |
| Steps | **8** | schnell & getestet; 20 für maximale Detailtreue |
| Guidance | **2.5** | Kontext-Standard – höher = wörtlichere Umsetzung |
| CFG | **1.0** | fix bei Flux |

**4. Generieren.** Auf **Queue Prompt** klicken.

> 🧪 **Ausprobieren:** Der **erste** Lauf dauert ~2 Minuten, weil das Modell in den Grafikspeicher geladen wird. Jeder weitere Hintergrund liegt auf der RTX 3060 bei **~30–60 Sekunden**.

Ergebnis: Die Person steht jetzt im Park – **Gesicht, Pose, T-Shirt und Jeans unverändert.**

---

## Ein Foto, beliebig viele Hintergründe

Weil das Motiv fixiert bleibt, ist jeder weitere Hintergrund nur ein neuer Prompt. Dasselbe Foto – Studio, Café, Natur:

![Ein Foto, drei Hintergründe: dieselbe Person vor weißem Studio, in einem Café und in einem Park](/images/foto-hintergrund-aendern-flux-kontext_article/06_any_background.webp)

Kontext ist präzise, wenn du präzise bist. Zwei Regeln:

- **Benenne die Szene konkret** – Ort, Licht, Stimmung. „a cozy sunlit cafe interior with warm bokeh" schlägt „nice background".
- **Halte die Person fest.** Der Zusatz `keep the person and clothing exactly the same` verhindert, dass Kontext am Motiv mitrechnet.

Ein paar erprobte Vorlagen:

| Hintergrund | Prompt |
|---|---|
| Studio-Weiß | `change the background to a clean seamless white studio backdrop, keep the person exactly the same` |
| Café / Innen | `change the background to a cozy sunlit cafe interior with warm bokeh, keep the person exactly the same` |
| Natur / Park | `change the background to a green city park on a sunny day, keep the person exactly the same` |
| Strand | `change the background to a sandy beach at golden hour, keep the person exactly the same` |
| Farbverlauf | `change the background to a soft pastel gradient studio backdrop, keep the person exactly the same` |

---

## Person verändert sich mit? Schnelle Fixes

| Problem | Ursache | Lösung |
|---|---|---|
| Modelle nicht im Dropdown | ComfyUI nicht neu gestartet | ComfyUI neu starten |
| Node „Unet Loader (GGUF)" fehlt | ComfyUI-GGUF nicht installiert | Manager → ComfyUI-GGUF installieren |
| Gesicht/Kleidung verändert sich | Person nicht festgehalten | `keep the person and clothing exactly the same` ergänzen |
| Hintergrund kaum verändert | Guidance zu niedrig | Guidance auf **3.0–3.5** erhöhen |
| Harte Kante / „Halo" um die Person | Szene zu kontrastreich beschrieben | weicheres Licht nennen („soft diffused light"), Steps auf **20** |
| Rote Nodes / Fehler | Datei im falschen Ordner | Ordner gemäß Tabelle oben prüfen |

---

## Ganzen Katalog tauschen? Nimm die Cloud

Ein einzelnes Foto rechnet die RTX 3060 in Sekunden. Für einen **ganzen Stapel** – ein komplettes Portfolio oder einen Produktkatalog in denselben Hintergrund – lohnt eine Cloud-GPU: Eine **RTX 4090 (24 GB) ab ~0,59 $/h** arbeitet Batches ohne Quant-Kompromiss ab. Die komplette Einrichtung steht in unserem Hub:

👉 **[RunPod: Cloud-GPU für ComfyUI mieten](/article/runpod-artikel)**

[[CLOUD_CTA]]

---

## Fazit & nächste Schritte

Flux Kontext ist keine Bild-**Generierung**, sondern Bild-**Regie**: Du behältst dein Motiv und tauschst gezielt die Umgebung. Der Hintergrund-Tausch ist einer der stärksten Einstiege – dieselbe Technik trägt Kleidung, Frisuren und Produktvarianten.

- 📥 **Download:** [Hintergrund-Workflow als JSON herunterladen](/downloads/flux-kontext-hintergrund-workflow.json) – in ComfyUI per **Workflow → Open** laden, Foto rein, Szene in den Prompt, generieren.
- 🔗 **Grundlagen fehlen?** → [Flux.1 Dev mit ComfyUI installieren](/article/comfyui-flux-lokal-einrichten)
- ⏮️ **Aus der Reihe:** [Flux Kontext: Kleidung ändern in ComfyUI](/article/flux-kontext-kleidung-aendern-comfyui)
- ⏭️ **Als Nächstes:** „Flux Kontext: Frisur ändern" und „Flux Kontext: Objekt entfernen".

Ein Foto, ein Satz – und dieselbe Person steht überall, ohne ein einziges Mal neu fotografiert zu werden.
