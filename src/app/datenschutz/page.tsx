import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Datenschutzerklärung',
    description: 'Datenschutzerklärung für gruenhauspflanzen.de',
    alternates: {
        canonical: 'https://gruenhauspflanzen.de/datenschutz/',
    },
};

export default function DatenschutzPage() {
    return (
        <section className="section">
            <div className="container">
                <div className="max-w-3xl mx-auto">
                    <h1 className="text-4xl font-bold mb-8">Datenschutzerklärung</h1>

                    <div className="prose prose-lg max-w-none">
                        <h2>1. Datenschutz auf einen Blick</h2>

                        <h3>Allgemeine Hinweise</h3>
                        <p>
                            Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren
                            personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene
                            Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
                        </p>

                        <h3>Datenerfassung auf dieser Website</h3>
                        <p>
                            <strong>Wer ist verantwortlich für die Datenerfassung auf dieser Website?</strong>
                        </p>
                        <p>
                            Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber.
                            Dessen Kontaktdaten können Sie dem Impressum dieser Website entnehmen.
                        </p>

                        <p>
                            <strong>Wie erfassen wir Ihre Daten?</strong>
                        </p>
                        <p>
                            Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen.
                            Hierbei kann es sich z.B. um Daten handeln, die Sie in ein Kontaktformular eingeben.
                        </p>
                        <p>
                            Andere Daten werden automatisch oder nach Ihrer Einwilligung beim Besuch der
                            Website durch unsere IT-Systeme erfasst. Das sind vor allem technische Daten
                            (z.B. Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs).
                        </p>

                        <h2>2. Hosting</h2>
                        <p>
                            Diese Website wird über Cloudflare bereitgestellt. Beim Aufruf der Website
                            können technisch erforderliche Daten in Server-Log-Dateien verarbeitet werden.
                            Weitere Informationen finden Sie in der{' '}
                            <a href="https://www.cloudflare.com/de-de/privacypolicy/" target="_blank" rel="noopener noreferrer">
                                Datenschutzerklärung von Cloudflare
                            </a>.
                        </p>

                        <h2>3. Allgemeine Hinweise und Pflichtinformationen</h2>

                        <h3>Datenschutz</h3>
                        <p>
                            Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst.
                            Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den
                            gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.
                        </p>

                        <h3>Hinweis zur verantwortlichen Stelle</h3>
                        <p>
                            Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist
                            im Impressum genannt.
                        </p>

                        <h2>4. Datenerfassung auf dieser Website</h2>

                        <h3>Cookies</h3>
                        <p>
                            Diese Website verwendet technisch notwendige Cookies, die für den Betrieb
                            der Website erforderlich sind. Darüber hinaus können die unten genannten
                            Analyse- und Werbedienste Cookies oder ähnliche Technologien einsetzen,
                            soweit Sie dem zugestimmt haben.
                        </p>

                        <h3>Kontaktformular</h3>
                        <p>
                            Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben
                            aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten
                            zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns
                            gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
                        </p>

                        <h2>5. Plugins und Tools</h2>

                        <h3>Google Fonts (lokales Hosting)</h3>
                        <p>
                            Diese Seite nutzt zur einheitlichen Darstellung von Schriftarten so genannte
                            Google Fonts, die lokal installiert sind. Eine Verbindung zu Servern von Google
                            findet dabei nicht statt.
                        </p>

                        <h3>Google Analytics</h3>
                        <p>
                            Diese Website nutzt Google Analytics, einen Webanalysedienst der Google
                            Ireland Limited („Google“). Google Analytics hilft uns zu verstehen, welche
                            Seiten genutzt werden, damit wir gruenhauspflanzen.de verbessern können.
                            Google Analytics wird mit aktivierter IP-Anonymisierung eingebunden, sodass
                            Ihre IP-Adresse vor der weiteren Verarbeitung gekürzt wird.
                        </p>
                        <p>
                            Weitere Informationen finden Sie in den{' '}
                            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
                                Datenschutzinformationen von Google
                            </a>.
                        </p>

                        <h2>6. Google AdSense</h2>
                        <p>
                            Diese Website nutzt Google AdSense, einen Webanzeigendienst der Google
                            Ireland Limited („Google“), um Werbung bereitzustellen und deren Auslieferung
                            zu messen. Je nach Einwilligung kann Google Cookies oder ähnliche Technologien
                            verwenden und Anzeigen anhand früherer Besuche auf dieser oder anderen
                            Websites personalisieren. Ohne Einwilligung werden die entsprechenden
                            Consent-Signale als abgelehnt übermittelt; Google kann in diesem Fall nur
                            eingeschränkte oder nicht personalisierte Werbung ausliefern.
                        </p>
                        <p>
                            Bei der Anzeigenbereitstellung können insbesondere Geräte- und
                            Browserinformationen, IP-Adresse, besuchte Seiten, Anzeigeninteraktionen und
                            Consent-Signale verarbeitet und auch an Server außerhalb der Europäischen
                            Union übertragen werden. Weitere Informationen finden Sie in den{' '}
                            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
                                Datenschutzbestimmungen von Google
                            </a>{' '}
                            und in den{' '}
                            <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">
                                Informationen zu Werbung bei Google
                            </a>.
                        </p>
                        <p>
                            Sie können die Ausführung von personalisierter Werbung deaktivieren, indem
                            Sie die{' '}
                            <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">
                                Google Einstellungen für Werbung
                            </a>{' '}
                            aufrufen. Alternativ können Sie die Verwendung von Drittanbieter-Cookies für
                            personalisierte Werbung deaktivieren, indem Sie die{' '}
                            <a href="https://optout.networkadvertising.org/" target="_blank" rel="noopener noreferrer">
                                Deaktivierungsseite der Network Advertising Initiative
                            </a>{' '}
                            aufrufen.
                        </p>

                        <h2>7. Ihre Rechte</h2>
                        <p>
                            Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger
                            und Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben
                            außerdem ein Recht, die Berichtigung oder Löschung dieser Daten zu verlangen.
                            Eine erteilte Einwilligung können Sie jederzeit mit Wirkung für die Zukunft
                            widerrufen. Für Datenschutzfragen erreichen Sie uns unter{' '}
                            <a href="mailto:kontakt@gruenhauspflanzen.de">kontakt@gruenhauspflanzen.de</a>.
                        </p>
                        <p>Stand: Dezember 2026</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
