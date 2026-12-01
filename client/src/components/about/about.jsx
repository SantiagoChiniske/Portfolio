import "./about.css";

const numeros = [
  { valor: "5+", label: "anos em TI" },
  { valor: "Full Stack", label: "React + Spring Boot" },
  { valor: "ADS", label: "formado pela UNINTER" },
];

// Janela de código que "apresenta" o Santiago: substitui a ilustração antiga.
function CodigoPerfil() {
  return (
    <figure className="code" aria-label="Resumo do perfil em formato de código">
      <div className="code__barra" aria-hidden="true">
        <span /><span /><span />
        <p className="code__arquivo">santiago.js</p>
      </div>
      <pre className="code__corpo">
        <code>
          <span className="c-kw">const</span> <span className="c-var">santiago</span> = {"{\n"}
          {"  "}<span className="c-key">cargo</span>: <span className="c-str">"Dev Full Stack"</span>,{"\n"}
          {"  "}<span className="c-key">local</span>: <span className="c-str">"Curitiba, PR"</span>,{"\n"}
          {"  "}<span className="c-key">front</span>: [<span className="c-str">"React"</span>, <span className="c-str">"Tailwind"</span>],{"\n"}
          {"  "}<span className="c-key">back</span>: [<span className="c-str">"Java"</span>, <span className="c-str">"Spring Boot"</span>,{"\n"}
          {"         "}<span className="c-str">"Node.js"</span>, <span className="c-str">"Python"</span>],{"\n"}
          {"  "}<span className="c-key">banco</span>: [<span className="c-str">"PostgreSQL"</span>, <span className="c-str">"MySQL"</span>],{"\n"}
          {"  "}<span className="c-key">foco</span>: <span className="c-str">"automatizar o manual"</span>,{"\n"}
          {"  "}<span className="c-key">disponivel</span>: <span className="c-kw">true</span>,{"\n"}
          {"};\n\n"}
          <span className="c-var">santiago</span>.<span className="c-fn">resolver</span>(<span className="c-var">seuProblema</span>);
          <span className="code__cursor" aria-hidden="true" />
        </code>
      </pre>
    </figure>
  );
}

function About() {
  return (
    <section className="about section section--soft" id="sobre">
      <div className="container about__inner">
        <div className="about__visual reveal"><CodigoPerfil /></div>

        <div className="about__texto reveal">
          <p className="section__eyebrow">Um pouco sobre mim</p>
          <h2 className="section__title">Da infraestrutura ao código</h2>

          <p>
            Comecei na TI pelo suporte, cuidando de computadores, servidores e usuários. Foi
            ali que percebi que gostava mesmo era de <strong>resolver problemas com código</strong>:
            primeiro com pequenos scripts, depois com sistemas inteiros.
          </p>
          <p>
            Hoje sou <strong>Analista de Gestão de Serviços de TI no Grupo Educacional Bom Jesus</strong>,
            onde desenvolvo automações em Python, integrações via API, portais internos e dashboards que
            reduzem trabalho manual e dão visibilidade para a gestão.
          </p>
          <p>
            Fora da empresa, construo aplicações full stack com <strong>React, Java/Spring Boot,
            Node.js e PostgreSQL</strong>, do banco de dados ao deploy com Docker. Sou formado em
            Análise e Desenvolvimento de Sistemas e busco uma oportunidade como desenvolvedor.
          </p>

          <ul className="about__numeros">
            {numeros.map((n) => (
              <li key={n.label}>
                <strong>{n.valor}</strong>
                <span>{n.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
