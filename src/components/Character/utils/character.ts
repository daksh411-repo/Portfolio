import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = () => {
    return new Promise<GLTF | null>(async (resolve, reject) => {
      try {
        const encryptedBlob = await decryptFile(
          "/models/character.enc",
          "Character3D#@"
        );
        const blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));

        let character: THREE.Object3D;
        loader.load(
          blobUrl,
          async (gltf) => {
            character = gltf.scene;
            await renderer.compileAsync(character, camera, scene);
            character.traverse((child: any) => {
              if (child.isMesh) {
                const mesh = child as THREE.Mesh;
                child.castShadow = true;
                child.receiveShadow = true;
                mesh.frustumCulled = true;
                
                // Change the model colors to match the theme (black and light purple)
                if (mesh.name === "BODY.SHIRT") {
                  if (!Array.isArray(mesh.material)) {
                    mesh.material = mesh.material.clone();
                    (mesh.material as THREE.MeshStandardMaterial).color.setHex(0x0cb298); // Dark green
                  }
                } else if (mesh.name === "Pant") {
                  if (!Array.isArray(mesh.material)) {
                    mesh.material = mesh.material.clone();
                    (mesh.material as THREE.MeshStandardMaterial).color.setHex(0x151515); // Dark grey
                  }
                } else if (mesh.name === "Shoe" || mesh.name === "Sole") {
                  if (!Array.isArray(mesh.material)) {
                    mesh.material = mesh.material.clone();
                    (mesh.material as THREE.MeshStandardMaterial).color.setHex(0x0b080c); // Background color
                  }
                } else if (mesh.name === "hair") {
                  if (!Array.isArray(mesh.material)) {
                    mesh.material = mesh.material.clone();
                    (mesh.material as THREE.MeshStandardMaterial).color.setHex(0x000000); // Black hair
                  }
                } else if (!Array.isArray(mesh.material) && mesh.material.name === "default") {
                  // Anything else using the 'default' material is part of the skin (Face, Neck, Hands, Ears, etc.)
                  mesh.material = mesh.material.clone();
                  (mesh.material as THREE.MeshStandardMaterial).color.setHex(0xe0ac69); // Natural skin tone
                }
              }
            });
            resolve(gltf);
            setCharTimeline(character, camera);
            setAllTimeline();
            character!.getObjectByName("footR")!.position.y = 3.36;
            character!.getObjectByName("footL")!.position.y = 3.36;
            dracoLoader.dispose();
          },
          undefined,
          (error) => {
            console.error("Error loading GLTF model:", error);
            reject(error);
          }
        );
      } catch (err) {
        reject(err);
        console.error(err);
      }
    });
  };

  return { loadCharacter };
};

export default setCharacter;
