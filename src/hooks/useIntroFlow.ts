import { useCallback, useEffect, useRef, useState } from 'react';

const TITLE_FADE_DELAY_MS = 2750;
const REDIRECT_DELAY_MS = 5000;

function useIntroFlow() {
  const [shouldShowTriptihVideo, setShouldShowTriptihVideo] = useState(true);
  const [shouldRedirectToGalos, setShouldRedirectToGalos] = useState(false);
  const [shouldNotFadeOutTriptihAndTitle, setShouldNotFadeOutTriptihAndTitle] = useState(true);
  const timeoutsRef = useRef<number[]>([]);

  const clearScheduledTimeouts = useCallback(() => {
    timeoutsRef.current.forEach(timeoutId => {
      window.clearTimeout(timeoutId);
    });
    timeoutsRef.current = [];
  }, []);

  const onVideoEnded = () => {
    if (!shouldShowTriptihVideo) {
      return;
    }

    clearScheduledTimeouts();
    setShouldShowTriptihVideo(false);
    timeoutsRef.current.push(
      window.setTimeout(() => {
        setShouldNotFadeOutTriptihAndTitle(false);
      }, TITLE_FADE_DELAY_MS),
      window.setTimeout(() => {
        setShouldRedirectToGalos(true);
      }, REDIRECT_DELAY_MS)
    );
  };

  useEffect(
    () => () => {
      clearScheduledTimeouts();
    },
    [clearScheduledTimeouts]
  );

  const handleWindowKeyDown = (event: KeyboardEvent) => {
    if (event.key === ' ' && event.code === 'Space' && shouldShowTriptihVideo) {
      event.preventDefault();
      onVideoEnded();
    }
  };

  return {
    shouldShowTriptihVideo,
    shouldRedirectToGalos,
    shouldNotFadeOutTriptihAndTitle,
    onVideoEnded,
    handleWindowKeyDown,
  };
}

export default useIntroFlow;
