"use client";
import "../assets/sass/videoplayer.scss";
import { useEffect, useRef, useState } from "react";
import { FaPlay,FaPause,FaVolumeMute,FaVolumeUp,FaExpand,FaCompress} from "react-icons/fa";

export default function VideoPlayer({
  videoUrl,
  lang,
  poster,
}: {
  videoUrl: string;
  lang: string;
  poster?: string;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const togglePlay = () => {
    if (!videoRef.current) return;

    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    const nextMuted = !videoRef.current.muted;
    videoRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const toggleFullscreen = async () => {
    const target = wrapperRef.current || videoRef.current;
    if (!target) return;

    try {
      if (!document.fullscreenElement) {
        await target.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (err) {
      console.error("Fullscreen error:", err);
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  if (!videoUrl) return null;

  const isAz = lang === "az";

  return (
    <div ref={wrapperRef} className="custom-video-wrapper">
      <video
        ref={videoRef}
        src={videoUrl}
        poster={poster}
        preload="metadata"
        playsInline
        muted={isMuted}
        className="videotour"
        onClick={togglePlay}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      />

      <div className="video-top-actions">
        <button
          type="button"
          onClick={toggleMute}
          className="video-action-btn"
          aria-label={
            isAz
              ? isMuted
                ? "Səsi aç"
                : "Səsi bağla"
              : isMuted
              ? "Unmute video"
              : "Mute video"
          }
          title={
            isAz
              ? isMuted
                ? "Səsi aç"
                : "Səsi bağla"
              : isMuted
              ? "Unmute"
              : "Mute"
          }
        >
          {isMuted ? <FaVolumeMute /> : <FaVolumeUp />}
        </button>

        <button
          type="button"
          onClick={toggleFullscreen}
          className="video-action-btn"
          aria-label={
            isAz
              ? isFullscreen
                ? "Tam ekrandan çıx"
                : "Tam ekran"
              : isFullscreen
              ? "Exit fullscreen"
              : "Fullscreen"
          }
          title={
            isAz
              ? isFullscreen
                ? "Tam ekrandan çıx"
                : "Tam ekran"
              : isFullscreen
              ? "Exit fullscreen"
              : "Fullscreen"
          }
        >
          {isFullscreen ? <FaCompress /> : <FaExpand />}
        </button>
      </div>

      <button
        type="button"
        onClick={togglePlay}
        className="custom-play-btn"
        aria-label={
          isAz
            ? isPlaying
              ? "Videonu dayandır"
              : "Videonu oynat"
            : isPlaying
            ? "Pause video"
            : "Play video"
        }
      >
        <span className="icon-box">
          {isPlaying ? <FaPause /> : <FaPlay />}
        </span>
      </button>
    </div>
  );
}