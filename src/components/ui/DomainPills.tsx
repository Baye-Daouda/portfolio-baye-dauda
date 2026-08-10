type Props = {
  domains: string[];
  ariaLabel: string;
  className?: string;
};

export function DomainPills({ domains, ariaLabel, className = "" }: Props) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label={ariaLabel}>
      {domains.map((domain) => (
        <li key={domain}>
          <span className="domain-pill">{domain}</span>
        </li>
      ))}
    </ul>
  );
}
