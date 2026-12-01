import { useState } from "react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { HiMail, HiClipboardCopy, HiCheck } from "react-icons/hi";
import { contato } from "../../data";
import "./contato.css";

const msgWhats = encodeURIComponent("Olá, Santiago! Vi seu portfólio e gostaria de conversar com você.");

const canais = [
  {
    nome: "E-mail",
    valor: contato.email,
    href: `mailto:${contato.email}?subject=${encodeURIComponent("Contato pelo portfólio")}`,
    Icon: HiMail,
  },
  {
    nome: "WhatsApp",
    valor: contato.telefoneFormatado,
    href: `https://wa.me/${contato.whatsapp}?text=${msgWhats}`,
    Icon: FaWhatsapp,
    externo: true,
  },
  {
    nome: "LinkedIn",
    valor: "/in/santiago-chiniske-pereira",
    href: contato.linkedin,
    Icon: FaLinkedin,
    externo: true,
  },
  {
    nome: "GitHub",
    valor: "@SantiagoChiniske",
    href: contato.github,
    Icon: FaGithub,
    externo: true,
  },
];

function Contato() {
  const [copiado, setCopiado] = useState(false);

  const copiarEmail = async () => {
    try {
      await navigator.clipboard.writeText(contato.email);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      window.location.href = `mailto:${contato.email}`;
    }
  };

  return (
    <section className="section section--soft" id="contato">
      <div className="container contato__inner">
        <div className="contato__intro reveal">
          <p className="section__eyebrow">Vamos conversar?</p>
          <h2 className="section__title">Contato</h2>
          <p className="contato__texto">
            Estou aberto a vagas de desenvolvedor, projetos freelance de sistemas web e automações com
            Python. Me chame pelo canal que preferir: costumo responder em até 1 dia útil.
          </p>
          <button type="button" className="btn btn--primary" onClick={copiarEmail} aria-live="polite">
            {copiado ? <><HiCheck aria-hidden="true" /> E-mail copiado!</> : <><HiClipboardCopy aria-hidden="true" /> Copiar e-mail</>}
          </button>
        </div>

        <ul className="contato__canais">
          {canais.map(({ nome, valor, href, Icon, externo }) => (
            <li key={nome} className="reveal">
              <a
                href={href}
                className="contato__card"
                {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <span className="contato__icone"><Icon aria-hidden="true" /></span>
                <span>
                  <strong>{nome}</strong>
                  <span className="contato__valor">{valor}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Contato;
