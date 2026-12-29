# “Legit” Doctor’s Clinic

A walkable building for Spectralvania, outside and inside, made entirely by code.

The doctor built his clinic the way he builds his patients: from leftover pieces, with visible stitches. The upper floor is skin sewn over a timber frame, the corner of the house walks on a crutch, the chimney has a plaster cast, and the brain on the roof is on duty. Inside it tries very hard to look sterile.

![Street](previews/01_street.jpg)

| Skeleton in the waiting room | Gary in the private ward |
|---|---|
| ![Skeleton](previews/close_skeleton.jpg) | ![Gary](previews/close_gary.jpg) |

## Look at it

Open `index.html` in a browser. It is one file and works without internet.

| Control | What it does |
|---|---|
| W A S D or arrow keys | walk |
| Shift | hurry |
| drag the mouse | look around |
| double-click | lock the mouse, Esc lets go |
| G | dog view, eye at 30 cm |
| 1 to 9 and 0 | jump to a room |
| H | hide the menu |
| phone or tablet | drag on the left to walk, on the right to look |

Doors open when you come close.

## Rooms

Ground floor: waiting room with reception, corridor, consulting room, private ward, and a back door marked “Discharged” that leads to the graveyard. Upstairs: landing, second opinion (under the brain), spare parts, radiology, and the morgue, where the doctor also sleeps.

## Files

| File | What |
|---|---|
| `SM_D_legit.glb` | the model, in named parts |
| `legit.json` | outer size, 6 doors, 40 lights and credits, in Unreal centimetres |
| `index.html` | the walk-through |
| `previews/` | pictures, person height and dog height |
| `source/` | the code, textures and font |
| `LICENSES.txt` | licences of third-party material |

## Size

Real metres, origin on the ground in the middle of the front door, street side along +x.

- The house itself is 10.8 m deep and 11.4 m wide at the walls, 13.8 m to the top of the chimney.
- With eaves, signs, crutch, puddles and back yard it takes x −14.2 to 3.2 m, z −6.3 to 7.0 m. That is 17.4 × 13.3 m.
- Floors are level at 0.17 m and 3.25 m. Front door opening 1.36 × 2.45 m. Stair: 18 steps of 17 cm.

## For Unreal

- `SM_D_legit` is fixed. `_door` to `_door6` have their origin on the hinge. `_sign`, `_fx` and the loose props `_p_…` are separate parts. `_col` is the simple collision mesh, with a ramp on the stair.
- `open_degrees` in `legit.json` is the yaw to use in Unreal. In glTF viewers the same turn has the opposite sign.
- No light is baked into the model, only soft corner shadows in the vertex colours. The browser page has its own baked light.
- The street paving, street lamps, sky and steam exist only on the browser page.

## Build it again

Needs Node 22.

```
cd source
npm install
node build.mjs          # everything, a few minutes
node build.mjs --fast   # rougher shadows, under a minute
node walktest.mjs       # walks all routes on the collision mesh, as a person and as the dog
node facecheck.mjs      # finds faces that would flicker, flipped faces and stretched textures (add: open, for open doors)
node flicker.mjs        # moves the camera a few millimetres in every room and counts jumping pixels, needs Chromium
node sculptview.mjs figures.mjs out.jpg   # draws single figures and props on a plain background, needs Chromium
node atlas.mjs          # redraws posters and labels, needs Chromium (set CHROME=path)
node shots.mjs ../previews views
```

The figures (skeleton, Gary, the patient on the slab, arms, hands, feet, skulls) and the clothes are in `bodies.mjs`, sculpted with `sculpt.mjs`. The first build sculpts them all and takes a minute longer; after that they come from `source/.cache`.

`textures.py` and `extract_textures.py` made the texture set from the kit. The finished textures are included, so they are not needed for a build.

## Credits

- Characters and artwork belong to Spectralvania. Made for the Spectralvania town.
- Craft learned from davethegun’s buildings. None of their geometry, code or drawings are used.
- Textures: Rock Face by Greg Zaal and Dario Barresi, Rough Wood by Rob Tuytel, both Poly Haven, CC0. Slate, iron and moss from the Spectralvania town textures. The rest was made for this building.
- Font: Special Elite by Astigmatic, Apache License 2.0.
- Browser page: three.js and three-mesh-bvh, MIT.
