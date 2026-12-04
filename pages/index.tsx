import Head from "next/head";
import Navbar from "../components/navbar";
import Main from "../components/main";
import About from "../components/about";
import Achievement from "../components/achievement";
import Career from "../components/career";
import Footer from "../components/footer";
import { BiArrowToTop } from "react-icons/bi";
import ScrollToTop from "react-scroll-up";
import SkillsSection from "../components/SkillsSection";
import { homeStructuredData, siteUrl } from "../lib/seo";

export default function Home() {
  return (
    <>
      <Head>
        <title>Fabrice Malanga — Développeur web & mobile à Kinshasa</title>
        <meta
          name="description"
          content="Fabrice Malanga, développeur web et mobile indépendant à Kinshasa, RDC. Création de sites web, applications web et mobiles avec Next.js, Flutter et NestJS."
        />
        <link rel="canonical" href={siteUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="fr_CD" />
        <meta property="og:site_name" content="Fabrice Malanga — Lamarcreative" />
        <meta property="og:title" content="Fabrice Malanga — Développeur web & mobile à Kinshasa" />
        <meta
          property="og:description"
          content="Développeur indépendant basé à Kinshasa : sites web, applications web et mobiles."
        />
        <meta property="og:url" content={siteUrl} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Fabrice Malanga — Développeur web & mobile à Kinshasa" />
        <meta
          name="twitter:description"
          content="Développeur indépendant basé à Kinshasa : sites web, applications web et mobiles."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicons.ico" type="image/x-icon" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(homeStructuredData) }}
        />
      </Head>
      <Navbar />
      <main>
        <Main />
        <About />
        <ScrollToTop showUnder={160}>
          <span className="go_up_button">
            {" "}
            <BiArrowToTop size="30" color="white" />{" "}
          </span>
        </ScrollToTop>
        <Achievement />
        <Career />
        <SkillsSection />
      </main>
      <Footer />
    </>
  );
}
