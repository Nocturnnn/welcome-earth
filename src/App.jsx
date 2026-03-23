import { useEffect, useRef, useState } from "react";
import "./App.css";

function gerarParticulas() {
  return Array.from({ length: 30 }, (_, i) => ({
    id: i,
    size: Math.random() * 3 + 1,
    left: Math.random() * 100,
    top: Math.random() * 100,
    duration: Math.random() * 10 + 10,
    delay: Math.random() * 8,
    opacity: Math.random() * 0.45 + 0.15,
  }));
}

function App() {
  const [loaded, setLoaded] = useState(false);
  const [particulas] = useState(() => gerarParticulas());
  const pageRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const elements = pageRef.current?.querySelectorAll("[data-reveal]");

    if (!elements?.length) return;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -10% 0px",
      },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const compatibilidade = [
    { nome: "Música", valor: 74 },
    { nome: "Cachorros", valor: 93 },
    { nome: "Humor", valor: 82 },
    { nome: "Culinária", valor: 79 },
    { nome: "Amizade", valor: 97 },
  ];

  return (
    <main className={`page ${loaded ? "page-loaded" : ""}`} ref={pageRef}>
      <div className="scene-video">
        <video autoPlay muted loop playsInline preload="auto">
          <source src="/videos/earth.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="scene-overlay" />
      <div className="scene-vignette" />
      <div className="scene-grid" />

      <div className="particles">
        {particulas.map((particle) => (
          <span
            key={particle.id}
            className="particle"
            style={{
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              animationDuration: `${particle.duration}s`,
              animationDelay: `${particle.delay}s`,
              opacity: particle.opacity,
            }}
          />
        ))}
      </div>

      <div className="container">
        <header className="topbar reveal reveal-1 is-visible">
          <div className="brand">
            <div className="brand-icon" />
            <span>Portal Terra</span>
          </div>

          <nav className="nav-pill">
            <a href="#inicio">Início</a>
            <a href="#dados">Dados</a>
            <a href="#motivos">Motivos</a>
            <a href="#compatibilidade">Compatibilidade</a>
            <a href="#contato">Contato</a>
          </nav>

          <button className="topbar-btn">Criar conta galáctica</button>
        </header>

        <section className="hero-section" id="inicio">
          <article className="hero-card reveal reveal-2 is-visible">
            <div className="hero-video-wrap">
              <video
                className="hero-video"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
              >
                <source src="/videos/earth.mp4" type="video/mp4" />
              </video>

              <div className="hero-video-overlay" />
              <div className="hero-video-glow hero-video-glow-top" />
              <div className="hero-video-glow hero-video-glow-bottom" />
              <div className="hero-reflection" />

              <div className="hero-ui top-left-node">
                <span className="hero-ui-dot" />
                <div>
                  <strong>Córtex</strong>
                  <small>Setor orbital 20.945</small>
                </div>
              </div>

              <div className="hero-ui top-right-node">
                <span className="hero-ui-dot" />
                <div>
                  <strong>Quant</strong>
                  <small>Atmosfera estável</small>
                </div>
              </div>

              <div className="hero-ui left-mid-node">
                <span className="hero-ui-dot" />
                <div>
                  <strong>Aelf</strong>
                  <small>Zona pacífica</small>
                </div>
              </div>

              <div className="hero-ui right-mid-node">
                <span className="hero-ui-dot" />
                <div>
                  <strong>Meeton</strong>
                  <small>Nível social alto</small>
                </div>
              </div>

              <div className="hero-ui bottom-right-node">
                <div>
                  <strong>Horizonte Terra</strong>
                  <small>Contato diplomático ativo</small>
                </div>
              </div>

              <div className="hero-center">
                <div className="hero-badge">
                  ✦ Desbloqueie a experiência terrestre
                </div>

                <h1>
                  Boas-vindas à <span>Terra</span>, visitantes de outras
                  galáxias
                </h1>

                <p>
                  Antes de pensar em atacar, sugerimos observar melhor: este
                  planeta possui oceanos, arte, humor, música, comida absurda e
                  uma espécie curiosamente caótica, porém surpreendentemente
                  criativa.
                </p>

                <div className="hero-actions">
                  <button className="btn-primary">Abrir protocolo</button>
                  <button className="btn-secondary">Descobrir planeta</button>
                </div>
              </div>

              <div className="hero-scroll">
                <span className="scroll-circle">↓</span>
                <small>02/03 · role para baixo</small>
              </div>

              <div className="hero-lines">
                <span />
                <span />
                <span />
              </div>
            </div>

            <div className="hero-brands">
              <span>🌊 Oceanos</span>
              <span>🎵 Música</span>
              <span>☕ Café</span>
              <span>🎨 Arte</span>
              <span>🐶 Cachorros</span>
              <span>🌿 Florestas</span>
              <span>🍕 Pizza</span>
            </div>
          </article>
        </section>

        <section className="content-grid">
          <article className="panel-card reveal reveal-3" data-reveal>
            <div className="card-head">
              <div>
                <span className="eyebrow">Dados planetários</span>
                <h2>Informações essenciais da Terra</h2>
              </div>
            </div>

            <div className="stats-grid">
              <div className="stat-box big">
                <strong>71%</strong>
                <span>da superfície coberta por água</span>
              </div>

              <div className="stat-box">
                <strong>8+ bi</strong>
                <span>habitantes humanos</span>
              </div>

              <div className="stat-box">
                <strong>1 Lua</strong>
                <span>satélite natural principal</span>
              </div>

              <div className="stat-box">
                <strong>3º</strong>
                <span>planeta a partir do Sol</span>
              </div>
            </div>

            <div className="orbit-panel">
              <div className="orbit-ring orbit-1" />
              <div className="orbit-ring orbit-2" />
              <div className="orbit-core">🌍</div>
              <span className="orbit-label orbit-a">Vida</span>
              <span className="orbit-label orbit-b">Lua</span>
              <span className="orbit-label orbit-c">Café</span>
            </div>
          </article>

          <article
            className="reasons-card reveal reveal-4"
            data-reveal
            id="motivos"
          >
            <span className="eyebrow">Argumento diplomático</span>
            <h2>Por que vocês não deveriam atacar a Terra</h2>

            <div className="reason-list">
              <div className="reason-item">
                <h3>Temos memes infinitos</h3>
                <p>
                  Sinceramente, destruir a Terra significaria perder bilhões de
                  memes. Isso inclui gatos, pessoas caindo e coisas que nem
                  fazem sentido, mas são engraçadas mesmo assim.
                </p>
              </div>

              <div className="reason-item">
                <h3>A comida daqui é absurda</h3>
                <p>
                  Pizza, hambúrguer, sushi, brigadeiro, pão de queijo... vocês
                  realmente querem destruir um planeta com esse nível
                  gastronômico? Pensem bem nisso.
                </p>
              </div>

              <div className="reason-item">
                <h3>Humanos são meio estranhos (mas legais)</h3>
                <p>
                  A gente dança sem motivo, ri de coisas aleatórias e cria
                  músicas do nada. Pode não fazer sentido… mas é divertido
                  observar.
                </p>
              </div>

              <div className="reason-item">
                <h3>Wi-Fi (às vezes funciona)</h3>
                <p>
                  Ok, nem sempre é perfeito… mas quando funciona, dá acesso a
                  tudo: conhecimento, entretenimento e vídeos de 10 horas de
                  gatos.
                </p>
              </div>
            </div>
          </article>

          <article
            className="chart-card reveal reveal-5"
            data-reveal
            id="compatibilidade"
          >
            <span className="eyebrow">Compatibilidade interestelar</span>
            <h2>Probabilidade de amizade com humanos</h2>

            <div className="chart-bars refined">
              {compatibilidade.map((item) => (
                <div className="chart-bar refined-bar" key={item.nome}>
                  <div className="bar-track">
                    <span style={{ height: `${item.valor}%` }} />
                  </div>
                  <strong>{item.valor}%</strong>
                  <small>{item.nome}</small>
                </div>
              ))}
            </div>

            <p>
              Conclusão do protocolo: a melhor decisão estratégica é visitar,
              observar e talvez aceitar um convite para conhecer o Brasil antes
              de qualquer ação hostil.
            </p>
          </article>

          <article className="tags-card reveal reveal-6" data-reveal>
            <span className="eyebrow">Recursos do planeta</span>
            <h2>O que a Terra oferece (vale a pena não destruir)</h2>

            <div className="tag-cloud">
              <span>Memes de qualidade duvidosa</span>
              <span>Gatos dominando a internet</span>
              <span>Cachorros que acham que são humanos</span>
              <span>Séries que ninguém termina</span>
              <span>Churrasco de domingo</span>
              <span>Pão de queijo (altamente estratégico)</span>
              <span>Wi-Fi (às vezes funciona)</span>
              <span>Teorias malucas às 3 da manhã</span>
              <span>Dança estranha em festas</span>
              <span>Playlist triste de madrugada</span>
              <span>Café 2 (porque um só não basta)</span>
              <span>Gente dizendo "só mais 5 min"</span>
              <span>Filmes que fazem chorar sem motivo</span>
              <span>Discussões inúteis na internet</span>
            </div>
          </article>

          <article className="mini-card reveal reveal-7" data-reveal>
            <span className="eyebrow">Observação biológica</span>
            <h2>Espécie dominante</h2>
            <p>
              Humanos são barulhentos, contraditórios e emocionais, mas também
              inventivos, afetuosos e ótimos em criar significado onde parece
              haver apenas caos.
            </p>
          </article>

          <article className="mini-card reveal reveal-8" data-reveal>
            <span className="eyebrow">Recomendação de pouso</span>
            <h2>Chegada ideal ao planeta</h2>
            <p>
              Evitem efeitos ameaçadores, sons violentos e luzes agressivas. Uma
              entrada elegante aumenta muito as chances de amizade interestelar.
            </p>
          </article>

          <article className="mini-card reveal reveal-9" data-reveal>
            <span className="eyebrow">Troca cultural</span>
            <h2>Acordo sugerido</h2>
            <p>
              A humanidade propõe um acordo simples e extremamente vantajoso:
              vocês não invadem a Terra e, em troca, ganham acesso ilimitado ao
              nosso melhor conteúdo — comida absurda (pizza, pão de queijo, café
              que sustenta civilizações inteiras e doces que claramente não
              deveriam existir, mas existem), músicas que dão arrepio do nada,
              filmes que fazem chorar por motivo nenhum e memes que não fazem
              sentido algum, mas ainda assim são perigosamente eficientes.
              Também incluímos Wi-Fi (instável, porém cheio de personalidade),
              bilhões de vídeos de gatos dominando tudo, cachorros que acham que
              são gente, e seres humanos capazes de rir, dançar e tomar decisões
              questionáveis às 3 da manhã. Como bônus, oferecemos churrasco de
              domingo, pessoas dizendo “agora vai” sem nenhuma evidência
              científica e uma criatividade caótica que nem nós entendemos
              direito. Sinceramente, destruir um planeta com esse nível de
              entretenimento seria, no mínimo, uma péssima escolha estratégica.
              🚀
            </p>
          </article>

          <article
            className="faq-card reveal reveal-10"
            data-reveal
            id="contato"
          >
            <span className="eyebrow">Perguntas frequentes</span>
            <h2>Primeiro contato com humanos</h2>

            <div className="faq-list">
              <div className="faq-item">
                <strong>Humanos são perigosos?</strong>
                <p>
                  Às vezes para eles mesmos. Com visitantes educados, a chance
                  de diálogo é muito maior.
                </p>
              </div>

              <div className="faq-item">
                <strong>Como pousar sem causar pânico?</strong>
                <p>
                  Evitem lasers ameaçadores, sons assustadores e entradas
                  explosivas. Luz suave ajuda.
                </p>
              </div>

              <div className="faq-item">
                <strong>Vale negociar com a Terra?</strong>
                <p>
                  Sim. Temos falhas, mas também temos arte, afeto, invenção e um
                  gosto estranho por transformar tudo em cultura.
                </p>
              </div>
            </div>
          </article>
        </section>

        <footer className="footer reveal reveal-11" data-reveal>
          <div className="footer-brand">
            <div className="brand-icon" />
            <div>
              <strong>Portal Terra</strong>
              <span>
                Mensagem oficial de boas-vindas para civilizações visitantes.
              </span>
            </div>
          </div>

          <div className="footer-links">
            <a href="#inicio">Início</a>
            <a href="#dados">Dados</a>
            <a href="#motivos">Motivos</a>
            <a href="#compatibilidade">Compatibilidade</a>
          </div>

          <p className="footer-copy">
            Terra © 2026 · Favor não atacar o planeta sem antes experimentar
            café e pão de queijo.
          </p>
        </footer>
      </div>
    </main>
  );
}

export default App;
