<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/banner-light.svg">
  <img alt="Gabriel Smith — Software Developer at the Ontario Ministry of Health, CS + Statistics at UofT" src="assets/banner-light.svg" width="100%">
</picture>

<br>

I build software for Ontario's public health system during the week, and study Computer Science and Statistics at the University of Toronto around it. Evenings and weekends are for the projects below — the ones I ship for myself, at the same bar I'd hold work to.

The through-line: **things that run on real hardware, under real constraints.** Embedded TV runtimes, GPU inference budgets, and the unglamorous engineering that makes both feel instant.

<br>

---

### Selected work

<table>
<tr>
<td width="50%" valign="top">

#### 📺 &nbsp;[Stroku](../../../Stroku)

**A media streaming ecosystem spanning Android and Roku.**

Three pieces that have to agree with each other: **StreamBridge**, the Android sender; **StreamCast-Receiver**, the Roku side that takes what it's handed; and **Stroku-Native**, a full standalone Roku client for Stremio — link-code auth, library sync, season and episode navigation, user-supplied add-on manifests, direct HTTP(S) playback, subtitle track selection.

Stroku-Native is written in BrightScript against Roku's SceneGraph runtime. No web view, no framework, no escape hatch. That's the interesting part: a Roku box has roughly the CPU of a decade-old phone, a remote with eight buttons, and a viewer sitting ten feet away. Every design decision falls out of those three facts.

`BrightScript` · `SceneGraph` · `Kotlin` · `Node.js` tooling

</td>
<td width="50%" valign="top">

#### 🎯 &nbsp;[OverwatchSegmentation](../../../OverwatchSegmentation)

**An end-to-end binary segmentation pipeline, built for speed.**

EfficientNet-UNet models trained on a deliberately brutal dataset — roughly **0.45% positive pixels** — using Dice/BCE and focal losses to survive the imbalance. Full loop: tiling and preprocessing, hyperparameter sweeps with a leaderboard, PyTorch → ONNX → TensorRT export, then inference that feeds an auto-labeling and manual-refinement workflow.

Lands at **~0.91 Dice** on the B5 backbone; the Lite0 variant runs a 384×384 tile in **~5 ms**, which is the whole point.

`PyTorch` · `segmentation-models-pytorch` · `timm` · `ONNX` · `TensorRT`

</td>
</tr>
</table>

<br>

---

### The rest of it

Most of what I write doesn't need an audience. [**misc**](../../../misc) is the honest archive — prototypes, one-week obsessions, and things I built purely to find out whether they'd work: computer-vision experiments, roguelike prototypes, scrapers, small desktop tools. No polish promised, nothing maintained. It's there because the failed attempts are usually where the learning lives.

<br>

### Toolkit

<table>
<tr><td><b>Daily</b></td><td>Python · TypeScript · C# · Kotlin</td></tr>
<tr><td><b>ML / CV</b></td><td>PyTorch · NumPy · ONNX Runtime · TensorRT</td></tr>
<tr><td><b>Platforms</b></td><td>Roku / BrightScript · Android · .NET · Node.js</td></tr>
<tr><td><b>Also</b></td><td>Java · GDScript · C++ — whatever the problem turns out to want</td></tr>
</table>

<br>

---

<sub>📍 Toronto / Mississauga, Ontario &nbsp;·&nbsp; Open to conversations about ML systems, embedded and TV platforms, and anything in health tech. &nbsp;·&nbsp; ✉️ [gabrielsmith1874@gmail.com](mailto:gabrielsmith1874@gmail.com)</sub>

<sub>Opinions and code here are my own and do not represent the Ontario Ministry of Health.</sub>
