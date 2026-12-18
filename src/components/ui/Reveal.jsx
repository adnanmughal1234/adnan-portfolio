import React from "react";
import useInView from "../../hooks/useInView";
import { animation } from "../../config";

/**
 * Fades + slides its content in the first time it scrolls into view.
 * Uses only opacity/transform (GPU friendly). Disabled for reduced-motion users via CSS.
 */
const Reveal = ({ as: Tag = "div", index = 0, className = "", style, children, ...rest }) => {
  const [ref, inView] = useInView({ once: true, rootMargin: "0px 0px -10% 0px" });
  const delay = Math.min(index * animation.staggerMs, animation.maxStaggerMs);

  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? "is-visible" : ""} ${className}`}
      style={{
        "--reveal-delay": `${delay}ms`,
        "--reveal-duration": `${animation.revealDurationMs}ms`,
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
