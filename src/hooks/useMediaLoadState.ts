import { useEffect, useState } from 'react';

function useMediaLoadState(resetKey?: string) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // oxlint-disable-next-line react-hooks/set-state-in-effect -- Reset loading flag when resetKey changes.
    setLoading(true);
    // oxlint-disable-next-line react-hooks/exhaustive-effect-dependencies -- Intentionally re-run reset whenever resetKey changes.
  }, [resetKey]);

  return {
    loading,
    handleLoad: () => {
      setLoading(false);
    },
    handleError: () => {
      setLoading(false);
    },
  };
}

export default useMediaLoadState;
