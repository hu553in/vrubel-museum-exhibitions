import { useEffect, useState } from 'react';

const createInitialLoadingState = (itemsCount: number): boolean[] =>
  Array.from({ length: itemsCount }, () => true);

const useImageLoadingState = (itemsCount: number) => {
  const [loadingState, setLoadingState] = useState<boolean[]>(() =>
    createInitialLoadingState(itemsCount)
  );

  useEffect(() => {
    // oxlint-disable-next-line react-hooks/no-deriving-state-in-effects, react-hooks/set-state-in-effect -- Reset tracked loading flags when itemsCount changes.
    setLoadingState(createInitialLoadingState(itemsCount));
  }, [itemsCount]);

  const markImageAsLoaded = (index: number) => {
    setLoadingState(previousLoadingState => {
      if (
        index < 0 ||
        index >= previousLoadingState.length ||
        previousLoadingState[index] !== true
      ) {
        return previousLoadingState;
      }

      const nextLoadingState = [...previousLoadingState];
      nextLoadingState[index] = false;
      return nextLoadingState;
    });
  };

  const getImageLoadHandlers = (index: number) => ({
    onLoad: () => {
      markImageAsLoaded(index);
    },
    onError: () => {
      markImageAsLoaded(index);
    },
  });

  return {
    loading: loadingState.some(Boolean),
    markImageAsLoaded,
    getImageLoadHandlers,
  };
};

export default useImageLoadingState;
