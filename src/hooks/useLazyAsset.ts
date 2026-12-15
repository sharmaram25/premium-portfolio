import { useMemo } from "react";
import { useGLTF, GLTF } from "@react-three/drei";
import { clampTextureSize } from "../utils/textureLimiter";

// Loads GLTF lazily with DRACO decoding; limits texture sizes to stay light on slow networks.
export function useLazyGLTF(url: string, maxTextureSize = 2048): GLTF {
  const gltf = useGLTF(url, true); // true enables DRACO loader from the default CDN

  useMemo(() => {
    gltf.scene.traverse((child: any) => {
      if (!child.isMesh || !child.material) return;
      const materials = Array.isArray(child.material) ? child.material : [child.material];
      materials.forEach((mat: any) => {
        ["map", "normalMap", "roughnessMap", "metalnessMap", "aoMap", "emissiveMap"].forEach((key) => {
          const tex = mat[key];
          if (tex) clampTextureSize(tex, maxTextureSize);
        });
      });
    });
  }, [gltf, maxTextureSize]);

  return useMemo(() => gltf, [gltf]);
}

export const preloadGLTF = useGLTF.preload;
