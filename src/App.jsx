import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const highlights = ["Projetos", "Tecnologias", "Sobre mim"];
  const [highlightIndex, setHighlightIndex] = useState(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setHighlightIndex((prev) => (prev + 1) % highlights.length);
    }, 2500);

    return () => clearInterval(intervalId);
  }, [highlights.length]);

  useEffect(() => {
    document.title = `Portfolio - ${highlights[highlightIndex]}`;
  }, [highlightIndex, highlights]);

  useEffect(() => {
    const timeoutId = setTimeout(() => setIsReady(true), 150);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <div className="page">
      <header className="nav">
        <nav className="nav-links">
          <a href="#projects">Projetos</a>
          <a href="#tech">Tecnologias</a>
          <a href="#about">Sobre mim</a>
        </nav>
        <div className="nav-icons">
          <a
            href="https://github.com/Brunom-Oliveira"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <img className="icon" src="/iconegit.svg" alt="GitHub" />
          </a>
          <a
            href="https://www.linkedin.com/in/bruno-oliveira-445bb2285"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <img className="icon" src="/iconelinkid.svg" alt="LinkedIn" />
          </a>
        </div>
      </header>

      <main>
        <section
          className={`hero reveal ${isReady ? "is-visible" : ""}`}
          id="home"
        >
          <div className="hero-copy">
            <h1>Desenvolvedor front-end criativo</h1>
            <p>
              Transformo ideias em interfaces modernas, acessiveis e focadas em
              resultado para produtos digitais.
            </p>
            <button className="primary" type="button">
              Saber mais
            </button>
          </div>
        </section>

        <section
          className={`projects reveal ${isReady ? "is-visible" : ""}`}
          id="projects"
        >
          <h2>Projetos</h2>
          <div className="projects-grid">
            {[
              {
                title: "Modelagem de Dados Digital",
                url: "https://github.com/Brunom-Oliveira/RID220903_Desafio06",
                description:
                  "Integracao e modelagem de dados de um produto digital.",
                image: "/project-data.svg",
              },
              {
                title: "CRUD de Livros com Node e Prisma",
                url: "https://github.com/Brunom-Oliveira/RID220903_Desafio05",
                description:
                  "API Node.js + Prisma (SQLite) integrada ao front-end React para CRUD de livros.",
                image: "/project-api.svg",
              },
              {
                title: "Gerenciador de Tarefas DNC",
                url: "https://github.com/Brunom-Oliveira/RID-220903_Desafio-Construa-um-Gerenciador-de-Tarefas",
                description:
                  "Projeto realizado para desafio da DNC: construa um gerenciador de tarefas.",
                image: "/project-tasks.svg",
              },
              {
                title: "Landing Page Back-End",
                url: "https://github.com/Brunom-Oliveira/RID-220903_Desafio-Desenvolva-uma-Landing-Page",
                description:
                  "Projeto de desenvolvimento de uma landing page para cursos de Back-End modulo 1.",
                image: "/project-landing.svg",
              },
            ].map((project) => (
              <article
                key={project.title}
                className={`project-card reveal ${isReady ? "is-visible" : ""}`}
              >
                <div className="project-image">
                  <img src={project.image} alt={project.title} />
                </div>
                <h3>{project.title.toUpperCase()}</h3>
                <p>{project.description}</p>
                <a
                  className="ghost"
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  Clique aqui
                </a>
              </article>
            ))}
          </div>
        </section>

        <section
          className={`about reveal ${isReady ? "is-visible" : ""}`}
          id="about"
        >
          <h2>Sobre mim</h2>
          <div className="timeline">
            <img
              className="timeline-icon"
              src="/linhadotempo.svg"
              alt="Linha do tempo"
            />
            {[
              {
                year: "2025",
                text: "Suporte Tecnico - R3 Sistemas (Harpia WMS).",
              },
              {
                year: "2023",
                text: "Encarregado de Expedicao - Epoca Distribuicao.",
              },
              {
                year: "2022",
                text: "Assistente de Logistica II / Faturista - Epoca Distribuicao.",
              },
              {
                year: "2020",
                text: "Auxiliar de Faturamento - Epoca Distribuicao.",
              },
            ].map((item) => (
              <article
                key={item.year}
                className={`reveal ${isReady ? "is-visible" : ""}`}
              >
                <h3>{item.year}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className={`footer reveal ${isReady ? "is-visible" : ""}`}>
        <div className="footer-contact">
          <span>Meu contato: (31) 991862389</span>
          <span>Email: brunomateusoliveira6@gmail.com.br</span>
        </div>
        <div className="footer-icons" id="tech">
          <a
            href="https://github.com/Brunom-Oliveira"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <img className="icon" src="/iconegit.svg" alt="GitHub" />
          </a>
          <a
            href="https://www.linkedin.com/in/bruno-oliveira-445bb2285"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <img className="icon" src="/iconelinkid.svg" alt="LinkedIn" />
          </a>
          <a href="#" target="_blank" rel="noreferrer" aria-label="Figma">
            <img className="icon" src="/iconefigma.svg" alt="Figma" />
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
