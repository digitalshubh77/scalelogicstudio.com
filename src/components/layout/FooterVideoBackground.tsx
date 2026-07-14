"use client";

const FOOTER_VIDEO =
  "https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-solar-panel-installation-4288-large.mp4";

export function FooterVideoBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="h-full w-full scale-105 object-cover opacity-45"
        aria-hidden
      >
        <source src={FOOTER_VIDEO} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-[#030810]/75" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#030810] via-[#0b1524]/70 to-[#0b1524]/50" />
    </div>
  );
}
