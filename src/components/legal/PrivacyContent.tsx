import React from 'react';
import { LEGAL_UPDATED, type LegalLang } from './legal-info';
import { H1, H2, H3, P, UL, Address, Mail, Ext } from './primitives';

/**
 * Privacy policy, written against what the site actually does:
 * GitHub Pages hosting, GA4 + Clarity only after consent (consent-analytics.astro),
 * localStorage for language and the consent choice, self-hosted fonts and video,
 * and some images loaded from Unsplash / Pexels. Update it when any of that changes.
 */
const PrivacyContent: React.FC<{ lang: LegalLang }> = ({ lang }) =>
  lang === 'de' ? <PrivacyDe /> : <PrivacyEn />;

const PrivacyDe: React.FC = () => (
  <>
    <H1>Datenschutzerklärung</H1>
    <P className="text-sm text-stone-500">Stand: {LEGAL_UPDATED.de}</P>

    <section>
      <H2>1. Verantwortliche Stelle</H2>
      <P>Verantwortlich für die Datenverarbeitung auf dieser Website im Sinne der DSGVO ist:</P>
      <Address lang="de" />
      <P>
        E-Mail: <Mail />
      </P>
    </section>

    <section>
      <H2>2. Hosting (GitHub Pages)</H2>
      <P>
        Diese Website wird bei GitHub Pages gehostet, einem Dienst der GitHub, Inc., 88 Colin P.
        Kelly Jr. Street, San Francisco, CA 94107, USA. Beim Aufruf der Seiten verarbeitet GitHub
        technisch notwendige Daten, insbesondere Ihre IP-Adresse, Datum und Uhrzeit des Abrufs,
        die aufgerufene Adresse sowie Browser- und Betriebssystemangaben, um die Website
        auszuliefern und vor Missbrauch zu schützen.
      </P>
      <P>
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer sicheren
        und zuverlässigen Bereitstellung der Website). Eine Übermittlung in die USA erfolgt auf
        Grundlage des EU-US Data Privacy Framework bzw. von Standardvertragsklauseln. Details:{' '}
        <Ext href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement">
          Datenschutzerklärung von GitHub
        </Ext>
        .
      </P>
    </section>

    <section>
      <H2>3. Einwilligung, Cookies und lokale Speicherung</H2>
      <P>
        Beim ersten Besuch fragt ein Banner, ob Sie Analyse-Diensten zustimmen. Vor Ihrer
        Zustimmung werden keine Analyse-Skripte geladen und keine Analyse-Cookies gesetzt.
      </P>
      <H3>Technisch notwendige Speicherung</H3>
      <P>
        Im lokalen Speicher Ihres Browsers (localStorage) werden ausschließlich Ihre
        Spracheinstellung, ggf. die Darstellung (hell/dunkel) und Ihre Cookie-Auswahl
        gespeichert. Diese Daten verlassen Ihr Gerät
        nicht. Rechtsgrundlage ist § 25 Abs. 2 Nr. 2 TDDDG; die Speicherung ist erforderlich, um
        die von Ihnen gewünschte Darstellung und Ihre Entscheidung zu berücksichtigen.
      </P>
      <H3>Widerruf</H3>
      <P>
        Sie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen, indem Sie
        in der Fußzeile auf „Cookie-Einstellungen“ klicken und die Analyse deaktivieren. Die
        Rechtmäßigkeit der bis dahin erfolgten Verarbeitung bleibt unberührt.
      </P>
    </section>

    <section>
      <H2>4. Google Analytics 4 (nur mit Einwilligung)</H2>
      <P>
        Mit Ihrer Einwilligung nutze ich Google Analytics 4, einen Webanalysedienst der Google
        Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland („Google“). Google
        Analytics erstellt pseudonyme Nutzungsstatistiken, z. B. aufgerufene Seiten, Verweildauer,
        ungefährer Standort (Land/Region), Geräte- und Browsertyp. Dazu werden die Cookies{' '}
        <code>_ga</code> und <code>_ga_&lt;ID&gt;</code> mit einer Laufzeit von bis zu
        2 Jahren gesetzt. IP-Adressen werden von Google Analytics 4 nach Angaben von Google
        nicht gespeichert. Die Auswertungsdaten werden nach höchstens 14 Monaten gelöscht.
      </P>
      <P>
        Rechtsgrundlage ist Ihre Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1
        TDDDG. Google kann Daten an die Google LLC in den USA übermitteln; diese ist nach dem
        EU-US Data Privacy Framework zertifiziert. Mehr unter{' '}
        <Ext href="https://policies.google.com/privacy?hl=de">policies.google.com/privacy</Ext>.
      </P>
    </section>

    <section>
      <H2>5. Microsoft Clarity (nur mit Einwilligung)</H2>
      <P>
        Mit Ihrer Einwilligung nutze ich Microsoft Clarity, einen Dienst der Microsoft Ireland
        Operations Limited, One Microsoft Place, South County Business Park, Leopardstown,
        Dublin 18, Irland. Clarity zeichnet auf, wie die Website genutzt wird (Mausbewegungen,
        Klicks, Scrollen), und erstellt daraus Heatmaps und Sitzungsaufzeichnungen, damit ich
        Bedienprobleme erkennen kann. Dabei werden die Cookies <code>_clck</code> (bis zu 1 Jahr)
        und <code>_clsk</code> (1 Tag) gesetzt.
      </P>
      <P>
        Rechtsgrundlage ist Ihre Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1
        TDDDG. Microsoft kann Daten an die Microsoft Corporation in den USA übermitteln; diese
        ist nach dem EU-US Data Privacy Framework zertifiziert. Mehr unter{' '}
        <Ext href="https://privacy.microsoft.com/de-de/privacystatement">
          privacy.microsoft.com
        </Ext>
        .
      </P>
    </section>

    <section>
      <H2>6. Kontakt per E-Mail</H2>
      <P>
        Wenn Sie mir eine E-Mail schreiben, verarbeite ich Ihre Angaben (E-Mail-Adresse, Name,
        Inhalt der Nachricht), um Ihre Anfrage zu beantworten. Rechtsgrundlage ist Art. 6
        Abs. 1 lit. b DSGVO, soweit es um einen möglichen Auftrag oder ein Arbeitsverhältnis
        geht, und im Übrigen Art. 6 Abs. 1 lit. f DSGVO. Die Daten werden gelöscht, sobald sie
        nicht mehr benötigt werden und keine gesetzlichen Aufbewahrungspflichten bestehen. Mein
        E-Mail-Postfach wird bei Google (Gmail) geführt.
      </P>
    </section>

    <section>
      <H2>7. Externe Inhalte und Links</H2>
      <P>
        Schriftarten und Videos werden von dieser Website selbst ausgeliefert. Einige Beitrags-
        und Galeriebilder werden jedoch direkt von den Bilddiensten Unsplash
        (images.unsplash.com) und Pexels (images.pexels.com) geladen. Dabei erhält der jeweilige
        Anbieter Ihre IP-Adresse und Browserangaben, die für die Auslieferung der Bilder technisch
        erforderlich sind. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes
        Interesse an einer ansprechenden Darstellung).
      </P>
      <P>
        Links zu externen Angeboten (z. B. GitHub, LinkedIn, Instagram, X oder Live-Demos)
        übertragen erst dann Daten an den jeweiligen Anbieter, wenn Sie sie anklicken.
      </P>
    </section>

    <section>
      <H2>8. Ihre Rechte</H2>
      <P>Sie haben nach der DSGVO das Recht auf:</P>
      <UL>
        <li>Auskunft über Ihre verarbeiteten Daten (Art. 15)</li>
        <li>Berichtigung (Art. 16) und Löschung (Art. 17)</li>
        <li>Einschränkung der Verarbeitung (Art. 18)</li>
        <li>Datenübertragbarkeit (Art. 20)</li>
        <li>
          Widerspruch gegen Verarbeitungen auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO (Art. 21)
        </li>
        <li>Widerruf erteilter Einwilligungen mit Wirkung für die Zukunft (Art. 7 Abs. 3)</li>
      </UL>
      <P>
        Wenden Sie sich dazu formlos an <Mail />. Außerdem können Sie sich bei einer
        Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel bei der für mich zuständigen
        Behörde: Der Landesbeauftragte für den Datenschutz und die Informationsfreiheit
        Baden-Württemberg, Lautenschlagerstraße 20, 70173 Stuttgart,{' '}
        <Ext href="https://www.baden-wuerttemberg.datenschutz.de">
          www.baden-wuerttemberg.datenschutz.de
        </Ext>
        .
      </P>
    </section>

    <section>
      <H2>9. Sonstiges</H2>
      <P>
        Die Bereitstellung Ihrer Daten ist weder gesetzlich noch vertraglich vorgeschrieben.
        Eine automatisierte Entscheidungsfindung einschließlich Profiling findet nicht statt.
        Die Verbindung zu dieser Website ist per TLS (HTTPS) verschlüsselt.
      </P>
    </section>
  </>
);

const PrivacyEn: React.FC = () => (
  <>
    <H1>Privacy Policy</H1>
    <P className="text-sm text-stone-500">
      Last updated: {LEGAL_UPDATED.en}. English translation for convenience; the German version
      is legally binding.
    </P>

    <section>
      <H2>1. Controller</H2>
      <P>The controller responsible for data processing on this website under the GDPR is:</P>
      <Address lang="en" />
      <P>
        Email: <Mail />
      </P>
    </section>

    <section>
      <H2>2. Hosting (GitHub Pages)</H2>
      <P>
        This website is hosted on GitHub Pages, a service of GitHub, Inc., 88 Colin P. Kelly Jr.
        Street, San Francisco, CA 94107, USA. When you visit, GitHub processes technically
        necessary data, in particular your IP address, date and time of the request, the
        requested URL and browser and operating-system details, to deliver the site and protect
        it against abuse.
      </P>
      <P>
        Legal basis: Art. 6(1)(f) GDPR (legitimate interest in secure, reliable delivery of the
        website). Transfers to the USA rely on the EU-US Data Privacy Framework or standard
        contractual clauses. See the{' '}
        <Ext href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
          GitHub Privacy Statement
        </Ext>
        .
      </P>
    </section>

    <section>
      <H2>3. Consent, cookies and local storage</H2>
      <P>
        On your first visit a banner asks whether you agree to analytics. No analytics script is
        loaded and no analytics cookie is set before you agree.
      </P>
      <H3>Strictly necessary storage</H3>
      <P>
        Your browser’s local storage only keeps your language setting, where offered the
        light/dark display setting, and your cookie choice.
        This data never leaves your device. Legal basis: § 25(2) no. 2 TDDDG, as it is needed to
        respect the display and the choice you asked for.
      </P>
      <H3>Withdrawing consent</H3>
      <P>
        You can withdraw your consent at any time with effect for the future: click “Cookie
        Settings” in the footer and switch analytics off. Processing carried out before the
        withdrawal remains lawful.
      </P>
    </section>

    <section>
      <H2>4. Google Analytics 4 (only with consent)</H2>
      <P>
        With your consent I use Google Analytics 4, a web analytics service of Google Ireland
        Limited, Gordon House, Barrow Street, Dublin 4, Ireland (“Google”). It produces
        pseudonymous usage statistics such as pages viewed, time on page, approximate location
        (country/region), and device and browser type. It sets the cookies <code>_ga</code> and{' '}
        <code>_ga_&lt;ID&gt;</code> for up to 2 years. According to Google, Google Analytics 4
        does not store IP addresses. Reporting data is deleted after at most 14 months.
      </P>
      <P>
        Legal basis: your consent, Art. 6(1)(a) GDPR and § 25(1) TDDDG. Google may transfer data
        to Google LLC in the USA, which is certified under the EU-US Data Privacy Framework. More
        at <Ext href="https://policies.google.com/privacy">policies.google.com/privacy</Ext>.
      </P>
    </section>

    <section>
      <H2>5. Microsoft Clarity (only with consent)</H2>
      <P>
        With your consent I use Microsoft Clarity, a service of Microsoft Ireland Operations
        Limited, One Microsoft Place, South County Business Park, Leopardstown, Dublin 18,
        Ireland. Clarity records how the site is used (mouse movements, clicks, scrolling) and
        turns this into heatmaps and session recordings, so I can spot usability problems. It
        sets the cookies <code>_clck</code> (up to 1 year) and <code>_clsk</code> (1 day).
      </P>
      <P>
        Legal basis: your consent, Art. 6(1)(a) GDPR and § 25(1) TDDDG. Microsoft may transfer
        data to Microsoft Corporation in the USA, which is certified under the EU-US Data Privacy
        Framework. More at{' '}
        <Ext href="https://privacy.microsoft.com/privacystatement">privacy.microsoft.com</Ext>.
      </P>
    </section>

    <section>
      <H2>6. Contact by email</H2>
      <P>
        If you email me, I process your details (email address, name, message) to answer your
        request. Legal basis: Art. 6(1)(b) GDPR where it concerns a possible engagement or
        employment, otherwise Art. 6(1)(f) GDPR. The data is deleted once it is no longer needed
        and no statutory retention period applies. My mailbox is hosted by Google (Gmail).
      </P>
    </section>

    <section>
      <H2>7. External content and links</H2>
      <P>
        Fonts and videos are served by this website itself. Some article and gallery images,
        however, are loaded directly from the image services Unsplash (images.unsplash.com) and
        Pexels (images.pexels.com). The provider then receives your IP address and browser
        details, which are technically required to deliver the images. Legal basis:
        Art. 6(1)(f) GDPR (legitimate interest in an appealing presentation).
      </P>
      <P>
        Links to external services (e.g. GitHub, LinkedIn, Instagram, X or live demos) only send
        data to that provider when you click them.
      </P>
    </section>

    <section>
      <H2>8. Your rights</H2>
      <P>Under the GDPR you have the right to:</P>
      <UL>
        <li>access your data (Art. 15)</li>
        <li>rectification (Art. 16) and erasure (Art. 17)</li>
        <li>restriction of processing (Art. 18)</li>
        <li>data portability (Art. 20)</li>
        <li>object to processing based on Art. 6(1)(f) GDPR (Art. 21)</li>
        <li>withdraw consent with effect for the future (Art. 7(3))</li>
      </UL>
      <P>
        Just write to <Mail />. You may also lodge a complaint with a data protection supervisory
        authority, for example the one responsible for me: Der Landesbeauftragte für den
        Datenschutz und die Informationsfreiheit Baden-Württemberg, Lautenschlagerstraße 20,
        70173 Stuttgart, Germany,{' '}
        <Ext href="https://www.baden-wuerttemberg.datenschutz.de">
          www.baden-wuerttemberg.datenschutz.de
        </Ext>
        .
      </P>
    </section>

    <section>
      <H2>9. Other</H2>
      <P>
        You are not legally or contractually required to provide any data. There is no
        automated decision-making, including profiling. The connection to this website is
        encrypted with TLS (HTTPS).
      </P>
    </section>
  </>
);

export default PrivacyContent;
