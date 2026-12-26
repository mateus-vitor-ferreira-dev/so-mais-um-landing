import Icone, { type NomeDoIcone } from './Icone'
import VideoPlayer from './VideoPlayer'

const transcript = 'O jogo não sai... porque falta você! Aí você abre o aplicativo e olha só: aqui tão faltando dois. E aqui... falta só mais um! Você entra, mesmo sem conhecer a galera, e joga! Tá, mas e se for alguém que marca e não aparece? Relaxa. Aqui, todo mundo tem reputação. Depois do jogo, a galera avalia: quem é pontual, quem joga limpo, quem marca e vai. Tá tudo no perfil! E pra você, que administra o espaço? Chega de um sistema pra cada coisa! Quadras, agenda, alunos, professores, mensalidades, estoque... até as bolas que você emprestou! Tudo integrado, num painel só. O jogador acha o jogo. Você cuida de tudo. Só Mais Um. Agora, só falta você!'

const features: Array<[NomeDoIcone, string, string]> = [
  ['chuva', 'Vai chover?', 'A partida mostra a previsão do lugar, hora a hora, e avisa se o tempo virar.'],
  ['convite', 'Só para a sua turma', 'Deixe o jogo aberto, por link ou só para convidados. Dá para pedir nota mínima ou presença.'],
  ['agenda', 'O time da quarta', 'Monte um time fixo, guarde a vaga da galera e veja o histórico de quem jogou.'],
  ['trofeu', 'Campeonato', 'Inscrição, chave, árbitro e placar, rodada por rodada, até sair o campeão.'],
  ['dividir', 'Conta dividida', 'O valor da quadra é dividido pelas vagas. O Pix vai direto para quem organizou.'],
  ['pessoa', 'Gente boa de jogo', 'Siga quem joga bem com você e chame de novo na próxima.'],
]

export default function PlayerSection() {
  return (
    <section id="jogar" className="landing-section">
      <div className="page-width">
        <h2>Seu próximo jogo só precisa de você</h2>
        <div className="player-grid">
          <VideoPlayer number={2} title="Falta só um" duration="45 s" posterAlt="Raquete e bolas de beach tennis na areia" transcript={transcript} />
          <ol className="steps">
            <li><h3>Ache</h3><p>Escolha o esporte e até onde você topa ir. A lista mostra dia, quadra, valor e quantas vagas faltam.</p></li>
            <li><h3>Entre</h3><p>Um toque e a vaga é sua. Você recebe um aviso quando o jogo lota ou muda.</p></li>
            <li><h3>Jogue</h3><p>O app sorteia os times. Depois, todo mundo avalia: quem é pontual, quem joga limpo, quem aparece.</p></li>
          </ol>
        </div>
        <div className="feature-list">
          {features.map(([icon, title, text]) => <div key={title}><Icone nome={icon} /><div><h3>{title}</h3><p>{text}</p></div></div>)}
        </div>
      </div>
    </section>
  )
}
