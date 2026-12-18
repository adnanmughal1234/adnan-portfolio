import React from "react";

const variants = {
  primary:
    "bg-gradient-to-r from-brand-500 to-brand2-600 text-white shadow-lg shadow-brand-600/30 hover:brightness-110",
  outline: "border border-brand-400/60 text-brand-300 hover:bg-brand-400/10",
  light: "bg-white/90 text-slate-900 shadow hover:bg-white",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
};

/** Link styled as a button. External links open in a new tab safely. */
const ButtonLink = ({
  href,
  variant = "primary",
  size = "md",
  external = false,
  className = "",
  children,
  ...rest
}) => (
  <a
    href={href}
    className={`btn ${variants[variant]} ${sizes[size]} ${className}`}
    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    {...rest}
  >
    {children}
  </a>
);

export default ButtonLink;
