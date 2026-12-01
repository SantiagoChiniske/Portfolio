import { FaGithub } from "react-icons/fa";
import { HiExternalLink, HiCheck } from "react-icons/hi";
import { projetos } from "../../data";
import "./projetos.css";

function Projeto({ p }) {
  return (
    <article className={`proj reveal ${p.destaque || p.largo ? "proj--destaque" : ""} ${p.imagem ? "" : "proj--sem-img"}`}>
      {p.imagem && (
        <div className="proj__img-wrap">
          <img src={p.imagem} alt={p.alt} className="proj__img" loading="lazy" />
        </div>
      )}

      <div className="proj__corpo">
        {p.destaque && <span className="proj__badge">Projeto em destaque</span>}
        <h3 className="proj__titulo">{p.titulo}</h3>
        <p className="proj__texto">{p.descricao}</p>

        {p.destaques && (
          <ul className="proj__destaques">
            {p.destaques.map((d) => (
              <li key={d}><HiCheck aria-hidden="true" /> {d}</li>
            ))}
          </ul>
        )}

        <div className="tags">
          {p.techs.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>

        <div className="proj__links">
          {p.deploy && (
            <a href={p.deploy} target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--sm">
              Ver online <HiExternalLink aria-hidden="true" />
            </a>
          )}
          {p.github && (
            <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--sm">
              <FaGithub aria-hidden="true" /> Código
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function Projetos() {
  return (
    <section className="section" id="projetos">
      <div className="container">
        <p className="section__eyebrow">O que já construí</p>
        <h2 className="section__title">Projetos</h2>

        <div className="proj__grid">
          {projetos.map((p) => (
            <Projeto key={p.titulo} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projetos;
