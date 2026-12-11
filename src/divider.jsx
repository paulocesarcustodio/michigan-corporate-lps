export function Divider({ orientation = 'horizontal', tone = 'dark' }) {
  return <span aria-hidden="true" className="corporate-divider" data-orientation={orientation} data-tone={tone} />;
}
