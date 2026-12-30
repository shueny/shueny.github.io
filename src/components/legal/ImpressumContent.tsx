import React from 'react';
import type { LegalLang } from './legal-info';
import { H1, H2, P, Address, Mail } from './primitives';

const ImpressumContent: React.FC<{ lang: LegalLang }> = ({ lang }) =>
  lang === 'de' ? (
    <>
      <H1>Impressum</H1>

      <section>
        <H2>Angaben gemäß § 5 DDG</H2>
        <Address lang="de" />
      </section>

      <section>
        <H2>Kontakt</H2>
        <P>
          E-Mail: <Mail />
        </P>
      </section>

      <section>
        <H2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</H2>
        <Address lang="de" />
      </section>

      <section>
        <H2>Haftung für Inhalte</H2>
        <P>
          Für eigene Inhalte auf diesen Seiten bin ich gemäß § 7 Abs. 1 DDG nach den
          allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG bin ich
          jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu
          überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit
          hinweisen. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen
          nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung
          ist erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei
          Bekanntwerden entsprechender Rechtsverletzungen entferne ich diese Inhalte umgehend.
        </P>
      </section>

      <section>
        <H2>Haftung für Links</H2>
        <P>
          Diese Website enthält Links zu externen Websites Dritter, auf deren Inhalte ich keinen
          Einfluss habe. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter
          oder Betreiber verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der
          Verlinkung auf mögliche Rechtsverstöße überprüft; rechtswidrige Inhalte waren nicht
          erkennbar. Bei Bekanntwerden von Rechtsverletzungen entferne ich derartige Links
          umgehend.
        </P>
      </section>

      <section>
        <H2>Urheberrecht</H2>
        <P>
          Die auf diesen Seiten erstellten Inhalte und Werke unterliegen dem deutschen
          Urheberrecht. Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung
          außerhalb der Grenzen des Urheberrechts bedürfen meiner schriftlichen Zustimmung. Inhalte Dritter sind als solche gekennzeichnet. Sollten Sie trotzdem auf eine
          Urheberrechtsverletzung aufmerksam werden, bitte ich um einen entsprechenden Hinweis.
        </P>
      </section>
    </>
  ) : (
    <>
      <H1>Legal Notice (Impressum)</H1>
      <P className="text-sm text-stone-500">
        English translation for convenience. The German version is legally binding.
      </P>

      <section>
        <H2>Information pursuant to § 5 DDG (German Digital Services Act)</H2>
        <Address lang="en" />
      </section>

      <section>
        <H2>Contact</H2>
        <P>
          Email: <Mail />
        </P>
      </section>

      <section>
        <H2>Responsible for content pursuant to § 18 (2) MStV</H2>
        <Address lang="en" />
      </section>

      <section>
        <H2>Liability for content</H2>
        <P>
          I am responsible for my own content on these pages under § 7 (1) DDG and general
          law. Under §§ 8 to 10 DDG I am not obliged to monitor
          third-party information that is transmitted or stored, or to investigate
          circumstances indicating illegal activity. Obligations to remove or block the use of
          information under general law remain unaffected; liability only arises from the
          moment a specific infringement becomes known. Such content will be removed promptly.
        </P>
      </section>

      <section>
        <H2>Liability for links</H2>
        <P>
          This website links to external third-party websites whose content I cannot
          influence. The respective provider or operator is always responsible for the content
          of linked pages. They were checked for possible legal violations when the link was
          set, and none were apparent. Links will be removed promptly if an infringement
          becomes known.
        </P>
      </section>

      <section>
        <H2>Copyright</H2>
        <P>
          Content and works created on these pages are subject to German copyright law.
          Reproduction, editing, distribution and any use beyond the limits of copyright law
          require my written consent. Third-party content is marked as such. If you
          notice a copyright infringement, please let me know.
        </P>
      </section>
    </>
  );

export default ImpressumContent;
