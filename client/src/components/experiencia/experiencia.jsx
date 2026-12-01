import { HiLockClosed } from "react-icons/hi";
import { experiencias, projetosEmpresa } from "../../data";
import "./experiencia.css";

function Experiencia() {
  return (
    <section className="section section--soft" id="experiencia">
      <div className="container">
        <p className="section__eyebrow">Onde tenho atuado</p>
        <h2 className="section__title">Experiência</h2>

        <ol className="exp__timeline">
          {experiencias.map((e) => (
            <li key={e.cargo + e.periodo} className="exp__item reveal">
              <span className="exp__periodo">{e.periodo}</span>
              <h3 className="exp__cargo">{e.cargo}</h3>
              <p className="exp__empresa">{e.empresa}</p>
              <p className="exp__texto">{e.texto}</p>
            </li>
          ))}
        </ol>

        <div className="exp__empresa-projetos">
          <h3 className="exp__subtitulo">Projetos entregues na empresa</h3>
          <p className="exp__aviso">
            <HiLockClosed aria-hidden="true" /> Projetos internos: o código e as telas são confidenciais,
            por isso descrevo o problema, a solução e as tecnologias.
          </p>

          <div className="exp__cards">
            {projetosEmpresa.map((p) => (
              <article key={p.titulo} className="exp__card reveal">
                <h4 className="exp__card-titulo">{p.titulo}</h4>
                <p className="exp__card-texto">{p.texto}</p>
                <div className="tags">
                  {p.techs.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experiencia;
