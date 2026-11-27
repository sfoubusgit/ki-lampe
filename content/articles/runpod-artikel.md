---
title: "ComfyUI auf RunPod einrichten (2026): Anleitung mit Network Volume & echten Kosten"
description: "ComfyUI in der Cloud in unter 4 Minuten: Schritt für Schritt auf RunPod mit Network Volume, RTX 4090 und echten Messwerten – 3,4 Sekunden pro Bild, Testlauf für 0,28 $."
topic: "KI-TOOLS"
level: "BEGINNER"
readTime: "11 MIN"
image: "/images/runpod-hero.webp"
date: 2026-11-27
---

![ComfyUI auf RunPod einrichten – Anleitung mit Network Volume und echten Kosten](/images/runpod-hero.webp)

Dein PC hat 8 oder 12 GB Grafikspeicher, aber FLUX.2, Krea 2 oder Wan 2.2 verlangen mehr. **Statt eine neue Grafikkarte zu kaufen, mietest du eine RTX 4090 für 0,89 $ pro Stunde und zahlst nur die Minuten, die du wirklich arbeitest.** Wir haben die komplette Einrichtung selbst durchgespielt: In 3 Minuten 40 Sekunden lief ComfyUI, ein Bild dauerte 3,4 Sekunden, der ganze Test kostete 0,28 $.

> 📌 **Stand: 27. November 2026** · RunPod-Template „ComfyUI 0.45.0“ (Template 2.5.0, CUDA 13.2) · RTX 4090 (24 GB) · Rechenzentrum EU-RO-1 · alle Zahlen aus unserem eigenen Testlauf

**Was dich erwartet:**
- Wann deine eigene Grafikkarte reicht und wann sich die Cloud lohnt
- Echte Kosten pro Stunde, pro Bild und für unseren kompletten Testlauf
- Network Volume einrichten, damit Modelle dauerhaft gespeichert bleiben
- ComfyUI starten, 19 GB Modelle in unter einer Minute laden, erstes Bild erzeugen
- Die typischen Einsteiger-Fehler und wie du sie umgehst
- Pod sauber beenden, ohne einen Cent zu verschenken

---

## Lokal oder Cloud? So entscheidest du

Wir testen alle KI-Lampe-Tutorials auf einer **RTX 3060 mit 12 GB**, und vieles läuft dort gut. Die Cloud lohnt sich genau dort, wo lokal die Geduld oder der Speicher endet.

| Aufgabe | Lokal mit 12 GB | Lokal mit 8 GB | RunPod sinnvoll? |
|---|---|---|---|
| SDXL-Bilder | ✅ flüssig | ✅ machbar | nein |
| Krea 2 (12B) | ✅ ~53 s pro Bild (gemessen) | ❌ | bei Serien ja |
| Z-Image Turbo | ✅ läuft | ⚠️ knapp | bei Serien ja (3,4 s pro Bild auf der 4090) |
| KI-Video (Wan 2.2, 14B) | ⚠️ sehr langsam | ❌ | **ja** |
| LoRA trainieren | ⚠️ grenzwertig | ❌ | **ja** |
| 50+ Bilder am Stück | ⚠️ Stunden | ❌ | **ja** |

🔑 **Merke:** Lokal experimentieren, in der Cloud produzieren. Video, Training und große Serien sind die Fälle, in denen sich RunPod sofort bezahlt macht.

## Was kostet RunPod wirklich?

RunPod rechnet **pro Millisekunde** ab. Du lädst Guthaben auf und zahlst nur, solange ein Pod läuft, plus wenige Cent für den Speicher.

| Posten | Preis (live abgelesen, EU-RO-1) |
|---|---|
| RTX 4090 (24 GB) mit Network Volume | **0,89 $/h** + 0,021 $/h Container-Disk = **0,91 $/h** |
| RTX PRO 4500 | 0,72 $/h |
| RTX 5090 | 1,39 $/h |
| RTX PRO 6000 (96 GB) | 2,69 $/h |
| Network Volume | 0,07 $ pro GB und Monat → 50 GB = **3,50 $/Monat** |
| Global Volume | **erste 100 GB gratis**, danach 0,09 $/GB |

Das haben wir im Test gemessen:

| Messwert aus unserem Test | Ergebnis |
|---|---|
| Erster Start bis ComfyUI bereit | **3 min 40 s** |
| 19,3 GB Modelle herunterladen | **unter 1 Minute** (677 MB/s) |
| Erstes Bild inkl. Laden der Modelle | unter 60 s |
| **Jedes weitere Bild** (1024 × 1024, 8 Schritte) | **3,4 Sekunden** |
| Kosten pro Bild | **≈ 0,09 US-Cent**, also rund 1.150 Bilder pro Dollar reine Rechenzeit |
| **Kompletter Testlauf** (19 min Pod + Volume) | **0,28 $** |

⚠️ **Achtung:** Günstigere Preise wie „RTX 4090 ab 0,34 $/h“ gelten für die *Community Cloud* ohne Network Volume. Mit dauerhaftem Speicher, wie in dieser Anleitung, zahlst du den Secure-Cloud-Preis.

[[CLOUD_CTA]]

## Schritt 1: Konto anlegen und Guthaben aufladen

1. Registriere dich über **[diesen RunPod-Link](https://runpod.io?ref=jo7pk601)** (Partnerlink: unterstützt KI-Lampe und kostet dich nichts extra).
2. Öffne links **Billing → Billing & usage**.
3. Die Schnellauswahl beginnt bei 150 $. Für den Einstieg klickst du auf **„Other“** und trägst **10 $** ein. Das reicht für viele Stunden.

![RunPod Billing: Guthaben aufladen, kleine Beträge über „Other“](/images/runpod-artikel/02_billing.webp)
**Screenshot:** Unter „Current spend rate“ siehst du jederzeit, wie viel pro Stunde gerade läuft.

## Schritt 2: Speichertyp wählen – Network Volume vs. Global Volume

Ein Pod ist ein gemieteter Rechner: Beendest du ihn, ist alles darauf gelöscht, auch 20 GB Modelle. **Ein Volume ist eine Festplatte, die bleibt.** Du hängst sie an jeden neuen Pod, und deine Modelle sind sofort wieder da.

Unter **Storage → Create volume** bietet RunPod zwei Typen an:

| | Network Volume | Global Volume |
|---|---|---|
| Nutzbar in | einem Rechenzentrum | allen Rechenzentren |
| Preis | 0,07 $/GB im Monat | erste 100 GB gratis, dann 0,09 $/GB |
| Stärke | häufiges Schreiben (Installation, Ausgaben, Training) | Modelle lesen |
| **Für ComfyUI** | ✅ bewährt, so testen wir | 💡 Spar-Tipp für reine Modell-Ablagen |

![RunPod: Network Volume oder Global Volume wählen](/images/runpod-artikel/03_volume_typ.webp)
**Screenshot:** Wähle „Network volume“. ComfyUI schreibt viel, und genau dafür ist dieser Typ gebaut.

## Schritt 3: Rechenzentrum, Name und Größe festlegen

1. **GPU zuerst:** Klicke rechts in der GPU-Liste auf **RTX 4090**. Die Rechenzentren werden danach gefiltert.
2. Wähle ein Rechenzentrum mit Verfügbarkeit „Medium“ oder „High“ (bei uns **EU-RO-1**).
3. Name: z. B. `comfyui`. Größe: **50 GB** reichen für ComfyUI plus zwei, drei große Modelle; für Video eher 100 GB.
4. **Create network volume** klicken.

![RunPod Network Volume: Rechenzentrum EU-RO-1 und Größe wählen](/images/runpod-artikel/04_volume_groesse.webp)
**Screenshot:** Unten rechnet RunPod den Monatspreis live aus.

💡 **Tipp:** Ein Volume lässt sich später vergrößern, aber nicht verkleinern. Starte mit 50 GB.

## Schritt 4: Pod mit dem ComfyUI-Template konfigurieren

1. Auf der Seite deines Volumes **„Configure Pod with volume“** klicken.
2. Unter **Workload** ist zunächst „PyTorch“ voreingestellt. Ins Suchfeld **ComfyUI** tippen und die Version mit dem Vermerk **„Current“** wählen (bei uns 0.45.0). Ältere sind als „Deprecated“ markiert.
3. Bei **Compute** die Kachel **RTX 4090** anklicken, **GPU count 1**, **On-Demand**.
4. Rechts unter „Deploying“ prüfen: ComfyUI, 1× RTX 4090, rund 0,91 $/h.

![RunPod ComfyUI-Template: Version „Current“ wählen](/images/runpod-artikel/07_template.webp)
**Screenshot:** Immer die Version mit „Current“ nehmen.

![RunPod Pod-Konfiguration: RTX 4090, On-Demand, Network Volume unter /workspace](/images/runpod-artikel/08_konfiguration.webp)
**Screenshot:** Dein Volume wird automatisch unter `/workspace` eingehängt.

🔑 **Merke:** Die „Container disk“ wird beim Beenden **gelöscht**. Dauerhaft bleibt nur, was unter `/workspace` liegt.

## Schritt 5: Deploy und beim ersten Start kurz Geduld

Klicke auf **Deploy Pod**. Ab jetzt läuft die Abrechnung. Öffne den Pod und dort den Reiter **Logs**.

Beim allerersten Start kopiert RunPod ComfyUI auf dein Volume. In den Logs steht dann „still copying…“. **ComfyUI bleibt so lange geschlossen, das ist normal.** Bei uns war nach 3 Minuten 40 Sekunden alles bereit („ComfyUI is READY on port 8188“).

![RunPod Logs: Erster Start kopiert ComfyUI auf das Network Volume](/images/runpod-artikel/09_logs_kopie.webp)
**Screenshot:** „First-time setup: copying ComfyUI…“. Hier einfach abwarten.

![RunPod Logs: ComfyUI is READY on port 8188](/images/runpod-artikel/10_logs_bereit.webp)
**Screenshot:** Ab dieser Zeile ist ComfyUI erreichbar. Beim nächsten Start entfällt die Kopie.

## Schritt 6: ComfyUI öffnen

1. Im Pod auf den Reiter **Connect** wechseln.
2. Bei **Port 8188 → ComfyUI** auf den Link klicken. (8080 = FileBrowser, 8888 = JupyterLab.)

![RunPod Connect: Port 8188 ComfyUI, 8080 FileBrowser, 8888 JupyterLab](/images/runpod-artikel/11_connect.webp)
**Screenshot:** Alle drei Dienste müssen auf „Ready“ stehen.

📌 **Hinweis:** Die Adresse ist öffentlich, aber ComfyUI ist im Template **per Passwort geschützt** (Variable `COMFYUI_PASSWORD`). Über den Link in deiner Konsole kommst du direkt hinein, Fremde nicht.

## Schritt 7: Modelle laden und das erste Bild erzeugen

ComfyUI startet mit der Vorlagen-Galerie. Für den Test nimm **„Z-Image-Turbo: Text to Image“**. Das Modell ist schnell und auch kommerziell frei nutzbar (Apache 2.0).

Die Vorlage braucht drei Modelle (zusammen 19,3 GB):

| Datei | Ordner | Größe |
|---|---|---|
| `z_image_turbo_bf16.safetensors` | diffusion_models | 11,46 GB |
| `qwen_3_4b.safetensors` | text_encoders | 7,49 GB |
| `ae.safetensors` | vae | 0,32 GB |

1. Rechts erscheint **„Missing Models“**. Klicke auf den blauen Button **„Download to Pod“**.
2. Warte, bis der Fortschritt durch ist. Bei uns lief der Download mit 677 MB/s, alles war in unter einer Minute da.
3. Klicke **„Refresh Page“**. Erst danach erkennt ComfyUI die neuen Dateien.
4. Oben auf **Run** klicken.

![ComfyUI auf RunPod: Missing Models mit „Download to Pod“](/images/runpod-artikel/12_fehlende_modelle.webp)
**Screenshot:** Der blaue Button lädt direkt in die Cloud.

⚠️ **Achtung:** Daneben steht **„Download all (19.2 GB)“**. Dieser Button lädt die Modelle auf **deinen eigenen PC**, und genau das willst du hier nicht.

![ComfyUI auf RunPod: Download mit 677 MB/s](/images/runpod-artikel/13_download.webp)
**Screenshot:** 11,5 GB in wenigen Sekunden. Zu Hause dauert das je nach Leitung eine halbe Stunde oder länger.

![Erstes Bild mit Z-Image Turbo in ComfyUI auf RunPod](/images/runpod-artikel/14_erstes_bild.webp)
**Screenshot:** Das erste Bild, fertig in unter einer Minute inklusive Laden der Modelle.

![Beispielbild Z-Image Turbo, erzeugt auf RunPod RTX 4090](/images/runpod-artikel/17_beispielbild_z_image.webp)
**Screenshot:** Unser Testergebnis, 1024 × 1024, 8 Schritte.

Jedes weitere Bild brauchte **3,4 Sekunden**. Die genaue Zeit steht im Pod unter **Logs** („Prompt executed in 3.39 seconds“).

![RunPod Logs: Prompt executed in 3.39 seconds](/images/runpod-artikel/15_zeit_pro_bild.webp)
**Screenshot:** Unsere Messung und damit die Grundlage für die Kosten pro Bild.

## Wo liegen die Dateien?

Alles unter `/workspace` liegt auf deinem Volume und überlebt jeden Pod:

```
📁 /workspace/runpod-slim/ComfyUI
├── 📁 models
│   ├── 📁 diffusion_models   ← Z-Image, FLUX, Krea 2, Wan 2.2
│   ├── 📁 text_encoders      ← Qwen, T5, CLIP
│   ├── 📁 vae
│   ├── 📁 loras
│   └── 📁 upscale_models
├── 📁 custom_nodes           ← vorinstalliert: KJNodes, Civicomfy, RunpodDirect
└── 📁 output                 ← deine Bilder
```

💡 **Tipp:** Modelle von CivitAI lädst du mit dem vorinstallierten Knoten **Civicomfy** direkt in den Pod. Für alles andere: im Reiter Connect das **Web terminal** aktivieren und herunterladen:

```bash
cd /workspace/runpod-slim/ComfyUI/models/diffusion_models
wget -c "MODELL-URL"
```

## Schritt 8: Pod beenden, ohne Geld zu verschenken

1. **Pods** öffnen → in der Zeile deines Pods auf **⋮** → **Stop Pod**. Die GPU-Kosten fallen sofort auf 0,00 $/h.
2. Erneut **⋮** → **Terminate Pod** → bestätigen.

![RunPod: Terminate Pod – Network Volume bleibt erhalten](/images/runpod-artikel/16_terminate.webp)
**Screenshot:** „Terminate“ löscht den Pod und alles außer deinem Network Volume.

| Kostenfalle | Was passiert | So vermeidest du sie |
|---|---|---|
| Pod läuft über Nacht | 8 h × 0,91 $ ≈ 7,30 $ für nichts | Nach jeder Session **Stop + Terminate** |
| Nur gestoppt, nicht beendet | Speicher des Pods wird weiter berechnet | Mit Volume immer **Terminate** wählen |
| Volume vergessen | 3,50 $/Monat für 50 GB | Nicht mehr benötigte Volumes unter **Storage** löschen |
| Falscher Download-Button | 19 GB landen auf deinem PC | Immer **„Download to Pod“** |

🔑 **Merke:** Mit Network Volume ist **Terminate** dein Freund: Pod weg, Modelle bleiben.

[[CLOUD_CTA]]

## Nächstes Mal: schneller wieder startklar

**Storage → dein Volume → Configure Pod with volume →** gleiches Template, gleiche GPU → **Deploy → Connect → Port 8188.** ComfyUI, Modelle und Bilder sind noch da, und die Erstkopie entfällt.

**ComfyUI aktualisieren:** Neue ComfyUI-Versionen bringt RunPod als neue Template-Version. Beim nächsten Deploy einfach wieder die Version mit „Current“ wählen; einzelne Knoten aktualisierst du über den ComfyUI-Manager.

## Für wen lohnt sich RunPod?

- **Ja:** Du willst KI-Video (Wan 2.2) machen, LoRAs trainieren oder große Serien rendern. Oder du hast nur einen Laptop.
- **Ja, gelegentlich:** Du arbeitest lokal, brauchst aber ab und zu mehr Grafikspeicher.
- **Eher nein:** Du erzeugst gelegentlich SDXL-Bilder und hast eine 12-GB-Karte.

## Fazit

Du hast ComfyUI in der Cloud eingerichtet: mit dauerhaftem Speicher, startklar in Minuten, abgerechnet pro Millisekunde. **Unser kompletter Testlauf kostete 0,28 $; ein Bild kostet weniger als ein Zehntel Cent.** Damit funktioniert jedes KI-Lampe-Tutorial auch ohne eigene High-End-Grafikkarte.

**Direkt weitermachen:**
- [Foto-Hintergrund ändern mit Flux Kontext](/article/foto-hintergrund-aendern-flux-kontext): direkt auf deinem Pod ausprobieren
- [Flux Kontext: Kleidung ändern in ComfyUI](/article/flux-kontext-kleidung-aendern-comfyui)
- [Flux lokal einrichten](/article/comfyui-flux-lokal-einrichten), falls du doch lokal starten willst
- [Stable Diffusion ohne GPU](/article/stable-diffusion-auf-cpu-nutzen-komplette-anleitung-ohne-gpu) als Sparvariante

👉 **[Jetzt RunPod-Konto anlegen und mit 10 $ starten](https://runpod.io?ref=jo7pk601)**
