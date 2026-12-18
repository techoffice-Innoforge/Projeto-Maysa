import { mentoringFormUrl } from '../../links';
import { ContactButton } from '../../components/ContactButton';
import { ServicePanel, ServiceTabs } from './ServiceTabs';

export default function ServicesSection({
  activeService,
  onSelectService,
  tabRefs,
}) {
  return (
    <section className="section wrap" id="caminhos">
      <div className="section-head">
        <div>
          <p className="eyebrow">Como posso ajudar</p>
          <h2>
            Cada realidade pede
            <br />
            uma conversa diferente.
          </h2>
        </div>
        <p>
          Encontre o caminho que faz sentido para você, sua família ou sua
          organização.
        </p>
      </div>
      <ServiceTabs
        activeService={activeService}
        onSelectService={onSelectService}
        tabRefs={tabRefs}
      />
      <ServicePanel id="familias" hidden={activeService !== 'familias'}>
        <div>
          <p className="eyebrow">Mentoria financeira</p>
          <h3 className="service-title">
            Organizar as finanças também é cuidar dos seus planos.
          </h3>
          <p>
            Um acompanhamento pessoal ou em família para olhar para sua relação
            com o dinheiro, alinhar objetivos e construir um planejamento que
            faça sentido na sua rotina.
          </p>
          <ul>
            <li>Organização da vida financeira pessoal e familiar.</li>
            <li>Alinhamento de sonhos e prioridades.</li>
            <li>Escolhas conscientes e planejamento financeiro.</li>
          </ul>
        </div>
        <div>
          <div className="service-side">
            <p className="eyebrow">Como funciona</p>
            <p>
              {'A mentoria divulgada por Maysa tem '}
              <strong>5 encontros online</strong>, com duração média de 1h30, a
              cada 15 dias. Converse para conhecer o formato e a disponibilidade
              atual.
            </p>
          </div>
          <div className="actions">
            <ContactButton className="button" topic="mentoria">
              Conversar sobre mentoria ↗
            </ContactButton>
            <a
              className="button light"
              href={mentoringFormUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Formulário de mentoria
            </a>
          </div>
        </div>
      </ServicePanel>
      <ServicePanel id="empresas" hidden={activeService !== 'empresas'}>
        <div>
          <p className="eyebrow">Palestras e treinamentos</p>
          <h3 className="service-title">
            Educação financeira que aproxima conhecimento e cotidiano.
          </h3>
          <p>
            Conversas sobre finanças pessoais e empresariais para equipes e
            organizações, com tema e formato alinhados à realidade do público.
          </p>
          <ul>
            <li>Palestras sobre educação financeira.</li>
            <li>Treinamentos para equipes.</li>
            <li>Consultoria e orientação conforme a necessidade.</li>
          </ul>
          <figure className="event">
            <div className="event-crop">
              <img
                src="assets/maysa-palestra.webp"
                width="1440"
                height="1440"
                loading="lazy"
                alt="Registro publicado por Maysa da palestra Finanças Pessoal e Empresarial na Symphonie"
              />
            </div>
            <figcaption>
              Conhecimento compartilhado.
              <br />
              Palestra Finanças Pessoal e Empresarial · Symphonie.
            </figcaption>
          </figure>
        </div>
        <div>
          <div className="service-side">
            <p className="eyebrow">Vamos preparar sua proposta</p>
            <p>
              Conte qual é o público, a cidade, a data e o objetivo do encontro.
              Assim, podemos conversar sobre o formato mais adequado.
            </p>
          </div>
          <div className="actions">
            <ContactButton className="button" topic="palestra">
              Solicitar palestra ou treinamento ↗
            </ContactButton>
            <ContactButton className="button" topic="consultoria">
              Consultar sobre consultoria financeira ↗
            </ContactButton>
          </div>
        </div>
      </ServicePanel>
      <ServicePanel id="escolas" hidden={activeService !== 'escolas'}>
        <div>
          <p className="eyebrow">Educação entre gerações</p>
          <h3 className="service-title">
            O aprendizado financeiro começa nas pequenas escolhas.
          </h3>
          <p>
            Uma conversa para aproximar escola e família da educação financeira
            e do exemplo que oferecemos às próximas gerações.
          </p>
          <ul>
            <li>Diálogo sobre hábitos e relação com o dinheiro.</li>
            <li>Educação financeira no contexto familiar.</li>
            <li>Temas e linguagem a definir com a instituição.</li>
          </ul>
        </div>
        <div>
          <div className="service-side">
            <p className="eyebrow">Qual é o seu contexto?</p>
            <p>
              Compartilhe a faixa etária, o público e a proposta da escola para
              avaliarmos juntos a participação da Maysa.
            </p>
          </div>
          <ContactButton
            className="button"
            style={{ marginTop: 28 }}
            topic="escola"
          >
            Conversar sobre minha escola ↗
          </ContactButton>
        </div>
      </ServicePanel>
    </section>
  );
}
