import { CLUB_INFO, type RoutePath } from '../data/clubData';
import { PageHero, Reveal } from '../components/Primitives';

export function DatenschutzPage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  return (
    <>
      <PageHero
        breadcrumb="Datenschutzerklärung"
        title="Datenschutzerklärung"
        onNavigate={onNavigate}
      />

      <section className="py-[72px] md:py-[108px]">
        <div className="mx-auto max-w-[1180px] px-5 md:px-8">
          <Reveal className="max-w-[760px] text-ink-soft [&_a]:text-teal [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-leather [&_h2]:mb-4 [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-[24px] [&_h2]:font-semibold [&_h2]:text-ink [&_h2:first-child]:mt-0 [&_h3]:mb-2.5 [&_h3]:mt-7 [&_h3]:font-body [&_h3]:text-[17px] [&_h3]:font-bold [&_h3]:text-ink [&_li]:relative [&_li]:mb-2 [&_li]:pl-[22px] [&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:top-[9px] [&_li]:before:h-2 [&_li]:before:w-2 [&_li]:before:rounded-full [&_li]:before:border-[1.5px] [&_li]:before:border-teal [&_li]:before:content-[''] [&_p]:mb-4 [&_strong]:text-ink [&_ul]:mb-4">
            <h2>Präambel</h2>
            <p>
              Mit der folgenden Datenschutzerklärung möchten wir Sie darüber aufklären, welche Arten
              Ihrer personenbezogenen Daten (nachfolgend auch kurz als &bdquo;Daten&ldquo;
              bezeichnet) wir zu welchen Zwecken und in welchem Umfang verarbeiten. Die
              Datenschutzerklärung gilt für alle von uns durchgeführten Verarbeitungen
              personenbezogener Daten, sowohl im Rahmen der Erbringung unserer Leistungen als auch
              insbesondere auf unseren Webseiten, in mobilen Applikationen sowie innerhalb externer
              Onlinepräsenzen, wie z.&nbsp;B. unserer Social-Media-Profile (nachfolgend
              zusammenfassend bezeichnet als &bdquo;Onlineangebot&ldquo;).
            </p>
            <p>Die verwendeten Begriffe sind nicht geschlechtsspezifisch.</p>
            <p className="text-[13px] text-leather">Stand: 20. Dezember 2026</p>

            <h2>Verantwortlicher</h2>
            <p>
              {CLUB_INFO.chairperson}
              <br />
              {CLUB_INFO.street}
              <br />
              {CLUB_INFO.zipCity}
            </p>
            <p>
              E-Mail-Adresse:{' '}
              <a href={`mailto:${CLUB_INFO.privacyEmail}`}>{CLUB_INFO.privacyEmail}</a>
              <br />
              Impressum:{' '}
              <a
                href="#/impressum"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/impressum');
                }}
              >
                Zum Impressum
              </a>
            </p>

            <h2>Übersicht der Verarbeitungen</h2>
            <p>
              Die nachfolgende Übersicht fasst die Arten der verarbeiteten Daten und die Zwecke
              ihrer Verarbeitung zusammen und verweist auf die betroffenen Personen.
            </p>
            <h3>Arten der verarbeiteten Daten</h3>
            <ul>
              <li>Bestandsdaten.</li>
              <li>Zahlungsdaten.</li>
              <li>Standortdaten.</li>
              <li>Kontaktdaten.</li>
              <li>Inhaltsdaten.</li>
              <li>Vertragsdaten.</li>
              <li>Nutzungsdaten.</li>
              <li>Meta-, Kommunikations- und Verfahrensdaten.</li>
            </ul>
            <h3>Kategorien betroffener Personen</h3>
            <ul>
              <li>Kommunikationspartner.</li>
              <li>Nutzer.</li>
              <li>Gewinnspiel- und Wettbewerbsteilnehmer.</li>
              <li>Mitglieder.</li>
              <li>Geschäfts- und Vertragspartner.</li>
            </ul>
            <h3>Zwecke der Verarbeitung</h3>
            <ul>
              <li>Erbringung vertraglicher Leistungen und Erfüllung vertraglicher Pflichten.</li>
              <li>Kontaktanfragen und Kommunikation.</li>
              <li>Sicherheitsmaßnahmen.</li>
              <li>Direktmarketing.</li>
              <li>Reichweitenmessung.</li>
              <li>Verwaltung und Beantwortung von Anfragen.</li>
              <li>Durchführung von Gewinnspielen und Wettbewerben.</li>
              <li>Feedback.</li>
              <li>Marketing.</li>
              <li>Profile mit nutzerbezogenen Informationen.</li>
              <li>Bereitstellung unseres Onlineangebotes und Nutzerfreundlichkeit.</li>
              <li>Informationstechnische Infrastruktur.</li>
            </ul>

            <h2>Maßgebliche Rechtsgrundlagen</h2>
            <p>
              Im Folgenden erhalten Sie eine Übersicht der Rechtsgrundlagen der DSGVO, auf deren
              Basis wir personenbezogene Daten verarbeiten. Neben den Regelungen der DSGVO können
              nationale Datenschutzvorgaben in Ihrem bzw. unserem Wohn- oder Sitzland gelten.
            </p>
            <ul>
              <li>
                <strong>Einwilligung</strong> (Art. 6 Abs. 1 S. 1 lit. a) DSGVO)
              </li>
              <li>
                <strong>Vertragserfüllung und vorvertragliche Anfragen</strong> (Art. 6 Abs. 1 S. 1
                lit. b) DSGVO)
              </li>
              <li>
                <strong>Berechtigte Interessen</strong> (Art. 6 Abs. 1 S. 1 lit. f) DSGVO)
              </li>
            </ul>
            <p>
              Zusätzlich gelten nationale Datenschutzregelungen in Deutschland, insbesondere das
              Bundesdatenschutzgesetz (BDSG). Diese Datenschutzhinweise dienen sowohl der
              Informationserteilung nach dem schweizerischen Datenschutzgesetz (DSG) als auch nach
              der DSGVO.
            </p>

            <h2>Sicherheitsmaßnahmen</h2>
            <p>
              Wir treffen nach Maßgabe der gesetzlichen Vorgaben unter Berücksichtigung des Stands
              der Technik geeignete technische und organisatorische Maßnahmen, um ein dem Risiko
              angemessenes Schutzniveau zu gewährleisten – u.&nbsp;a. die Sicherung der
              Vertraulichkeit, Integrität und Verfügbarkeit von Daten sowie Verfahren zur
              Wahrnehmung von Betroffenenrechten und zur Löschung von Daten. Wir berücksichtigen den
              Schutz personenbezogener Daten bereits bei der Entwicklung bzw. Auswahl von Hard- und
              Software entsprechend dem Prinzip des Datenschutzes durch Technikgestaltung und
              datenschutzfreundliche Voreinstellungen.
            </p>
            <p>
              <strong>TLS/SSL-Verschlüsselung (https):</strong> Um die Daten der Benutzer, die über
              unsere Online-Dienste übertragen werden, zu schützen, verwenden wir
              TLS/SSL-Verschlüsselung.
            </p>

            <h2>Übermittlung von personenbezogenen Daten</h2>
            <p>
              Im Rahmen unserer Verarbeitung von personenbezogenen Daten kommt es vor, dass die
              Daten an andere Stellen, Unternehmen oder Personen übermittelt oder ihnen gegenüber
              offengelegt werden, z.&nbsp;B. an mit IT-Aufgaben beauftragte Dienstleister oder
              Anbieter von Diensten und Inhalten, die in die Webseite eingebunden werden. In solchen
              Fällen beachten wir die gesetzlichen Vorgaben und schließen insbesondere entsprechende
              Verträge bzw. Vereinbarungen mit den Empfängern Ihrer Daten ab.
            </p>

            <h2>Internationale Datentransfers</h2>
            <p>
              Sofern wir Daten in einem Drittland verarbeiten, erfolgt dies nur im Einklang mit den
              gesetzlichen Vorgaben – insbesondere auf Grundlage von Angemessenheitsbeschlüssen
              (Art. 45 DSGVO) oder Standardvertragsklauseln (Art. 46 Abs. 2 lit. c DSGVO). Im Rahmen
              des EU-US Data Privacy Framework (DPF) hat die EU-Kommission das Datenschutzniveau für
              bestimmte US-Unternehmen als angemessen anerkannt (Angemessenheitsbeschluss vom
              10.07.2023). Die Liste zertifizierter Unternehmen finden Sie unter{' '}
              <a
                href="https://www.dataprivacyframework.gov/"
                target="_blank"
                rel="noopener noreferrer"
              >
                dataprivacyframework.gov
              </a>
              .
            </p>

            <h2>Löschung von Daten</h2>
            <p>
              Die von uns verarbeiteten Daten werden nach Maßgabe der gesetzlichen Vorgaben
              gelöscht, sobald die Einwilligung widerrufen wird oder der Zweck der Verarbeitung
              entfällt. Gesetzliche Aufbewahrungspflichten (z.&nbsp;B. aus handels- oder
              steuerrechtlichen Gründen) bleiben unberührt; in diesen Fällen wird die Verarbeitung
              auf den jeweiligen Zweck beschränkt.
            </p>

            <h2>Rechte der betroffenen Personen</h2>
            <p>
              Ihnen stehen nach der DSGVO insbesondere folgende Rechte zu (Art. 15–21 DSGVO):
            </p>
            <ul>
              <li>
                <strong>Widerspruchsrecht</strong> gegen die Verarbeitung Ihrer Daten, insbesondere
                gegen Direktwerbung und damit verbundenes Profiling.
              </li>
              <li>
                <strong>Widerrufsrecht</strong> bei erteilten Einwilligungen.
              </li>
              <li>
                <strong>Auskunftsrecht</strong> über die zu Ihrer Person verarbeiteten Daten.
              </li>
              <li>
                <strong>Recht auf Berichtigung</strong> unrichtiger oder unvollständiger Daten.
              </li>
              <li>
                <strong>Recht auf Löschung und Einschränkung der Verarbeitung.</strong>
              </li>
              <li>
                <strong>Recht auf Datenübertragbarkeit.</strong>
              </li>
              <li>
                <strong>Beschwerderecht bei einer Aufsichtsbehörde</strong> – insbesondere in dem
                Mitgliedstaat Ihres gewöhnlichen Aufenthaltsorts, Ihres Arbeitsplatzes oder des Orts
                des mutmaßlichen Verstoßes.
              </li>
            </ul>

            <h2>Einsatz von Cookies</h2>
            <p>
              Cookies sind kleine Textdateien bzw. sonstige Speichervermerke, die Informationen auf
              Endgeräten speichern und aus ihnen auslesen. Wir setzen Cookies im Einklang mit den
              gesetzlichen Vorschriften ein und holen, sofern gesetzlich erforderlich, eine
              vorherige Einwilligung ein. Unbedingt erforderliche Cookies (z.&nbsp;B. für die
              Anzeige und Lauffähigkeit des Onlineangebotes, Lastausgleich oder Sicherheit) bedürfen
              keiner Einwilligung.
            </p>
            <p>
              <strong>Speicherdauer:</strong> Temporäre Cookies (Session-Cookies) werden gelöscht,
              sobald Sie das Onlineangebot verlassen und Ihren Browser schließen. Permanente Cookies
              bleiben auch danach gespeichert; sofern keine expliziten Angaben gemacht werden,
              sollten Sie von einer Speicherdauer von bis zu zwei Jahren ausgehen.
            </p>
            <p>
              Nutzer können erteilte Einwilligungen jederzeit widerrufen, u.&nbsp;a. über die
              Browsereinstellungen oder Plattformen wie{' '}
              <a href="https://optout.aboutads.info" target="_blank" rel="noopener noreferrer">
                optout.aboutads.info
              </a>{' '}
              und{' '}
              <a
                href="https://www.youronlinechoices.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                youronlinechoices.com
              </a>
              .
            </p>
            <p>
              <strong>Rechtsgrundlagen:</strong> Berechtigte Interessen (Art. 6 Abs. 1 S. 1 lit. f
              DSGVO), Einwilligung (Art. 6 Abs. 1 S. 1 lit. a DSGVO).
            </p>

            <h2>Wahrnehmung von Aufgaben nach Satzung oder Geschäftsordnung</h2>
            <p>
              Wir verarbeiten die Daten unserer Mitglieder, Unterstützer, Interessenten und
              Geschäftspartner, wenn wir mit ihnen in einem Mitgliedschafts- oder geschäftlichen
              Verhältnis stehen und unsere satzungsgemäßen Aufgaben wahrnehmen. Verarbeitete
              Datenarten hierbei sind insbesondere Bestandsdaten (Namen, Adressen), Zahlungsdaten
              sowie Kontaktdaten. Daten, die hierfür nicht mehr erforderlich sind, werden gelöscht.
            </p>

            <h2>Bereitstellung des Onlineangebotes und Webhosting</h2>
            <p>
              Wir verarbeiten die Daten der Nutzer, um ihnen unsere Online-Dienste zur Verfügung
              stellen zu können, insbesondere die IP-Adresse, die zur Übermittlung von Inhalten an
              den Browser notwendig ist. Der Zugriff auf unser Onlineangebot wird in Server-Logfiles
              protokolliert (u.&nbsp;a. abgerufene Seiten, Datum und Uhrzeit, Browsertyp,
              Betriebssystem, Referrer-URL, IP-Adresse). Logfile-Informationen werden für maximal 30
              Tage gespeichert und danach gelöscht oder anonymisiert, sofern keine Aufbewahrung zu
              Beweiszwecken erforderlich ist.
            </p>

            <h2>Blogs und Publikationsmedien</h2>
            <p>
              Sofern wir Blogs, Kommentarfunktionen oder vergleichbare Mittel der
              Onlinekommunikation und Publikation einsetzen, werden die Daten der Leser nur insoweit
              verarbeitet, als es für dessen Darstellung und die Kommunikation zwischen Autoren und
              Lesern oder aus Gründen der Sicherheit erforderlich ist – etwa die Speicherung von
              IP-Adressen zur Abwehr rechtswidriger Inhalte oder zur Spamerkennung.
            </p>

            <h2>Kontakt- und Anfragenverwaltung</h2>
            <p>
              Bei der Kontaktaufnahme mit uns (z.&nbsp;B. per Post, Kontakt- und Anmeldeformular,
              E-Mail, Telefon oder soziale Medien) werden die Angaben der anfragenden Personen
              verarbeitet, soweit dies zur Beantwortung der Kontaktanfrage bzw. zur Bearbeitung
              einer Anmeldung (z.&nbsp;B. zum Probetraining oder zum Turnier) erforderlich ist.
            </p>
            <ul>
              <li>
                <strong>Web3Forms (Formularversand):</strong> Für den technischen Versand der über
                unsere Online-Formulare (Probetraining und Turnier-Anmeldung) eingegebenen Daten an
                unsere Vereins-E-Mail-Adresse nutzen wir den Dienst Web3Forms. Dabei werden die von
                Ihnen eingegebenen Formularangaben (z.&nbsp;B. Name, E-Mail-Adresse, Trainingsart
                bzw. Bogen- und Altersklasse) sowie technisch erforderliche Verbindungsdaten
                verarbeitet und weitergeleitet. Rechtsgrundlagen sind Art.&nbsp;6 Abs.&nbsp;1
                S.&nbsp;1 lit.&nbsp;b DSGVO (Durchführung vorvertraglicher Maßnahmen bzw.
                Vertragserfüllung) sowie Art.&nbsp;6 Abs.&nbsp;1 S.&nbsp;1 lit.&nbsp;f DSGVO
                (berechtigtes Interesse an einer zuverlässigen Formularübermittlung).
                Datenschutzerklärung:{' '}
                <a
                  href="https://web3forms.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://web3forms.com/privacy
                </a>
                .
              </li>
            </ul>

            <h2>Werbliche Kommunikation via E-Mail, Post, Fax oder Telefon</h2>
            <p>
              Wir verarbeiten personenbezogene Daten zu Zwecken der werblichen Kommunikation
              entsprechend den gesetzlichen Vorgaben. Empfänger haben das Recht, erteilte
              Einwilligungen jederzeit zu widerrufen oder der werblichen Kommunikation jederzeit zu
              widersprechen.
            </p>

            <h2>Gewinnspiele und Wettbewerbe</h2>
            <p>
              Personenbezogene Daten von Teilnehmern an Gewinnspielen und Wettbewerben verarbeiten
              wir nur unter Einhaltung der einschlägigen Datenschutzbestimmungen. Die Daten werden
              gelöscht, sobald das Gewinnspiel beendet ist und keine weitere Aufbewahrung
              erforderlich ist – grundsätzlich spätestens 6 Monate nach Ende des Gewinnspiels.
            </p>

            <h2>Webanalyse, Monitoring und Optimierung</h2>
            <p>
              Zur Auswertung der Besucherströme unseres Onlineangebotes können pseudonyme Nutzungs-
              und Interessensprofile erstellt werden. IP-Adressen werden dabei mittels IP-Masking
              pseudonymisiert; Klardaten wie Namen oder E-Mail-Adressen werden im Rahmen der
              Webanalyse nicht gespeichert.
            </p>

            <h2>Präsenzen in sozialen Netzwerken (Social Media)</h2>
            <p>
              Wir unterhalten eine Onlinepräsenz innerhalb des sozialen Netzwerks Facebook und
              verarbeiten in diesem Rahmen Daten der Nutzer, um mit ihnen zu kommunizieren oder über
              uns zu informieren. Dabei können Daten der Nutzer außerhalb der EU verarbeitet werden.
              Für Auskunfts- und Betroffenenanfragen verweisen wir zusätzlich auf die
              Datenschutzerklärung des jeweiligen Anbieters.
            </p>
            <ul>
              <li>
                <strong>Facebook-Seite:</strong> Wir sind gemeinsam mit Meta Platforms Ireland
                Limited für die Erhebung (nicht die weitere Verarbeitung) von Daten der Besucher
                unserer Facebook-Seite verantwortlich (u.&nbsp;a. Seiten-Insights).{' '}
                <strong>Dienstanbieter:</strong> Meta Platforms Ireland Limited, Merrion Road,
                Dublin 4, D04 X2K5, Irland; <strong>Rechtsgrundlage:</strong> Berechtigte
                Interessen (Art. 6 Abs. 1 S. 1 lit. f DSGVO); <strong>Datenschutzerklärung:</strong>{' '}
                <a
                  href="https://www.facebook.com/about/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  facebook.com/about/privacy
                </a>
                ; <strong>Grundlage Drittlandübermittlung:</strong> EU-US Data Privacy Framework
                (DPF), Standardvertragsklauseln.
              </li>
            </ul>

            <h2>Plugins und eingebettete Funktionen sowie Inhalte</h2>
            <p>
              Wir binden Funktions- und Inhaltselemente Dritter ein (z.&nbsp;B. Schriftarten oder
              Videos), die von deren Servern bezogen werden. Dabei wird die IP-Adresse der Nutzer an
              den jeweiligen Anbieter übermittelt, da dies für die technische Auslieferung der
              Inhalte erforderlich ist.
            </p>
            <ul>
              <li>
                <strong>YouTube-Videos:</strong> Dienstanbieter: Google Ireland Limited, Gordon
                House, Barrow Street, Dublin 4, Irland; Rechtsgrundlage: Berechtigte Interessen
                (Art. 6 Abs. 1 S. 1 lit. f DSGVO); Datenschutzerklärung:{' '}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  policies.google.com/privacy
                </a>
                ; Grundlage Drittlandübermittlung: EU-US Data Privacy Framework (DPF).
                Widerspruchsmöglichkeit:{' '}
                <a
                  href="https://adssettings.google.com/authenticated"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google Anzeigeneinstellungen
                </a>
                .
              </li>
              <li>
                <strong>Facebook-Videos:</strong> Dienstanbieter: Meta Platforms Ireland Limited,
                Merrion Road, Dublin 4, D04 X2K5, Irland; Rechtsgrundlage: Berechtigte Interessen
                (Art. 6 Abs. 1 S. 1 lit. f DSGVO); Datenschutzerklärung:{' '}
                <a
                  href="https://www.facebook.com/about/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  facebook.com/about/privacy
                </a>
                ; Grundlage Drittlandübermittlung: EU-US Data Privacy Framework (DPF),
                Standardvertragsklauseln.
              </li>
              <li>
                <strong>Google Fonts:</strong> Bezug von Schriftarten zur einheitlichen Darstellung.
                Dienstanbieter: Google Ireland Limited; Rechtsgrundlage: Berechtigte Interessen
                (Art. 6 Abs. 1 S. 1 lit. f DSGVO); Datenschutzerklärung:{' '}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  policies.google.com/privacy
                </a>
                .
              </li>
              <li>
                <strong>Google Maps:</strong> Einbindung einer Kartenvorschau und
                Routenverlinkung für unseren Turnierort. Die Nutzung unterliegt den{' '}
                <a
                  href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  zusätzlichen Nutzungsbedingungen für Google Maps
                </a>
                . Dienstanbieter: Google Ireland Limited, Gordon House, Barrow Street, Dublin 4,
                Irland; Rechtsgrundlage: Berechtigte Interessen (Art. 6 Abs. 1 S. 1 lit. f DSGVO);
                Datenschutzerklärung:{' '}
                <a
                  href="https://policies.google.com/privacy?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  policies.google.com/privacy
                </a>
                ; Grundlage Drittlandübermittlung: EU-US Data Privacy Framework (DPF).
              </li>
            </ul>

            <p className="mt-10 text-[13px] text-leather">
              Erstellt mit freundlicher Anlehnung an den kostenlosen Datenschutz-Generator von Dr.
              Thomas Schwenke (datenschutz-generator.de).
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
