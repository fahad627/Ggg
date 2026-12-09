# Between Us original assets

`brand-mark.svg` is an original geometric mark composed of two open paths and a shared horizon. It represents two people keeping their individuality while meeting. `app-icon.svg` adds the night-blue field. The PNG app icons are opaque RGB images, including the 1024-pixel App Store source.

Rebuild the icon assets with `python scripts/build-brand.py` using Pillow. No stock artwork, competitor assets, fonts, or external image inputs are used.

`web/scenes.mjs` contains ten original procedural Three.js worlds. The models use geometry, materials, and lighting defined in source. Their geometry is rebuilt only when the selected game or story stage changes. Animation stops while the document is hidden or the canvas is outside the viewport. The renderer caps pixel density and frame rate, respects reduced motion, and releases resources on disposal.

The renderer and the geometric assets were authored specifically for this project and follow the repository’s licensing terms. Three.js is a separate MIT-licensed dependency. Record the installed package version and license with the application’s dependency notices when shipping.

Game artwork is a visual part of the interface. Controls and all game information must remain available in accessible HTML or native UI. WebGL absence is reported through `canvas.dataset.renderer = 'unavailable'` and does not disable gameplay.

## Third-party notices

The web renderer uses Three.js under the [MIT license](licenses/three-MIT.txt). The build also distributes the Noto Sans Arabic font license at `assets/fonts/LICENSE.txt`. The procedural artwork and app mark are separate original project assets.
