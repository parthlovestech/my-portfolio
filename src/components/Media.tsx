import { useState } from "react";

interface MediaProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  contain?: boolean;
}

export default function Media({
  src,
  alt,
  className = "",
  eager = false,
  contain = false,
}: MediaProps) {
  const [failed, setFailed] = useState(false);

  if (!src) return null;

  if (failed) {
    if (!import.meta.env.DEV) return null;

    return (
      <div className={`media-placeholder ${className}`}>
        <span>Image not added yet</span>
        <small>{src}</small>
      </div>
    );
  }

  return (
    <div className={`media ${className}`}>
      <img
        src={`${import.meta.env.BASE_URL}images/${src}`}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        style={{ objectFit: contain ? "contain" : "cover" }}
        onError={() => setFailed(true)}
      />
    </div>
  );
}