import { useEffect, useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import ImgLogo from "../../assets/logo.png";
import "./header.css";

const links = [
  { href: "#sobre", label: "Sobre" },
  { href: "#tecnologias", label: "Tecnologias" },
  { href: "#experiencia", label: "Experiência" },
  { href: "#projetos", label: "Projetos" },
  { href: "#contato", label: "Contato" },
];

function Header() {
  const [aberto, setAberto] = useState(false);
  const [rolou, setRolou] = useState(false);

  useEffect(() => {
    const onScroll = () => setRolou(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setAberto(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className={`header ${rolou ? "header--scrolled" : ""}`}>
      <div className="container header__inner">
        <a href="#inicio" className="header__logo" onClick={() => setAberto(false)}>
          <img src={ImgLogo} alt="" width="146" height="70" className="header__logo-img" />
          <span className="header__logo-text">Santiago Chiniske</span>
        </a>

        <button
          className="header__toggle"
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={aberto}
          aria-controls="menu-principal"
          onClick={() => setAberto((v) => !v)}
        >
          {aberto ? <HiX /> : <HiMenu />}
        </button>

        <nav id="menu-principal" className={`header__nav ${aberto ? "header__nav--open" : ""}`} aria-label="Menu principal">
          <ul className="header__nav-ul">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="header__nav-link" onClick={() => setAberto(false)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
