import type { LightProfile } from "../store/useExperienceStore";

type Props = {
  profile: LightProfile;
  shadowsEnabled?: boolean;
};

function Lights({ profile, shadowsEnabled = true }: Props) {
  return (
    <>
      <ambientLight intensity={profile.ambient} />
      <directionalLight
        position={[5, 8, 5]}
        intensity={profile.key}
        color={profile.fillColor}
        castShadow={shadowsEnabled}
        shadow-mapSize-width={shadowsEnabled ? 1024 : 256}
        shadow-mapSize-height={shadowsEnabled ? 1024 : 256}
      />
      <pointLight position={[-3, 2, -4]} intensity={profile.fill} color={profile.accentColor} distance={12} />
      <spotLight
        position={[0, 8, 0]}
        intensity={profile.key * 1.1}
        angle={0.45}
        penumbra={0.35}
        castShadow={shadowsEnabled}
        color={profile.accentColor}
      />
    </>
  );
}

export default Lights;
