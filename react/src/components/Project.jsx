import SectionTitle from "./SectionTitle";

export default function Project() {
  return (
    <section className="section project" id="projet">
      <div className="container project-grid">
        <div>
          <SectionTitle
            light
            kicker="Projet du sprint 02"
            title="Une landing page en React."
            text="Le projet de cette semaine : reproduire cette page avec Vite, des composants reutilisables et des props."
          />
          <ul className="project-points">
            <li>Vite + React</li>
            <li>JSX et props</li>
            <li>CSS responsive</li>
            <li>Livraison GitHub</li>
          </ul>
        </div>

        <div className="code-card">
          <div className="code-head">App.jsx</div>
          <pre>{`<Header />
<main>
  <Hero />
  <Program />
  <Project />
  <CTA />
</main>
<Footer />`}</pre>
        </div>
      </div>
    </section>
  );
}