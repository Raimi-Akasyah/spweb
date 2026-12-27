"use client";

import { useEffect, useRef, useState, type SyntheticEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { publicAssetPath } from "@/lib/public-asset";
import { useLanguage } from "@/components/language-provider";

export type CarouselVideo = { src: string; labelMs: string; labelEn: string };

const portfolioVideos: CarouselVideo[] = [
  { src: "/videos/portfolio-01.mp4", labelMs: "Video Portfolio 1", labelEn: "Portfolio Video 1" },
  { src: "/videos/portfolio-02.mp4", labelMs: "Video Portfolio 2", labelEn: "Portfolio Video 2" },
  { src: "/videos/portfolio-03.mp4", labelMs: "Video Portfolio 3", labelEn: "Portfolio Video 3" },
  { src: "/videos/portfolio-04.mp4", labelMs: "Video Portfolio 4", labelEn: "Portfolio Video 4" },
];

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
  const activeVideoRef = useRef<HTMLVideoElement>(null);

  const previousIndex = (activeIndex - 1 + videos.length) % videos.length;
  const nextIndex = (activeIndex + 1) % videos.length;

  useEffect(() => {
    const video = activeVideoRef.current;
    if (!video) return;
    video.currentTime = 0;
    void video.play().catch(() => {});
  }, [activeIndex]);

  function showPrevious() {
    setActiveIndex(previousIndex);
  }

  function showNext() {
    setActiveIndex(nextIndex);
  }

  function setStaticPreview(event: SyntheticEvent<HTMLVideoElement>) {
    const video = event.currentTarget;
    if (!Number.isFinite(video.duration) || video.duration <= 0) return;
    const previewTime = Math.min(3, video.duration * 0.15);
    video.currentTime = previewTime;
  }

  return (
    <div className={`video-carousel ${className}`} aria-label={bm ? "Karusel video" : "Video carousel"}>
      {showSides && (
        <button className="video-carousel__side video-carousel__side--left" type="button" onClick={showPrevious} aria-label={bm ? "Video sebelumnya" : "Previous video"}>
          <video src={publicAssetPath(videos[previousIndex].src)} muted preload="auto" playsInline onLoadedMetadata={setStaticPreview} aria-hidden="true" />
        </button>
      )}
      <div className="video-carousel__active">
        <video
          ref={activeVideoRef}
          key={videos[activeIndex].src}
          src={publicAssetPath(videos[activeIndex].src)}
          muted
          autoPlay
          playsInline
          preload="auto"
          onEnded={showNext}
          aria-label={bm ? videos[activeIndex].labelMs : videos[activeIndex].labelEn}
        />
      </div>
      {showSides && (
        <button className="video-carousel__side video-carousel__side--right" type="button" onClick={showNext} aria-label={bm ? "Video seterusnya" : "Next video"}>
          <video src={publicAssetPath(videos[nextIndex].src)} muted preload="auto" playsInline onLoadedMetadata={setStaticPreview} aria-hidden="true" />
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
