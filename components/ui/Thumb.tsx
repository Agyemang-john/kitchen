import { mediaUrl } from "@/lib/format";

/** Image thumbnail with a tasteful emoji fallback when no media is uploaded. */
export default function Thumb({
  src,
  alt,
  emoji = "🛒",
  className = "",
}: {
  src: string | null;
  alt: string;
  emoji?: string;
  className?: string;
}) {
  const url = mediaUrl(src);
  if (url) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={url} alt={alt} className={`object-cover ${className}`} />;
  }
  return (
    <div
      className={`flex items-center justify-center bg-gradient-to-br from-wm-sky/60 to-white text-4xl ${className}`}
      aria-hidden
    >
      {emoji}
    </div>
  );
}
