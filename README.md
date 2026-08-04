<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/banner-light.svg">
  <img alt="Gabriel Smith — Software Developer at the Ontario Ministry of Health, CS + Statistics at UofT" src="assets/banner-light.svg" width="100%">
</picture>

<br>

Software developer at Ontario's Ministry of Health, and a CS + Stats student at UofT. The stuff below is what I work on outside of both.

<br>

---

### Projects

<table>
<tr>
<td width="50%" valign="top">

#### 📺 &nbsp;[Stroku](../../../Stroku)

**Streaming between Android and Roku.**

Three parts: **StreamBridge** (Android sender), **StreamCast-Receiver** (Roku receiver), and **Stroku-Native**, a standalone Roku client for Stremio — link-code login, library sync, seasons and episodes, add-ons you point at yourself via manifest URL, direct HTTP(S) playback, subtitle tracks.

Stroku-Native is BrightScript on Roku's SceneGraph runtime. No web view, no framework. A Roku box is slow, the remote has eight buttons, and you're sitting across the room from it — most of the UI decisions come straight out of that.

`BrightScript` · `SceneGraph` · `Kotlin` · `Node.js`

</td>
<td width="50%" valign="top">

#### 🎯 &nbsp;[OverwatchSegmentation](../../../OverwatchSegmentation)

**Binary segmentation, start to finish.**

EfficientNet-UNet, trained on a dataset that's about **0.45% positive pixels** — Dice/BCE and focal losses to deal with the imbalance. Covers the whole loop: tiling and preprocessing, hyperparameter sweeps with a leaderboard, PyTorch → ONNX → TensorRT export, then inference that auto-labels new images so I only have to fix the bad ones by hand.

**~0.91 Dice** on the B5 backbone. Lite0 does a 384×384 tile in **~5 ms**, which is what I actually wanted.

`PyTorch` · `segmentation-models-pytorch` · `timm` · `ONNX` · `TensorRT`

</td>
</tr>
</table>

<br>

---

### Everything else

[**misc**](../../../misc) is where the small stuff lives — half-finished roguelikes, a voxel thing, old portfolio sites, random tools. Not maintained, mostly not finished. Up there in case any of it is useful.

<br>

### Stuff I use

<table>
<tr><td><b>Most</b></td><td>Python · TypeScript · C# · Kotlin</td></tr>
<tr><td><b>ML / CV</b></td><td>PyTorch · NumPy · ONNX Runtime · TensorRT</td></tr>
<tr><td><b>Platforms</b></td><td>Roku / BrightScript · Android · .NET · Node.js</td></tr>
<tr><td><b>Occasionally</b></td><td>Java · GDScript · C++</td></tr>
</table>

<br>

---

<sub>📍 Mississauga, ON &nbsp;·&nbsp; ✉️ [gabrielsmith1874@gmail.com](mailto:gabrielsmith1874@gmail.com)</sub>

<sub>Anything here is my own and isn't connected to the Ministry of Health.</sub>
