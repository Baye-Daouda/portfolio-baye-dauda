"use client";

import { usePathname, useRouter } from "next/navigation";
import { locales, localeNames, type Locale } from "@/i18n/config";
import { setLocaleCookie } from "@/i18n/locale-cookie";
import { useDictionary } from "@/context/DictionaryContext";

type Props = {
  className?: string;
};

export function LanguageSwitcher({ className = "" }: Props) {
  const { locale, dict } = useDictionary();
  const pathname = usePathname();
  const router = useRouter();

  function switchLocale(next: Locale) {
    if (next === locale) return;

    const segments = pathname.split("/");
    if (segments.length > 1 && locales.includes(segments[1] as Locale)) {
      segments[1] = next;
    } else {
      segments.splice(1, 0, next);
    }
    const nextPath = segments.join("/") || `/${next}`;
    setLocaleCookie(next);
    router.push(nextPath);
  }

  return (
    <div
      className={`mt-6 flex items-center gap-2 font-mono text-xs ${className}`}
      role="group"
      aria-label={dict.ui.switchLanguage}
    >
      {locales.map((loc) => (
        <button
          key={loc}
          type="button"
          onClick={() => switchLocale(loc)}
          className={`rounded px-2 py-1 tracking-widest uppercase transition-colors ${
            locale === loc ? "bg-[var(--green-tint)] text-accent" : "text-muted hover:text-accent"
          }`}
          aria-current={locale === loc ? "true" : undefined}
          title={localeNames[loc]}
        >
          {loc}
        </button>
      ))}
    </div>
  );
}
