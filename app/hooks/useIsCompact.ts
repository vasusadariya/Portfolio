import { useThree } from "@react-three/fiber";
import { isMobile } from "react-device-detect";

/**
 * True when the scene should use the compact (phone) layout: on phones, and
 * also on narrow or portrait desktop windows, where the wide layout gets
 * cropped at the edges. Only call this inside the <Canvas>.
 *
 * Touch behaviour (hover vs tap) should still check `isMobile`; this hook is
 * only about how much room there is on screen.
 */
export const useIsCompact = () => {
  const width = useThree((state) => state.size.width);
  const height = useThree((state) => state.size.height);
  return isMobile || width < 768 || width / Math.max(height, 1) < 0.8;
};
