import SectionTitle from "./SectionTitle";
import FeatureCard from "./FeatureCard";
import { program } from "../data/program";

export default function Program() {
  return (
    <section className="section" id="programme">
      <div className="container">
        <SectionTitle
          kicker="Le programme"
          title="Apprendre, pratiquer, livrer."
          text="Trois temps forts, un meme objectif : rendre chaque etudiant autonome."
        />
        <div className="cards-grid">
          {program.map((item) => (
            <FeatureCard
              key={item.id}
              number={item.number}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}