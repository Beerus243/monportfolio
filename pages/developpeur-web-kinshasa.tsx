import Head from "next/head";
import Link from "next/link";
import { kinshasaPageStructuredData, siteUrl } from "../lib/seo";

const services = [
  {
    title: "Création de sites web",
    description:
      "Conception et développement de sites web adaptés à votre activité et à vos objectifs.",
  },
  {
    title: "Applications et plateformes web",
    description:
      "Développement d’interfaces web et de fonctionnalités côté client et serveur.",
  },
  {
    title: "Applications mobiles",
    description:
      "Développement d’applications mobiles avec Flutter, en fonction des besoins du projet.",
  },
];

const projects = [
  {
    name: "RDV",
    type: "Application mobile",
    description:
      "Application mobile Flutter avec un backend développé avec NestJS.",
    technologies: "Flutter · NestJS",
  },
  {
    name: "Woubou",
    type: "ERP",
    description:
      "Woubou ERP aide les entreprises à centraliser leurs opérations et leurs données, notamment pour les finances, les stocks, le CRM et les ordres de fabrication.",
    url: "https://woubou.com/",
    linkLabel: "Voir Woubou",
  },
  {
    name: "RCOM",
    type: "Plateforme web B2B",
    description:
      "Démonstration d’une plateforme B2B pour les besoins d’équipement, d’infrastructure et d’aménagement des organisations.",
    technologies: "Next.js · TypeScript · Tailwind CSS",
    url: "https://rcom-five.vercel.app/",
    linkLabel: "Voir la démonstration",
  },
];

const faqs = [
  {
    question: "Fabrice Malanga est-il développeur à Kinshasa ?",
    answer:
      "Oui. Fabrice Malanga est développeur web et mobile indépendant, basé à Kinshasa, en République démocratique du Congo.",
  },
  {
    question: "Quels projets peut-il développer ?",
    answer:
      "Il peut vous accompagner sur la création d’un site web, d’une application web ou d’une application mobile, selon le périmètre et les besoins du projet.",
  },
  {
    question: "Quelles technologies utilise-t-il ?",
    answer:
      "Ses compétences comprennent notamment Next.js, React, TypeScript, Flutter, Dart, NestJS, Node.js, Firebase, MySQL, SQL, les API REST, Docker et l’UI/UX design.",
  },
  {
    question: "Comment discuter d’un projet ou demander un devis ?",
    answer:
      "Écrivez à Fabrice à l’adresse malangafabrice@gmail.com en décrivant votre besoin, les fonctionnalités souhaitées et votre calendrier.",
  },
  {
    question: "Intervient-il en dehors de Kinshasa ?",
    answer:
      "Kinshasa est sa base. Pour un projet situé ailleurs en RDC, contactez-le afin de discuter du besoin et des modalités.",
  },
];

export default function DeveloppeurWebKinshasa() {
  const canonicalUrl = `${siteUrl}developpeur-web-kinshasa`;

  return (
    <>
      <Head>
        <title>Développeur web à Kinshasa — Fabrice Malanga</title>
        <meta
          name="description"
          content="Fabrice Malanga, développeur web et mobile indépendant à Kinshasa, accompagne vos projets de sites web, plateformes et applications mobiles."
        />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="fr_CD" />
        <meta property="og:site_name" content="Fabrice Malanga — Lamarcreative" />
        <meta property="og:title" content="Développeur web à Kinshasa — Fabrice Malanga" />
        <meta
          property="og:description"
          content="Développement web et mobile indépendant à Kinshasa, RDC."
        />
        <meta property="og:url" content={canonicalUrl} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Développeur web à Kinshasa — Fabrice Malanga" />
        <meta
          name="twitter:description"
          content="Développement web et mobile indépendant à Kinshasa, RDC."
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(kinshasaPageStructuredData),
          }}
        />
      </Head>

      <header className="site_header">
        <nav className="local_nav" aria-label="Navigation principale">
          <Link className="site_brand" href="/">
            FM<span>.</span>
          </Link>
          <div className="local_nav_links">
            <a href="#services">Services</a>
            <a href="#projects">Projets</a>
            <a href="#faq">FAQ</a>
          </div>
          <a className="nav_contact" href="mailto:malangafabrice@gmail.com">
            Contact
          </a>
        </nav>
      </header>

      <main className="local_main">
        <div className="local_page">
          <section className="local_hero" aria-labelledby="local-title">
            <p className="local_eyebrow">Lamarcreative · Kinshasa, RDC</p>
            <h1 id="local-title">
              Développeur web et mobile à Kinshasa
            </h1>
            <p className="local_intro">
              Je suis Fabrice Malanga, développeur freelance web et mobile basé
              à Kinshasa, en République démocratique du Congo. J’interviens en
              Full-Stack pour créer des sites web, des plateformes et des
              applications mobiles.
            </p>
            <div className="local_actions">
              <a className="button_primary" href="mailto:malangafabrice@gmail.com">
                Parler de votre projet
              </a>
              <a className="button_secondary" href="#projects">
                Voir des réalisations
              </a>
            </div>
          </section>

          <section id="services" className="local_section">
            <h2>Services de développement web et mobile</h2>
            <p className="local_section_intro">
              Besoin d’un développeur à Kinshasa pour créer un site, une
              plateforme ou une application ? Parlons du besoin, des utilisateurs
              et des fonctionnalités avant de définir la solution.
            </p>
            <div className="local_service_grid">
              {services.map((service) => (
                <article className="local_card" key={service.title}>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="projects" className="local_section">
            <h2>Réalisations sélectionnées</h2>
            <div className="local_project_grid">
              {projects.map((project) => (
                <article className="local_card" key={project.name}>
                  <h3>{project.name}</h3>
                  <p className="local_project_type">{project.type}</p>
                  <p>{project.description}</p>
                  {project.technologies && (
                    <p className="local_technology">{project.technologies}</p>
                  )}
                  {project.url && (
                    <a href={project.url} target="_blank" rel="noreferrer">
                      {project.linkLabel}
                    </a>
                  )}
                </article>
              ))}
            </div>
          </section>

          <section id="technologies" className="local_section">
            <h2>Technologies et compétences</h2>
            <p>
              Selon le projet, je travaille avec Next.js, React, TypeScript,
              JavaScript, Flutter, Dart, NestJS, Node.js, Firebase, MySQL, SQL,
              les API REST, Docker et l’UI/UX design.
            </p>
          </section>

          <section className="local_section">
            <h2>Zone d’intervention</h2>
            <p>
              Je suis basé à Kinshasa, en République démocratique du Congo.
              Pour un projet dans une autre ville de la RDC, contactez-moi afin
              de discuter du besoin et des modalités.
            </p>
          </section>

          <section id="faq" className="local_section">
            <h2>Questions fréquentes</h2>
            <div className="local_faq_list">
              {faqs.map((faq) => (
                <article key={faq.question}>
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="contact" className="local_contact">
            <h2>Vous avez un projet à Kinshasa ?</h2>
            <p>
              Présentez votre idée, vos besoins et vos contraintes. Nous
              pourrons discuter de la prochaine étape.
            </p>
            <a className="button_primary" href="mailto:malangafabrice@gmail.com">
              Écrire à Fabrice Malanga
            </a>
            <p className="local_email">malangafabrice@gmail.com</p>
          </section>
        </div>
      </main>

      <footer className="local_footer">
        <p>© {new Date().getFullYear()} Fabrice Malanga · Lamarcreative</p>
        <Link href="/">Portfolio de Fabrice Malanga</Link>
      </footer>
    </>
  );
}
