import { notFound } from "next/navigation";
import { DictionaryProvider } from "@/context/DictionaryContext";
import { PageBackdrop } from "@/components/layout/PageBackdrop";
import { TopNav } from "@/components/layout/TopNav";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Education } from "@/components/sections/Education";
import { Cv } from "@/components/sections/Cv";
import { Contact } from "@/components/sections/Contact";
import { Reveal } from "@/components/ui/Reveal";
import { CursorSpotlight } from "@/components/fx/CursorSpotlight";
import { isValidLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function Home({ params }: Props) {
  const { locale: raw } = await params;
  if (!isValidLocale(raw)) notFound();

  const locale = raw as Locale;
  const dict = getDictionary(locale);

  return (
    <DictionaryProvider locale={locale} dict={dict}>
      <a href="#main-content" className="skip-link">
        {dict.ui.skipToContent}
      </a>
      <PageBackdrop />
      <CursorSpotlight />
      <TopNav />
      <main
        id="main-content"
        tabIndex={-1}
        aria-label={dict.ui.mainContent}
        className="site-main relative z-10 outline-none"
      >
        <Reveal>
          <Hero />
        </Reveal>
        <Reveal>
          <About />
        </Reveal>
        <Reveal delay={1}>
          <Experience />
        </Reveal>
        <Reveal>
          <Projects />
        </Reveal>
        <Reveal delay={1}>
          <Skills />
        </Reveal>
        <Reveal>
          <Education />
        </Reveal>
        <Reveal delay={1}>
          <Cv />
        </Reveal>
        <Reveal>
          <Contact />
        </Reveal>
      </main>
    </DictionaryProvider>
  );
}
