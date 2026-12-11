export default function About() {
    return (
        <div>
            <h1 className="text-2xl font-semibold mb-8">About me</h1>

            <div className="space-y-6 leading-relaxed">
                <p>
                    I'm a full-stack developer in Toronto who came to software
                    through real operational problems. As a bookkeeper and math
                    tutor, I spent my days on manual, repetitive work — and
                    started building web apps to remove it.
                </p>

                <p>
                    I currently build and maintain production tools that tie
                    together the accounting and education domains I know well: a
                    student management app used by an education institution, and
                    an internal tool that automates workflows through the
                    QuickBooks Online API.
                </p>

                <p>
                    My focus is the TypeScript web stack — React, Node.js /
                    Express, and PostgreSQL — with a strong interest in API
                    integrations, authentication, and turning messy real-world
                    workflows into reliable software.
                </p>
            </div>
        </div>
    );
}
