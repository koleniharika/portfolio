import { getYouTubeEmbedUrl } from "../utils/getYouTubeEmbedUrl";

const PlayIcon = () => (
  <svg viewBox="0 0 24 24">
    <path d="M8 5v14l11-7z" />
  </svg>
);

export default function VideoEmbed({ work }) {
  const embedUrl = getYouTubeEmbedUrl(work.link);

  if (embedUrl) {
    return (
      <iframe
        src={embedUrl}
        title={work.title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        loading="lazy"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          border: "none",
        }}
      />
    );
  }

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div className={`thumb ${work.gradClass}`} />
      <div className="category-pill">{work.category}</div>
      <div className="play" aria-hidden="true">
        <PlayIcon />
      </div>
      <div className="overlay">
        <div className="title">{work.title}</div>
      </div>
    </div>
  );
}
