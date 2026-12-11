export function ClosingSurface({ children, className = '', ...props }) {
  return <div {...props} className={`corporate-ending ${className}`.trim()}>{children}</div>;
}
