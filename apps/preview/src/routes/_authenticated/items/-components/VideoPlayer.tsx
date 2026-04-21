import { useRef, useState, useCallback, useEffect } from 'react';
import {
  Box,
  IconButton,
  Typography,
  Slider,
  Stack,
  Tooltip,
  styled,
} from '@mui/material';
import {
  PlayArrow,
  Pause,
  VolumeUp,
  VolumeOff,
  Fullscreen,
  FullscreenExit,
  Forward10,
  Replay10,
  ChatBubble,
} from '@mui/icons-material';

export interface FeedbackMark {
  id: string;
  timestampSec: number;
  label: string;
}

interface VideoPlayerProps {
  src: string;
  feedbackMarks?: FeedbackMark[];
  onTimeUpdate?: (currentTime: number) => void;
  onMarkClick?: (mark: FeedbackMark) => void;
}

const formatTime = (seconds: number): string => {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
};

export const VideoPlayer = ({
  src,
  feedbackMarks = [],
  onTimeUpdate,
  onMarkClick,
}: VideoPlayerProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const lastStateUpdateRef = useRef<number>(0);
  const onTimeUpdateRef = useRef(onTimeUpdate);
  onTimeUpdateRef.current = onTimeUpdate;

  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [muted, setMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    cancelAnimationFrame(rafRef.current);
    setPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    if (progressFillRef.current) {
      progressFillRef.current.style.width = '0%';
    }
  }, [src]);

  const flushTimeState = useCallback((time: number) => {
    setCurrentTime(time);
    onTimeUpdateRef.current?.(time);
  }, []);

  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
      flushTimeState(v.currentTime);
    }
  }, [flushTimeState]);

  const tick = useCallback(() => {
    const v = videoRef.current;
    if (!v || v.paused) return;
    const t = v.currentTime;
    const d = v.duration || 1;
    if (progressFillRef.current) {
      progressFillRef.current.style.width = `${(t / d) * 100}%`;
    }
    const now = performance.now();
    if (now - lastStateUpdateRef.current >= 250) {
      lastStateUpdateRef.current = now;
      flushTimeState(t);
    }
    rafRef.current = requestAnimationFrame(tick);
  }, [flushTimeState]);

  useEffect(() => {
    if (playing) {
      lastStateUpdateRef.current = 0;
      rafRef.current = requestAnimationFrame(tick);
    }
    return () => cancelAnimationFrame(rafRef.current);
  }, [playing, tick]);

  const handleLoadedMetadata = useCallback(() => {
    const v = videoRef.current;
    if (v) setDuration(v.duration);
  }, []);

  const syncProgressFill = useCallback((time: number, dur: number) => {
    if (progressFillRef.current) {
      progressFillRef.current.style.width = `${(time / (dur || 1)) * 100}%`;
    }
  }, []);

  const handleSeek = useCallback((_: Event, value: number | number[]) => {
    const v = videoRef.current;
    if (!v) return;
    const t = value as number;
    v.currentTime = t;
    setCurrentTime(t);
    syncProgressFill(t, v.duration);
  }, [syncProgressFill]);

  const handleVolumeChange = useCallback((_: Event, value: number | number[]) => {
    const v = videoRef.current;
    if (!v) return;
    const vol = value as number;
    v.volume = vol;
    setVolume(vol);
    setMuted(vol === 0);
  }, []);

  const toggleMute = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  }, []);

  const skip = useCallback((seconds: number) => {
    const v = videoRef.current;
    if (!v) return;
    const t = Math.min(Math.max(v.currentTime + seconds, 0), v.duration);
    v.currentTime = t;
    setCurrentTime(t);
    syncProgressFill(t, v.duration);
  }, [syncProgressFill]);

  const toggleFullscreen = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  }, []);

  useEffect(() => {
    const handler = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handler);
    return () => document.removeEventListener('fullscreenchange', handler);
  }, []);

  return (
    <PlayerRoot ref={containerRef}>
      <VideoArea onClick={togglePlay}>
        <video
          ref={videoRef}
          src={src}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={() => {
            setPlaying(false);
            if (videoRef.current) flushTimeState(videoRef.current.currentTime);
          }}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            display: 'block',
          }}
        />

        {!playing && (
          <PlayOverlay>
            <Box sx={{
              width: 72,
              height: 72,
              borderRadius: '50%',
              bgcolor: 'rgba(25, 118, 210, 0.9)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backdropFilter: 'blur(8px)',
              transition: 'transform 0.2s',
              '&:hover': { transform: 'scale(1.1)' },
            }}>
              <PlayArrow sx={{ fontSize: 40, color: '#fff' }} />
            </Box>
          </PlayOverlay>
        )}
      </VideoArea>

      <ControlsSection>
        <ProgressTrack>
          <ProgressFill ref={progressFillRef} />
          <Slider
            value={currentTime}
            min={0}
            max={duration || 1}
            step={0.1}
            onChange={handleSeek}
            sx={{
              position: 'absolute',
              top: '50%',
              left: 0,
              right: 0,
              transform: 'translateY(-50%)',
              color: 'transparent',
              p: 0,
              height: '100%',
              '& .MuiSlider-thumb': {
                width: 14,
                height: 14,
                bgcolor: '#1976d2',
                boxShadow: '0 0 8px rgba(25,118,210,0.6)',
                opacity: 0,
                transition: 'opacity 0.2s',
              },
              '& .MuiSlider-rail, & .MuiSlider-track': { display: 'none' },
              '&:hover .MuiSlider-thumb': { opacity: 1 },
            }}
          />

          {feedbackMarks.map((mark) => {
            const pos = duration > 0 ? (mark.timestampSec / duration) * 100 : 0;
            return (
              <Tooltip
                key={mark.id}
                title={
                  <Stack direction="row" spacing={0.5} alignItems="center">
                    <ChatBubble sx={{ fontSize: 12 }} />
                    <span>{mark.label} — {formatTime(mark.timestampSec)}</span>
                  </Stack>
                }
                arrow
                placement="top"
              >
                <FeedbackMarker
                  style={{ left: `${pos}%` }}
                  onClick={(e) => {
                    e.stopPropagation();
                    const v = videoRef.current;
                    if (v) {
                      v.currentTime = mark.timestampSec;
                      setCurrentTime(mark.timestampSec);
                      syncProgressFill(mark.timestampSec, v.duration);
                    }
                    onMarkClick?.(mark);
                  }}
                />
              </Tooltip>
            );
          })}
        </ProgressTrack>

        <ControlsBar>
          <Stack direction="row" alignItems="center" spacing={0.5}>
            <ControlBtn onClick={() => skip(-10)} size="small">
              <Replay10 sx={{ fontSize: 20 }} />
            </ControlBtn>
            <ControlBtn onClick={togglePlay}>
              {playing
                ? <Pause sx={{ fontSize: 28 }} />
                : <PlayArrow sx={{ fontSize: 28 }} />
              }
            </ControlBtn>
            <ControlBtn onClick={() => skip(10)} size="small">
              <Forward10 sx={{ fontSize: 20 }} />
            </ControlBtn>

            <Stack direction="row" alignItems="center" spacing={0.5} sx={{ ml: 1 }}>
              <ControlBtn onClick={toggleMute} size="small">
                {muted || volume === 0
                  ? <VolumeOff sx={{ fontSize: 18 }} />
                  : <VolumeUp sx={{ fontSize: 18 }} />
                }
              </ControlBtn>
              <Slider
                value={muted ? 0 : volume}
                min={0}
                max={1}
                step={0.01}
                onChange={handleVolumeChange}
                sx={{
                  width: 70,
                  color: '#1976d2',
                  '& .MuiSlider-thumb': { width: 12, height: 12 },
                  '& .MuiSlider-rail': { opacity: 0.3 },
                }}
              />
            </Stack>
          </Stack>

          <TimeDisplay>
            {formatTime(currentTime)} / {formatTime(duration)}
          </TimeDisplay>

          <Stack direction="row" alignItems="center" spacing={0.5}>
            {feedbackMarks.length > 0 && (
              <Stack direction="row" alignItems="center" spacing={0.5} sx={{ mr: 1 }}>
                <ChatBubble sx={{ fontSize: 14, color: '#f57c00' }} />
                <Typography sx={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', fontWeight: 600 }}>
                  {feedbackMarks.length}
                </Typography>
              </Stack>
            )}
            <ControlBtn onClick={toggleFullscreen} size="small">
              {isFullscreen
                ? <FullscreenExit sx={{ fontSize: 22 }} />
                : <Fullscreen sx={{ fontSize: 22 }} />
              }
            </ControlBtn>
          </Stack>
        </ControlsBar>
      </ControlsSection>
    </PlayerRoot>
  );
};

const PlayerRoot = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  height: '100%',
  minHeight: 0,
  backgroundColor: '#0a0a0a',
  /*  borderRadius: '12px', */
  overflow: 'hidden',
  userSelect: 'none',
  '&:fullscreen': { borderRadius: 0 },
});

const VideoArea = styled(Box)({
  position: 'relative',
  flex: 1,
  minHeight: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#000',
  cursor: 'pointer',
  overflow: 'hidden',
});

const PlayOverlay = styled(Box)({
  position: 'absolute',
  inset: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 2,
});

const ControlsSection = styled(Box)({
  flexShrink: 0,
  marginTop: '20px',
  backgroundColor: '#111318',
  borderTop: '1px solid rgba(255,255,255,0.06)',

});

const ProgressTrack = styled(Box)({
  position: 'relative',
  height: '6px',
  backgroundColor: 'rgba(255,255,255,0.15)',
  borderRadius: '2px',
  cursor: 'pointer',
  marginBottom: '8px',
  transition: 'height 0.15s',
  '&:hover': { height: '6px' },
});

const ProgressFill = styled('div')({
  position: 'absolute',
  top: 0,
  left: 0,
  width: 0,
  height: '100%',
  backgroundColor: '#1976d2',
  borderRadius: '2px',
  pointerEvents: 'none',
});

const FeedbackMarker = styled('div')({
  position: 'absolute',
  top: '50%',
  transform: 'translate(-50%, -50%)',
  width: '10px',
  height: '10px',
  borderRadius: '50%',
  backgroundColor: '#f57c00',
  border: '2px solid rgba(0,0,0,0.6)',
  cursor: 'pointer',
  zIndex: 4,
  boxShadow: '0 0 6px rgba(245,124,0,0.5)',
  transition: 'transform 0.15s, box-shadow 0.15s',
  '&:hover': {
    transform: 'translate(-50%, -50%) scale(1.4)',
    boxShadow: '0 0 12px rgba(245,124,0,0.8)',
  },
});

const ControlsBar = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
});

const ControlBtn = styled(IconButton)({
  color: 'rgba(255,255,255,0.85)',
  '&:hover': { color: '#fff', backgroundColor: 'rgba(255,255,255,0.08)' },
});

const TimeDisplay = styled(Typography)({
  fontFamily: 'monospace',
  fontSize: '12px',
  fontWeight: 600,
  color: 'rgba(255,255,255,0.6)',
  letterSpacing: '0.05em',
});
