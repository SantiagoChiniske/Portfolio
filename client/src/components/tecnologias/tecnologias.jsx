import { tecnologias } from "../../data";
import "./tecnologias.css";

function Tecnologias() {
  return (
    <section className="section" id="tecnologias">
      <div className="container">
        <p className="section__eyebrow">Minha stack</p>
        <h2 className="section__title">Tecnologias</h2>

        <div className="tec__grid">
          {tecnologias.map((g) => (
            <article key={g.grupo} className="tec__grupo reveal">
              <h3 className="tec__grupo-titulo">{g.grupo}</h3>
              <ul className="tec__lista">
                {g.itens.map(({ nome, Icon, cor }) => (
                  <li key={nome} className="tec__item" style={{ "--cor": cor }}>
                    <Icon aria-hidden="true" className="tec__icon" />
                    {nome}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Tecnologias;
