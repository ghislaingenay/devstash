import { useState, useEffect } from "react";

/**
 * A custom hook that returns `true` once the component has mounted on the client.
 * This is useful for preventing hydration mismatches in Next.js by ensuring
 * certain components only render on the client-side.
 *
 * @returns {boolean} A boolean indicating if the component is mounted.
 */
export function useMounted() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  return mounted;
}
