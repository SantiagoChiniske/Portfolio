import { FaGithub, FaLinkedin } from "react-icons/fa";
import { contato } from "../../data";
import "./footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        {/* O ano é calculado no navegador, então atualiza sozinho a cada virada de ano */}
        <p>© {new Date().getFullYear()} · Desenvolvido por Santiago Chiniske Pereira</p>
        <div className="footer__social">
          <a href={contato.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
          <a href={contato.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
