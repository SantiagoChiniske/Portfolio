import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiArrowDown, HiLocationMarker } from "react-icons/hi";
import ImgPerfil from "../../assets/foto-perfil.webp";
import { contato } from "../../data";
import "./hero.css";

function Hero() {
  return (
    <section className="hero section" id="inicio">
      <div className="container hero__inner">
        <div className="hero__texto">
          <p className="hero__ola">Olá, eu sou o Santiago 👋</p>
          <h1 className="hero__titulo">
            Desenvolvedor <span className="hero__destaque">Full Stack</span>
          </h1>
          <p className="hero__resumo">
            Crio aplicações web completas, do front-end em <strong>React</strong> à API em{" "}
            <strong>Java / Spring Boot</strong> e <strong>Node.js</strong>, e automatizo processos com{" "}
            <strong>Python</strong> para tirar trabalho manual das equipes.
          </p>
          <p className="hero__local">
            <HiLocationMarker aria-hidden="true" /> {contato.cidade} · disponível para oportunidades e freelas
          </p>

          <div className="hero__acoes">
            <a href="#projetos" className="btn btn--primary">
              Ver projetos <HiArrowDown aria-hidden="true" />
            </a>
            <a href="#contato" className="btn btn--ghost">Fale comigo</a>
          </div>

          <div className="hero__social">
            <a href={contato.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href={contato.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
          </div>
        </div>

        <img
          src={ImgPerfil}
          alt="Foto de Santiago Chiniske Pereira"
          className="hero__img"
          width="589"
          height="589"
          fetchpriority="high"
        />
      </div>
    </section>
  );
}

export default Hero;
