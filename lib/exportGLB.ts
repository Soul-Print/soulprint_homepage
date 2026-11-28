import * as THREE from "three";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";

/**
 * Exports a given THREE.Object3D/Group as a binary .glb file
 * and triggers an immediate browser download.
 * Ensures meshes retain identifiers like BODY and PRINT_SURFACE for finish-swapping.
 */
export async function exportObjectToGLB(
  object: THREE.Object3D,
  filename: string
): Promise<void> {
  const exporter = new GLTFExporter();

  return new Promise((resolve, reject) => {
    try {
      exporter.parse(
        object,
        (result) => {
          if (result instanceof ArrayBuffer) {
            saveArrayBuffer(result, filename.endsWith(".glb") ? filename : `${filename}.glb`);
            resolve();
          } else {
            // In case binary: false returned a JSON object
            const output = JSON.stringify(result, null, 2);
            saveString(output, filename.endsWith(".gltf") ? filename : `${filename}.gltf`);
            resolve();
          }
        },
        (error) => {
          console.error("An error occurred while exporting GLB:", error);
          reject(error);
        },
        {
          binary: true,
          includeCustomExtensions: true,
        }
      );
    } catch (err) {
      reject(err);
    }
  });
}

function saveArrayBuffer(buffer: ArrayBuffer, filename: string): void {
  const blob = new Blob([buffer], { type: "application/octet-stream" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(link.href);
}

function saveString(text: string, filename: string): void {
  const blob = new Blob([text], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(link.href);
}
