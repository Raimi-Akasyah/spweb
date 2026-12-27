"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Play, Volume2, VolumeX } from "lucide-react";
import { publicAssetPath } from "@/lib/public-asset";
import { useLanguage } from "@/components/language-provider";

export type CarouselVideo = { src: string; labelMs: string; labelEn: string; fallbackSrc?: string };

const portfolioVideos: CarouselVideo[] = [
  { src: "/videos/portfolio-01.mp4", fallbackSrc: "/images/event-syafiq-izzaty.jpg", labelMs: "Video Portfolio 1", labelEn: "Portfolio Video 1" },
  { src: "/videos/portfolio-02.mp4", fallbackSrc: "/images/event-ismal-farhan.jpg", labelMs: "Video Portfolio 2", labelEn: "Portfolio Video 2" },
  { src: "/videos/portfolio-03.mp4", fallbackSrc: "/images/event-arisa-hakim.jpg", labelMs: "Video Portfolio 3", labelEn: "Portfolio Video 3" },
  { src: "/videos/portfolio-whatsapp-2026-12-27.mp4", fallbackSrc: "/images/event-syafiq-izzaty-02.jpg", labelMs: "Video Portfolio 4", labelEn: "Portfolio Video 4" },
];

function SidePreview({ src, fallbackSrc }: { src: string; fallbackSrc: string }) {
  const [poster, setPoster] = useState("");

  useEffect(() => {
    const video = document.createElement("video");
    const canvas = document.createElement("canvas");
    let cancelled = false;

    function seekToPreviewFrame() {
      if (cancelled || !Number.isFinite(video.duration) || video.duration <= 0) return;
      video.currentTime = Math.min(video.duration * 0.5, video.duration - 0.1);
    }

    function capturePreviewFrame() {
      if (cancelled || !video.videoWidth || !video.videoHeight) return;
      canvas.width = Math.max(320, Math.min(video.videoWidth, 720));
      canvas.height = Math.round(canvas.width * (video.videoHeight / video.videoWidth));
      const context = canvas.getContext("2d");
      if (!context) return;
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      setPoster(canvas.toDataURL("image/jpeg", 0.82));
    }

    video.muted = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.src = publicAssetPath(src);
    video.addEventListener("loadedmetadata", seekToPreviewFrame);
    video.addEventListener("seeked", capturePreviewFrame);
    video.load();

    return () => {
      cancelled = true;
      video.removeAttribute("src");
      video.load();
    };
  }, [src]);

  if (poster) {
    return <Image src={poster} alt="" fill unoptimized sizes="(max-width: 800px) 32vw, 42vw" aria-hidden="true" />;
  }

  return <Image src={publicAssetPath(fallbackSrc)} alt="" fill sizes="(max-width: 800px) 32vw, 42vw" aria-hidden="true" />;
}

export function VideoCarousel({
  videos = portfolioVideos,
  className = "",
  showSides = true,
}: {
  videos?: CarouselVideo[];
  className?: string;
  showSides?: boolean;
}) {
  const { language } = useLanguage();
  const bm = language === "bm";
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [needsPlay, setNeedsPlay] = useState(false);
  const activeVideoRef = useRef<HTMLVideoElement>(null);

  const previousIndex = (activeIndex - 1 + videos.length) % videos.length;
  const nextIndex = (activeIndex + 1) % videos.length;

  useEffect(() => {
    const video = activeVideoRef.current;
    if (!video) return;
    setNeedsPlay(false);
    video.currentTime = 0;
    void video.play().catch(() => {
      if (activeVideoRef.current === video) setNeedsPlay(true);
    });
  }, [activeIndex]);

  function showPrevious() {
    setActiveIndex(previousIndex);
  }

  function showNext() {
    setActiveIndex(nextIndex);
  }

  function toggleSound() {
    const video = activeVideoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  }

  function playVideo() {
    const video = activeVideoRef.current;
    if (!video) return;
    void video.play().catch(() => {
      if (activeVideoRef.current === video) setNeedsPlay(true);
    });
  }

  return (
    <div className={`video-carousel ${className}`} aria-label={bm ? "Karusel video" : "Video carousel"}>
      {showSides && (
        <button className="video-carousel__side video-carousel__side--left" type="button" onClick={showPrevious} aria-label={bm ? "Video sebelumnya" : "Previous video"}>
          <SidePreview src={videos[previousIndex].src} fallbackSrc={videos[previousIndex].fallbackSrc ?? "/images/photo-placeholder.svg"} />
        </button>
      )}
      <div className="video-carousel__active">
        <video
          ref={activeVideoRef}
          key={videos[activeIndex].src}
          src={publicAssetPath(videos[activeIndex].src)}
          muted={isMuted}
          autoPlay
          playsInline
          preload="metadata"
          poster={publicAssetPath(videos[activeIndex].fallbackSrc ?? "/images/photo-placeholder.svg")}
          onEnded={showNext}
          onPlay={() => setNeedsPlay(false)}
          onError={(event) => {
            if (activeVideoRef.current === event.currentTarget) setNeedsPlay(true);
          }}
          controls={needsPlay}
          aria-label={bm ? videos[activeIndex].labelMs : videos[activeIndex].labelEn}
        />
        {needsPlay && (
          <button className="video-carousel__play" type="button" onClick={playVideo}>
            <Play aria-hidden="true" />
            {bm ? "Tekan untuk mainkan video" : "Tap to play video"}
          </button>
        )}
        <button
          className="video-carousel__sound"
          type="button"
          onClick={toggleSound}
          aria-label={bm
            ? isMuted ? "Hidupkan bunyi video" : "Matikan bunyi video"
            : isMuted ? "Turn video sound on" : "Turn video sound off"}
          aria-pressed={!isMuted}
        >
          {isMuted ? <VolumeX aria-hidden="true" /> : <Volume2 aria-hidden="true" />}
        </button>
      </div>
      {showSides && (
        <button className="video-carousel__side video-carousel__side--right" type="button" onClick={showNext} aria-label={bm ? "Video seterusnya" : "Next video"}>
          <SidePreview src={videos[nextIndex].src} fallbackSrc={videos[nextIndex].fallbackSrc ?? "/images/photo-placeholder.svg"} />
        </button>
      )}
      <button className="video-carousel__arrow video-carousel__arrow--left" type="button" onClick={showPrevious} aria-label={bm ? "Video sebelumnya" : "Previous video"}>
        <ArrowLeft aria-hidden="true" />
      </button>
      <button className="video-carousel__arrow video-carousel__arrow--right" type="button" onClick={showNext} aria-label={bm ? "Video seterusnya" : "Next video"}>
        <ArrowRight aria-hidden="true" />
      </button>
      <div className="video-carousel__dots" aria-label={bm ? "Pemilihan video" : "Video selection"}>
        {videos.map((video, index) => (
          <button
            type="button"
            key={video.src}
            className={index === activeIndex ? "active" : ""}
            onClick={() => setActiveIndex(index)}
            aria-label={`${bm ? "Tunjukkan" : "Show"} ${bm ? video.labelMs : video.labelEn}`}
            aria-pressed={index === activeIndex}
          />
        ))}
      </div>
    </div>
  );
}
