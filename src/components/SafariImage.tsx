import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";
import fallbackPhoto from "../assets/images/maasai_mara_hero_1796104885080.jpg";

type SafariImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "onError" | "onLoad"> & {
  src: string;
  alt: string;
  /** Optional tone for placeholder surface while loading. */
  surface?: "dark" | "light";
  /** Disable subtle load fade when parent manages crossfade opacity directly. */
  disableLoadFade?: boolean;
};

/**
 * Resilient photograph renderer with non-blank surface placeholder,
 * smooth load reveal, and bundled local fallback on external image failure.
 */
export default function SafariImage({
  src,
  alt,
  className = "",
  surface = "dark",
  disableLoadFade = false,
  loading = "lazy",
  decoding = "async",
  ...rest
}: SafariImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [resolvedSrc, setResolvedSrc] = useState(src);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setResolvedSrc(src);
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  const handleLoad = () => {
    setLoaded(true);
  };

  const handleError = () => {
    if (resolvedSrc !== fallbackPhoto) {
      setResolvedSrc(fallbackPhoto);
    } else {
      setLoaded(true);
    }
  };

  return (
    <img
      ref={imgRef}
      src={resolvedSrc}
      alt={alt}
      loading={loading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      onLoad={handleLoad}
      onError={handleError}
      className={`${
        surface === "dark" ? "bg-ink-soft" : "bg-parchment-deep"
      } ${
        disableLoadFade
          ? ""
          : `transition-opacity duration-[240ms] ease-out motion-reduce:transition-none ${
              loaded ? "opacity-100" : "opacity-0"
            }`
      } ${className}`}
      {...rest}
    />
  );
}
