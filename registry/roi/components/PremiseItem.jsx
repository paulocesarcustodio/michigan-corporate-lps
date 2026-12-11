export default function PremiseItem({ title, value, suffix, label, children }) {
  return (
    <li className="premise-item">
      <h3>{title}</h3>
      <div className="premise-value">
        <span className="premise-number">{value}<span className="premise-suffix">{suffix}</span></span>
        {label && <span className="premise-value-label">{label}</span>}
      </div>
      <p className="premise-description">{children}</p>
    </li>
  );
}
