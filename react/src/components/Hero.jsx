export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <p className="eyebrow">— Formation web · 2026-2027</p>
          <h1>Une semaine.<br />Un sprint. <span className="green">Un projet.</span></h1>
          <p className="hero-text">Apprendre à créer des interfaces modernes, utiles et responsives, une semaine à la fois.</p>
          <div className="hero-actions">
            <a className="btn btn-dark" href="#programme">Découvrir le programme</a>
            <a className="btn btn-outline" href="#projet">Voir le projet React</a>
          </div>
        </div>
        <div className="stats-card">
          <div className="stats-head"><span>Le programme en chiffres</span><span>• 2026</span></div>
          <div className="stats-row">
            <div><strong>7</strong><span>sprints</span></div>
            <div><strong>5</strong><span>jours / sprint</span></div>
            <div><strong>2</strong><span>groupes</span></div>
          </div>
          <div className="stats-foot"><span>NAJM · Formation Web</span></div>
        </div>
      </div>
    </section>
  );
}