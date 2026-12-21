import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'Über uns',
    description: 'Wer hinter Grüne Hauspflanzen steht, wie unsere Artikel entstehen und nach welchen Grundsätzen wir arbeiten.',
    alternates: {
        canonical: 'https://gruenhauspflanzen.de/uber-uns/',
    },
};

const benefits = [
    {
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        title: 'Praktische Tipps',
        description: 'Einfache Anleitungen für die Pflege Ihrer Pflanzen.',
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
        ),
        title: 'Inspirierende Ideen',
        description: 'Kreative Gestaltungsideen für Zuhause und Garten.',
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
        ),
        title: 'Fundierte Recherche',
        description: 'Sorgfältig recherchierte Informationen zu Pflanzenarten und deren Bedürfnissen.',
    },
];

export default function UberUnsPage() {
    return (
        <>
            {/* Hero Section */}
            <section className="hero py-16 md:py-24">
                <div className="container">
                    <div className="max-w-3xl mx-auto text-center">
                        <span className="badge mb-4">🌿 Über uns</span>
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            Über Grüne Hauspflanzen
                        </h1>
                        <p className="text-xl text-gray-600 mb-8">
                            Grüne Hauspflanzen ist ein deutschsprachiger Blog rund um Zimmerpflanzen, Pflanzenpflege, passende Standorte und grüne Wohnideen.
                        </p>
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="section bg-white">
                <div className="container">
                    <h2 className="text-3xl font-bold text-center mb-12">
                        Warum unseren Blog lesen?
                    </h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {benefits.map((benefit, index) => (
                            <div
                                key={index}
                                className="flex items-start gap-4 p-6 rounded-2xl bg-emerald-50"
                            >
                                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                                    {benefit.icon}
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg mb-2">{benefit.title}</h3>
                                    <p className="text-gray-600">{benefit.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Operator Section */}
            <section className="section">
                <div className="container">
                    <div className="max-w-3xl mx-auto">
                        <h2 className="text-3xl font-bold mb-6 text-center">Wer hinter Grüne Hauspflanzen steht</h2>
                        <div className="space-y-5 text-gray-600 leading-relaxed">
                            <p>
                                Grüne Hauspflanzen wird von Franz Xaver Bruckmayer betrieben. Er pflegt die Inhalte,
                                recherchiert die Pflegetipps und hält die Anleitungen aktuell. Hinter der Seite
                                steht keine große Redaktion und kein Botanikerteam, sondern ein Betreiber, der
                                Pflanzenwissen aus verlässlichen Quellen zusammenträgt und so aufbereitet, dass
                                es im Alltag zu Hause auch funktioniert.
                            </p>
                            <p>
                                Die Seite richtet sich an alle, die Zimmerpflanzen halten oder damit anfangen
                                möchten: an Einsteiger, die ihre erste Monstera nicht gleich übergießen wollen,
                                an Pflanzenfreunde mit dunklen Räumen, kleinen Wohnungen oder Haustieren, und an
                                alle, die bei gelben Blättern, Trauermücken oder hängenden Trieben erst einmal
                                verstehen wollen, was ihrer Pflanze fehlt, bevor sie zur Gießkanne greifen.
                            </p>
                        </div>
                        <div className="text-center mt-10">
                            <div className="inline-flex items-center gap-4 p-6 rounded-2xl bg-emerald-50">
                                <div className="flex-shrink-0 w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                    </svg>
                                </div>
                                <div className="text-left">
                                    <h3 className="font-semibold text-lg">Franz Xaver Bruckmayer</h3>
                                    <p className="text-gray-600 text-sm">Betreiber von Grüne Hauspflanzen, dein Ratgeber für Zimmerpflanzen und Pflanzenpflege</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Topics Section */}
            <section className="section bg-white">
                <div className="container">
                    <div className="max-w-3xl mx-auto">
                        <h2 className="text-3xl font-bold mb-6 text-center">Was du hier findest</h2>
                        <div className="space-y-5 text-gray-600 leading-relaxed">
                            <p>
                                Der Schwerpunkt liegt auf ausführlichen Pflegeanleitungen zu einzelnen
                                Zimmerpflanzen, von der Monstera über die Orchidee bis zur Efeutute. Jede
                                Anleitung behandelt Standort, Licht, Gießen, Substrat, Düngen und die
                                häufigsten Probleme der jeweiligen Art, damit du nicht zehn Quellen
                                gegeneinander abwägen musst.
                            </p>
                            <p>
                                Dazu kommen Ratgeber zu Schädlingen und Krankheiten, etwa Trauermücken,
                                Spinnmilben oder Wurzelfäule, Anleitungen zum Vermehren durch Stecklinge und
                                Ableger sowie Auswahlhilfen für besondere Situationen: Pflanzen für wenig
                                Licht, für das Badezimmer, für Anfänger oder für Haushalte mit Katzen und
                                Hunden. Wo eine Pflanze für Tiere giftig ist, steht das ausdrücklich im
                                Artikel und nicht versteckt im Kleingedruckten.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Editorial Section */}
            <section className="section">
                <div className="container">
                    <div className="max-w-3xl mx-auto">
                        <h2 className="text-3xl font-bold mb-6 text-center">Wie unsere Artikel entstehen</h2>
                        <div className="space-y-5 text-gray-600 leading-relaxed">
                            <p>
                                Jeder Artikel beginnt mit Recherche. Angaben zu Lichtbedarf, Gießrhythmus,
                                Temperatur und Giftigkeit werden mit mehreren Quellen abgeglichen, darunter
                                Fachliteratur, botanische Gärten und Herstellerangaben. Bei Giftigkeit für
                                Katzen und Hunde orientieren wir uns an den Listen der ASPCA, weil eine
                                falsche Entwarnung hier echten Schaden anrichten kann.
                            </p>
                            <p>
                                Uns ist wichtig, dass die Tipps zu Hause nachvollziehbar sind. Statt starrer
                                Gießpläne beschreiben wir Prüfmethoden wie die Fingerprobe oder das Gewicht
                                des Topfes, weil der richtige Zeitpunkt zum Gießen von Topfgröße, Substrat
                                und Raumklima abhängt. Wo die Pflege je nach Jahreszeit anders ausfällt,
                                steht das im Text. Und wo ein Ratschlag nur unter bestimmten Bedingungen
                                gilt, sagen wir das dazu, statt ihn als allgemeine Regel zu verkaufen.
                            </p>
                            <p>
                                Unser Anspruch ist einfach: hilfreiche, verständliche und aktuelle
                                Anleitungen, die ein klar abgegrenztes Thema behandeln, statt alles auf
                                einmal. Unterschiede zwischen Arten, Standorten und Pflegefehlern sollen
                                schnell erkennbar sein, damit du die passende Anleitung findest und nicht
                                lange suchen musst.
                            </p>
                            <p>
                                Auch die Bilder wählen wir mit Bedacht. Sie sollen die beschriebene Pflanze
                                und ihre Merkmale möglichst klar zeigen, etwa Blattform, Wuchs oder typische
                                Schadbilder. Sie ersetzen aber keine Diagnose an deiner eigenen Pflanze:
                                Wenn Blätter sich verfärben oder Triebe welken, zählt immer der Blick auf
                                Standort, Substrat und Gießverhalten bei dir zu Hause.
                            </p>
                            <p>
                                Artikel werden nicht einmal veröffentlicht und dann vergessen. Wir prüfen
                                Inhalte regelmäßig, ergänzen fehlende Punkte und korrigieren Fehler, sobald
                                wir sie entdecken oder Leser uns darauf hinweisen. Wenn du in einem Artikel
                                eine falsche Angabe findest, schreib uns bitte eine kurze Nachricht. Wir
                                sehen uns die Stelle an und bessern sie nach.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Transparency Section */}
            <section className="section bg-white">
                <div className="container">
                    <div className="max-w-3xl mx-auto">
                        <h2 className="text-3xl font-bold mb-6 text-center">Transparenz und Finanzierung</h2>
                        <div className="space-y-5 text-gray-600 leading-relaxed">
                            <p>
                                Grüne Hauspflanzen ist für dich kostenlos. Damit die Seite sich trägt, kann
                                sie Werbung anzeigen und Affiliate-Links enthalten. Kaufst du über einen
                                solchen Link ein, erhalten wir möglicherweise eine kleine Provision. Für dich
                                ändert sich der Preis dadurch nicht.
                            </p>
                            <p>
                                Werbung und Provisionen beeinflussen unsere Empfehlungen nicht. Wir nennen
                                Produkte und Methoden, weil sie zur Pflanze und zum Problem passen, nicht weil
                                sie sich besser verkaufen. Hinweise zum Umgang mit deinen Daten findest du in
                                unserer{' '}
                                <Link href="/datenschutz/" className="text-emerald-700 underline">
                                    Datenschutzerklärung
                                </Link>
                                , die rechtlichen Angaben im{' '}
                                <Link href="/impressum/" className="text-emerald-700 underline">
                                    Impressum
                                </Link>
                                .
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section className="section">
                <div className="container">
                    <div className="max-w-3xl mx-auto text-center">
                        <h2 className="text-3xl font-bold mb-6">Kontakt</h2>
                        <p className="text-gray-600 leading-relaxed mb-8">
                            Fragen zu einem Artikel, ein Fehler, der dir aufgefallen ist, oder ein
                            Pflanzenproblem, zu dem dir hier noch eine Anleitung fehlt? Schreib uns an{' '}
                            <a href="mailto:kontakt@gruenhauspflanzen.de" className="text-emerald-700 underline">
                                kontakt@gruenhauspflanzen.de
                            </a>{' '}
                            oder nutze unser{' '}
                            <Link href="/kontakt/" className="text-emerald-700 underline">
                                Kontaktformular
                            </Link>
                            . Wir lesen jede Nachricht und antworten in der Regel innerhalb weniger Tage.
                        </p>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section bg-emerald-50">
                <div className="container text-center">
                    <h2 className="text-3xl font-bold mb-4">
                        Entdecke unseren Blog
                    </h2>
                    <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                        Stöbere durch unsere Artikel und finde Inspiration für deine grüne Oase.
                    </p>
                    <Link href="/blog/" className="btn btn-primary">
                        Unser Blog
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>
                </div>
            </section>
        </>
    );
}
