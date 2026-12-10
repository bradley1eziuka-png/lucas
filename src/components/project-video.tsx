import { FANS_VIDEO } from "@/lib/work-media";

/**
 * Handyman project video: native controls, no autoplay, no loop. `preload="none"` means only
 * the small poster downloads until the visitor presses play. The fixed aspect-ratio box in
 * the parent keeps the page from shifting.
 */
export function ProjectVideo({ video = FANS_VIDEO }: { video?: typeof FANS_VIDEO }) {
  return (
    <video
      className="h-full w-full bg-foreground object-contain"
      controls
      playsInline
      preload="none"
      poster={video.poster}
      width={video.width}
      height={video.height}
      aria-label={video.description}
    >
      <source src={video.src} type="video/mp4" />
      Your browser can&rsquo;t play this video.
    </video>
  );
}
