import { lazy, Suspense } from "react";
import LoaderOverlay from "../ui/LoaderOverlay";

const IntroZone = lazy(() => import("../zones/IntroZone"));
const GalleryZone = lazy(() => import("../zones/GalleryZone"));
const LabZone = lazy(() => import("../zones/LabZone"));

type Props = {
  activeZone: string;
  isMobile: boolean;
};

function SceneRouter({ activeZone, isMobile }: Props) {
  return (
    <Suspense fallback={<LoaderOverlay />}>
      {activeZone === "intro" && <IntroZone isMobile={isMobile} />}
      {activeZone === "gallery" && <GalleryZone isMobile={isMobile} />}
      {activeZone === "lab" && <LabZone isMobile={isMobile} />}
    </Suspense>
  );
}

export default SceneRouter;
