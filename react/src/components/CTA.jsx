export default function CTA({ title, text, email }) {
  return (
    <section className="section cta" id="contact">
      <div className="container cta-inner">
        <h2>{title}</h2>
        <p>{text}</p>
        <a className="btn btn-dark" href={`mailto:${email}`}>
          Rejoindre la formation
        </a>
      </div>
    </section>
  );
}