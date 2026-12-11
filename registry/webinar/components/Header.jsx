export default function Header() {
  return (
    <header className="executive-header">
      <div className="top executive-navbar" data-hidden="false">
        <div className="wrap executive-nav-body" data-compact="false">
          <a className="logo executive-nav-brand" aria-label="Michigan — início" href="#topo">
            <img className="michigan-official-brand" src="/assets/images/michigan-official.svg" alt="Michigan" width="145" height="29" />
          </a>
          <div className="top-right">
            <span className="registration-closed-status">Inscrições encerradas</span>
          </div>
        </div>
      </div>
    </header>
  );
}
