export default function RegistrationAction({ children, className = '', href, type = 'button', ...props }) {
  const Action = href ? 'a' : 'button';

  return (
    <Action
      {...props}
      {...(href ? { href } : { type })}
      className={`layered-action gradient-action registration-cta ${className}`.trim()}
    >
      <span className="gradient-action-surface" aria-hidden="true" />
      <span className="gradient-action-accent" aria-hidden="true" />
      <span className="gradient-action-light" aria-hidden="true" />
      <span className="layered-action-content">
        <span className="registration-action-label">{children}</span>
        <svg data-icon="inline-end" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 7h10v10M7 17 17 7" />
        </svg>
      </span>
    </Action>
  );
}
