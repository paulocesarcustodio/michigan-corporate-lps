export function Brand() {
  return (
    <span className="brand">
      <MichiganBrand />
      <span className="brand-divider" aria-hidden="true" />
      <ElProfessorBrand />
    </span>
  );
}

export function MichiganBrand({
  className = '',
  onLight = false,
}: {
  className?: string;
  onLight?: boolean;
}) {
  return (
    <img
      className={`michigan-official-brand ${className}`}
      src={
        onLight
          ? '/assets/michigan-official-dark.svg'
          : '/assets/michigan-official.svg'
      }
      alt="Michigan"
      width={145}
      height={29}
    />
  );
}

export function ElProfessorBrand({ onLight = false }: { onLight?: boolean }) {
  return (
    <img
      className="el-professor-official"
      src={onLight ? '/assets/el-professor-on-light.svg' : '/assets/el-professor-oficial.svg'}
      alt="El Professor"
      width={1200}
      height={574}
    />
  );
}
