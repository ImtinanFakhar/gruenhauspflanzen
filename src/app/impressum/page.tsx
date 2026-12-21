import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Impressum',
    description: 'Impressum für gruenhauspflanzen.de',
    alternates: {
        canonical: 'https://gruenhauspflanzen.de/impressum/',
    },
};

export default function ImpressumPage() {
    return (
        <section className="section">
            <div className="container">
                <div className="max-w-3xl mx-auto">
                    <h1 className="text-4xl font-bold mb-8">Impressum</h1>

                    <div className="prose prose-lg max-w-none">
                        <h2>Angaben gemäß § 5 DDG</h2>
                        <p>
                            Franz Xaver Bruckmayer<br />
                            Chemnitzer Str. 82<br />
                            44139 Dortmund
                        </p>

                        <h2>Kontakt</h2>
                        <p>
                            E-Mail: <a href="mailto:kontakt@gruenhauspflanzen.de">kontakt@gruenhauspflanzen.de</a><br />
                            Kommunikation in: Deutsch
                        </p>

                        <h2>Inhaltlich verantwortlich</h2>
                        <p>
                            Franz Xaver Bruckmayer<br />
                            Chemnitzer Str. 82, 44139 Dortmund
                        </p>

                        <h2>Haftung für Inhalte</h2>
                        <p>
                            Die Inhalte dieser Website werden mit Sorgfalt erstellt.
                            Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können
                            wir jedoch keine Gewähr übernehmen.
                        </p>

                        <h3>Haftung für Links</h3>
                        <p>
                            Unser Angebot enthält Links zu externen Websites Dritter, auf deren
                            Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden
                            Inhalte auch keine Gewähr übernehmen.
                        </p>

                        <h2>Urheberrecht</h2>
                        <p>
                            Die auf dieser Website erstellten Inhalte und Werke unterliegen dem
                            Urheberrecht. Eine Verwertung außerhalb der gesetzlichen Grenzen bedarf
                            der Zustimmung des jeweiligen Rechteinhabers.
                        </p>

                    </div>
                </div>
            </div>
        </section>
    );
}
