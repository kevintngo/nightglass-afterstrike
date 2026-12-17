# Nightglass II · Afterstrike

Six characterless attacks for Three.js and WebGL 2. Each attack pairs procedural geometry and GLSL with a synthesized stereo sound and timed hits. Drop one into a game or inspect it frame by frame in the included viewer.

| [Silk Reaver](source/fx/silk.mjs) | [Choir Rail](source/fx/rail.mjs) | [Paper Tempest](source/fx/paper.mjs) |
| :---: | :---: | :---: |
| ![Two red sweeps followed by a diagonal cleave](docs/previews/silk-reaver.webp) | ![A blue beam breaks through three gates](docs/previews/choir-rail.webp) | ![Folded cranes spiral inward and burst into violet sparks](docs/previews/paper-tempest.webp) |
| **[Fault Engine](source/fx/fault.mjs)** | **[Thorn Rush](source/fx/thorn.mjs)** | **[Star Manta](source/fx/manta.mjs)** |
| ![A molten cube locks together and slams into the floor](docs/previews/fault-engine.webp) | ![A thorn whip strikes three times and scatters red petals](docs/previews/thorn-rush.webp) | ![A manta made of stars dives into a breaking wave](docs/previews/star-manta.webp) |

These silent loops come from the live renderer. The effects contain bright flashes and camera movement.

## Run the viewer

Use Node.js 22.12 or newer and a browser with WebGL 2.

```sh
git clone https://github.com/kevintngo/nightglass-afterstrike.git
cd nightglass-afterstrike
npm ci
npm run build
```

Open **`dist/index.html`** directly in your browser. The single file works offline. Click the courtyard to cast and hear the sound. Drag to orbit and scroll to zoom.

**Live GLSL** starts at a 46° angle. **Motion** follows the attack with a moving camera. **Isolate** hides the courtyard. **Compare** shows the gameplay and free cameras on one clock. Pause at a hit and drag the free camera to see the shape from another angle.

| Keys | Action |
| --- | --- |
| `1`–`6`, arrow keys, `Space` | Select an attack or recast at the center |
| `K`, `L`, `M` | Pause or play, change looping, toggle sound |
| `[` and `]` | Jump to the previous or next hit |
| `,` and `.` | Step one frame at 24 fps |
| `C` | Adjust the camera, hit areas, scale, brightness, bloom and shake |
| `D`, `R` | Toggle camera motion or recenter |
| `H`, `F`, `Esc` | Hide controls, toggle full screen or dismiss the panel |

## Use an attack in a game

After `npm ci`, copy [`source/fx`](source/fx) including the generated `shaders.mjs` into your Three.js project. The effects run independently of the viewer and use no external textures or sound samples.

```js
import { createPlayer } from './source/fx/player.mjs'

const attacks = createPlayer(scene, { audioContext, voices: 4 })
attacks.warm('star-manta')

attacks.cast('star-manta', target, {
  duration: 2.5,
  onStrike({ kind, position, radius }) {
    applyHit(kind, position, radius)
  }
})
```

Use your Three.js scene, target vector and hit handler. Omit `audioContext` for silent playback. Call `attacks.update(deltaSeconds)` each simulation tick and `attacks.dispose()` on teardown.

The [integration guide](docs/Integration.md) covers attack IDs, positioning, hit callbacks, rendering, raw [GLSL](source/fx/glsl) and the [sound synthesizer](source/fx/synth.mjs).

## Build outputs

| Command | Result |
| --- | --- |
| `npm run build` | Repack shaders and write the viewer and all 21 hit markers to `dist/index.html` and `dist/contacts.json` |
| `npm run audio` | Write six 48 kHz stereo WAV files to `dist/sounds/` |
| `npm test` | Rebuild both, then check shaders, poses, hit timing, voice reuse, disposal and audio samples |

## License

[MIT](LICENSE) © 2026 Kevin Ngo. The bundled viewer also includes the [Three.js MIT notice](docs/Three-LICENSE.txt).
