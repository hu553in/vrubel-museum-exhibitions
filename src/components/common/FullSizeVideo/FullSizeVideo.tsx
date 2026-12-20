import { type CSSProperties, type Ref, useRef } from 'react';

import Loading from '@/components/common/Loading/Loading';
import usePageVisibility from '@/hooks/usePageVisibility';
import useVideoPlaybackState from '@/hooks/useVideoPlaybackState';
import getAppRootElement from '@/utils/getAppRootElement';

import styles from './style.module.css';

interface Source {
  src: string;
  mimeType: string;
  mimeTypeUserReadable: string;
}

type FitMode = 'cover' | 'contain';

interface Props {
  sources?: Source[];
  onEnded?: () => void;
  autoPlay?: boolean;
  muted?: boolean;
  controls?: boolean;
  objectFit?: FitMode;
  loop?: boolean;
  oneHundredPercentHeight?: boolean;
  style?: CSSProperties;
  ariaLabel?: string;
  ref?: Ref<HTMLVideoElement>;
}

function FullSizeVideo(props: Props) {
  const {
    ref,
    sources = [],
    onEnded,
    autoPlay = true,
    muted = true,
    controls = false,
    objectFit = 'cover',
    loop = false,
    oneHundredPercentHeight = true,
    style,
    ariaLabel,
  } = props;

  const localRef = useRef<HTMLVideoElement | null>(null);
  const setVideoRef = (node: HTMLVideoElement | null) => {
    localRef.current = node;

    if (typeof ref === 'function') {
      ref(node);
      return;
    }

    if (ref) {
      ref.current = node;
    }
  };

  const isVisible = usePageVisibility();
  const { loading, error, handleError, handlePlaybackReady, handleMetadataReady } =
    useVideoPlaybackState({
      autoPlay,
      isVisible,
      videoRef: localRef,
    });

  const rootElement = getAppRootElement();
  const { clientHeight: rootElementHeight } = rootElement ?? {};

  if (!rootElement || sources.length === 0) {
    return null;
  }

  return error ? (
    <p className={styles['errorMessage']}>
      Невозможно воспроизвести видео, но вы можете попробовать его скачать:
      {sources.map(source => (
        <span key={source.src}>
          <br />
          <a href={source.src} className={styles['videoLink']}>
            {source.mimeTypeUserReadable}
          </a>
        </span>
      ))}
    </p>
  ) : (
    <>
      {loading && <Loading />}
      {/* oxlint-disable-next-line jsx-a11y/media-has-caption -- Ambient museum painting videos have no spoken dialogue to caption. */}
      <video
        className={styles['fullSizeVideo']}
        autoPlay={autoPlay}
        muted={autoPlay || muted}
        onEnded={onEnded}
        controls={controls}
        disablePictureInPicture
        controlsList='nodownload nofullscreen'
        preload='metadata'
        onLoadedMetadata={handleMetadataReady}
        onLoadedData={handleMetadataReady}
        onCanPlay={handleMetadataReady}
        onCanPlayThrough={handlePlaybackReady}
        onError={handleError}
        onPlay={handlePlaybackReady}
        style={{
          objectFit,
          maxHeight: rootElementHeight,
          ...(oneHundredPercentHeight ? { height: '100%' } : {}),
          ...style,
        }}
        playsInline
        ref={setVideoRef}
        loop={loop}
        aria-label={ariaLabel}
        tabIndex={controls ? undefined : -1}
      >
        {sources.map(source => (
          <source key={source.src} src={source.src} type={source.mimeType} />
        ))}
      </video>
    </>
  );
}

export default FullSizeVideo;
