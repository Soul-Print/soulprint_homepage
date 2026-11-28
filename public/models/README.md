# Soul Print 3D Models (.glb Asset Guide & Exporter)

By default, **Soul Print** renders built-in procedural 3D models with physical materials, zero network requests, and zero 404 errors.

## How to Generate .glb Models (Built-in Developer Exporter)

You can generate real, Blender-ready `.glb` files directly from the app without any modeling software:

1. Start the local development server:
   ```bash
   npm run dev
   ```
2. Open the homepage with the developer flag in your browser:
   ```
   http://localhost:3000/?dev=1
   ```
3. Scroll to the **Print Catalog** section.
4. Click **"Quick Preview & Specs"** on any category card.
5. In the modal toolbar, you will see a developer button: **"Export .glb"**.
6. Click it: the browser will immediately download a production-quality binary `.glb` file (e.g., `phone-cover.glb`, `mug-print.glb`, etc.).
7. Move the downloaded `.glb` file into this folder (`public/models/`).
8. In `data/categories.ts`, set that category's `glbPath`:
   ```ts
   modelConfig: {
     proceduralKey: "phone-cover",
     glbPath: "/models/phone-cover.glb", // <- set your path here
     // ...
   }
   ```
9. When `glbPath` is set and the file exists, the app automatically switches from the procedural model to your `.glb`!

## Expected File Names per Category

| Category ID | Expected Path | Procedural Key |
| --- | --- | --- |
| `phone-cover` | `/models/phone-cover.glb` | `phone-cover` |
| `mug-print` | `/models/mug-print.glb` | `mug-print` |
| `key-chain` | `/models/key-chain.glb` | `key-chain` |
| `water-bottle-print` | `/models/water-bottle-print.glb` | `water-bottle-print` |
| `t-shirt-print` | `/models/t-shirt-print.glb` | `t-shirt-print` |
| `pillow-print` | `/models/pillow-print.glb` | `pillow-print` |
| `teddy-bear-print` | `/models/teddy-bear-print.glb` | `teddy-bear-print` |
| `custom-gift-items-print` | `/models/custom-gift-items-print.glb` | `custom-gift-items-print` |
| `photo-frames` | `/models/photo-frames.glb` | `photo-frames` |

## Editing Exported Models in Blender & Re-importing

1. In Blender, select **File -> Import -> glTF 2.0 (.glb/.gltf)** and pick the exported file.
2. Edit geometry, add sculpted details, or tweak UVs.
3. Keep the naming conventions intact:
   - **`BODY`**: The main casing or product body that adapts to finish selections (glossy, matte, glass, wood, etc.).
   - **`PRINT_SURFACE`**: The specific face or plane mapped with the customer's custom photo.
4. Export from Blender:
   - **Format**: glTF 2.0 Binary (`.glb`)
   - **Transform**: `+Y Up` enabled, Apply Modifiers
   - **Scale**: Keep models around `0.15m - 0.35m` bounding size, centered at `(0, 0, 0)`.
5. Save the file back into `public/models/`.
