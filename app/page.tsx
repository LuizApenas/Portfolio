"use client";

import { useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  Mail,
  MessageCircle,
  Moon,
  Printer,
  Sun,
} from "lucide-react";
import {
  education,
  experiences,
  personalInfo,
  projects,
  type ProjectItem,
} from "@/lib/site-data";

type TabMode = "highlights" | "architecture";

const PROFESSIONAL_WORK_IDS = new Set([
  "koris",
  "sistema-documentos",
  "megalaudo-automacao",
]);

export default function PortfolioPage() {
  const [tabs, setTabs] = useState<Record<string, TabMode>>({});
  const [openProjects, setOpenProjects] = useState<Record<string, boolean>>({});
  const [openExp, setOpenExp] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);
  const [darkNeon, setDarkNeon] = useState(true);

  const toggleProject = (id: string) => {
    setOpenProjects((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleExp = (key: string) => {
    setOpenExp((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const professionalWorks = projects.filter((p) =>
    PROFESSIONAL_WORK_IDS.has(p.id)
  );
  const otherProjects = projects.filter(
    (p) => !PROFESSIONAL_WORK_IDS.has(p.id)
  );

  const getTab = (id: string): TabMode => tabs[id] ?? "highlights";

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderProject = (project: ProjectItem, idx: number, prefix: string) => {
    const mode = getTab(project.id);
    const isOpen = Boolean(openProjects[project.id]);
    const hasArch = Boolean(
      project.architecture && project.architecture.length > 0
    );
    const items =
      mode === "architecture" && hasArch
        ? project.architecture!
        : project.highlights;

    return (
      <article key={project.id} className="pt-project-card">
        <div className="pt-project-top">
          <div className="pt-project-title-row">
            <span className="pt-project-code">
              {prefix}-{String(idx + 1).padStart(2, "0")}
            </span>
            <h3 className="pt-project-title">{project.title}</h3>
          </div>

          <div style={{ display: "flex", gap: "0.9rem", alignItems: "center" }}>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pt-project-link"
              >
                site <ExternalLink size={12} />
              </a>
            )}
          </div>
        </div>

        {(project.statusBadge || project.collaborator) && (
          <div className="pt-project-status-line">
            {project.statusBadge}
            {project.statusBadge && project.collaborator && " • "}
            {project.collaborator && (
              <a
                href={project.collaborator.github}
                target="_blank"
                rel="noopener noreferrer"
                className="pt-collab-link"
              >
                @{project.collaborator.github.split("/").pop()}
              </a>
            )}
          </div>
        )}

        <p className="pt-project-tagline">{project.tagline}</p>

        <div className="pt-accordion-row">
          <button
            type="button"
            aria-expanded={isOpen}
            onClick={() => toggleProject(project.id)}
            className="pt-accordion-btn"
          >
            {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            <span>
              {isOpen ? "ocultar detalhes" : "ver detalhes e arquitetura"}
            </span>
          </button>
          <span className="pt-stack-inline">
            {project.stack.slice(0, 4).join(" · ")}
            {project.stack.length > 4 ? ` +${project.stack.length - 4}` : ""}
          </span>
        </div>

        <div className="pt-accordion-panel" data-open={isOpen}>
          <p className="pt-project-desc">{project.description}</p>

          <div className="pt-inspector">
            {hasArch && (
              <div className="pt-inspector-tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "highlights"}
                  onClick={() =>
                    setTabs((prev) => ({
                      ...prev,
                      [project.id]: "highlights",
                    }))
                  }
                  className={`pt-inspector-tab ${
                    mode === "highlights" ? "active" : ""
                  }`}
                >
                  resultados.md
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "architecture"}
                  onClick={() =>
                    setTabs((prev) => ({
                      ...prev,
                      [project.id]: "architecture",
                    }))
                  }
                  className={`pt-inspector-tab ${
                    mode === "architecture" ? "active" : ""
                  }`}
                >
                  arquitetura.yml
                </button>
              </div>
            )}

            <div className="pt-inspector-body">
              <ul className="pt-bullets">
                {items.map((item) => (
                  <li key={item}>
                    <span className="pt-bullet-marker">&gt;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-stack-line">
            stack: {project.stack.join(" | ")}
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="pt-theme-wrap" data-theme={darkNeon ? "dark" : "light"}>
      <div className="pt-shell">
        <div className="pt-window">
          <div className="pt-window-bar">
            <div className="pt-window-left">
              <div className="pt-dots" aria-hidden="true">
                <span className="pt-dot r" />
                <span className="pt-dot y" />
                <span className="pt-dot g" />
              </div>
              <span className="pt-window-title">
                luiz-felipe / curriculo.md (read-only)
              </span>
            </div>

            <div className="pt-window-actions">
              <button
                type="button"
                onClick={() => setDarkNeon((prev) => !prev)}
                className="pt-btn"
              >
                {darkNeon ? <Sun size={13} /> : <Moon size={13} />}
                {darkNeon ? "tema creme" : "dark neon"}
              </button>
              <button type="button" onClick={handleCopyEmail} className="pt-btn">
                {copied ? <Check size={13} /> : <Copy size={13} />}
                {copied ? "e-mail copiado" : "copiar e-mail"}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="pt-btn primary"
              >
                <Printer size={13} />
                imprimir / pdf
              </button>
            </div>
          </div>

          <nav className="pt-cmd-strip" aria-label="Navegação rápida">
            <span className="pt-prompt">luiz@portfolio:~$</span>
            <div className="pt-cmd-links">
              <a href="#sobre" className="pt-cmd-link">
                01.sobre
              </a>
              <a href="#experiencia" className="pt-cmd-link">
                02.experiencia
              </a>
              <a href="#trabalhos" className="pt-cmd-link">
                03.sistemas
              </a>
              <a href="#projetos" className="pt-cmd-link">
                04.projetos
              </a>
              <a href="#contato" className="pt-cmd-link">
                05.contato
              </a>
            </div>
          </nav>

          <main className="pt-body">
            {/* 01. SOBRE MIM */}
            <header id="sobre" className="pt-header">
              <div className="pt-header-top">
                <h1 className="pt-name">{personalInfo.name}</h1>
                <span className="pt-role-text">{personalInfo.role}</span>
              </div>
              <div className="pt-meta-line">
                <span>{personalInfo.location}</span>
              </div>
              <p className="pt-bio">{personalInfo.bio}</p>
            </header>

            {/* 02. MINHA EXPERIÊNCIA */}
            <section id="experiencia" className="pt-section">
              <div className="pt-sec-head">
                <span className="pt-sec-prefix">02.</span>
                <h2 className="pt-sec-title">Minha Experiência & Formação</h2>
              </div>

              <div className="pt-exp-list">
                {experiences.map((exp) => {
                  const key = `${exp.period}-${exp.role}`;
                  const isOpen = Boolean(openExp[key]);
                  return (
                    <article key={key} className="pt-exp-item">
                      <div>
                        <div className="pt-exp-period">{exp.period}</div>
                        <div className="pt-exp-loc">{exp.location}</div>
                      </div>
                      <div>
                        <h3 className="pt-exp-role">{exp.role}</h3>
                        <div className="pt-exp-company">{exp.company}</div>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => toggleExp(key)}
                          className="pt-accordion-btn"
                        >
                          {isOpen ? (
                            <ChevronUp size={14} />
                          ) : (
                            <ChevronDown size={14} />
                          )}
                          <span>
                            {isOpen
                              ? "ocultar atividades"
                              : `ver atividades (${exp.achievements.length})`}
                          </span>
                        </button>
                        <div className="pt-accordion-panel" data-open={isOpen}>
                          <ul className="pt-bullets">
                            {exp.achievements.map((item) => (
                              <li key={item}>
                                <span className="pt-bullet-marker">&gt;</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </article>
                  );
                })}

                <article className="pt-exp-item">
                  <div>
                    <div className="pt-exp-period">{education.period}</div>
                    <div className="pt-exp-loc">{education.status}</div>
                  </div>
                  <div>
                    <h3 className="pt-exp-role">{education.degree}</h3>
                    <div className="pt-exp-company">{education.institution}</div>
                    <div className="pt-stack-line">{education.focus}</div>
                  </div>
                </article>
              </div>
            </section>

            {/* 03. EXPERIÊNCIA PRÁTICA / SISTEMAS ATIVOS */}
            <section id="trabalhos" className="pt-section">
              <div className="pt-sec-head">
                <span className="pt-sec-prefix">03.</span>
                <h2 className="pt-sec-title">
                  Experiência Prática / Sistemas Ativos
                </h2>
              </div>

              <div className="pt-projects">
                {professionalWorks.map((project, idx) =>
                  renderProject(project, idx, "PROD")
                )}
              </div>
            </section>

            {/* 04. PROJETOS */}
            <section id="projetos" className="pt-section">
              <div className="pt-sec-head">
                <span className="pt-sec-prefix">04.</span>
                <h2 className="pt-sec-title">Projetos</h2>
              </div>

              <div className="pt-projects">
                {otherProjects.map((project, idx) =>
                  renderProject(project, idx, "PRJ")
                )}
              </div>
            </section>

            {/* 05. E-MAIL & WHATSAPP */}
            <section id="contato" className="pt-section">
              <div className="pt-sec-head">
                <span className="pt-sec-prefix">05.</span>
                <h2 className="pt-sec-title">Contato: E-mail & WhatsApp</h2>
              </div>

              <div className="pt-contact-grid">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="pt-contact-card"
                >
                  <Mail size={14} />
                  {personalInfo.email}
                </a>
                <a
                  href={personalInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pt-contact-card"
                >
                  <MessageCircle size={14} />
                  WhatsApp {personalInfo.phone}
                </a>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pt-contact-card"
                >
                  github.com/{personalInfo.githubUser}
                  <ExternalLink size={12} />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pt-contact-card"
                >
                  LinkedIn
                  <ExternalLink size={12} />
                </a>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
