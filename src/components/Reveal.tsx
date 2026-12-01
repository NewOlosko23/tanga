import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

type RevealProps = {
  children: ReactNode;
  /** Stagger delay in ms between siblings. */
  delay?: number;
  className?: string;
  style?: CSSProperties;
  id?: string;
};

/**
 * Initial scroll reveal: opacity 0 to 1 plus a subtle 10px rise over 240ms ease-out,
 * staggered via `delay` (~30ms steps). Never blocks interaction, runs once.
 * Reduced motion is handled in CSS (fade only, no transform).
 */
export default function Reveal({
  children,
  delay = 0,
  className = "",
  style,
  id,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            io.disconnect();
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      id={id}
      className={`reveal ${inView ? "is-in" : ""} ${className}`}
      style={{ ...style, transitionDelay: inView && delay ? `${delay}ms` : undefined }}
    >
      {children}
    </div>
  );
}
