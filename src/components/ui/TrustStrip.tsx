import type { TrustCompany } from "@/i18n/types";

type Props = {
  line: string;
  label: string;
  companies: TrustCompany[];
  className?: string;
};

export function TrustStrip({ line, label, companies, className = "" }: Props) {
  return (
    <div className={className}>
      <p className="text-xs text-muted/70">{label}</p>
      <p className="mt-2 text-sm leading-relaxed text-muted">{line}</p>
      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
        {companies.map((company) => (
          <li key={company.name}>
            {company.url ? (
              <a
                href={company.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[var(--slate-light)] underline decoration-[var(--navy-lighter)] underline-offset-3 transition-colors hover:text-heading"
              >
                {company.name}
              </a>
            ) : (
              <span className="text-sm text-[var(--slate-light)]">{company.name}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
