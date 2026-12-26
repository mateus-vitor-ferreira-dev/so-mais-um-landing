import VideoPlayer from './VideoPlayer'

const transcript = 'Futebol cancelado... porque faltou um! Beach tennis? Falta uma dupla. E no vôlei de areia... falta só mais um! Todo dia tem gente querendo jogar... e jogo precisando de gente. O Só Mais Um junta os dois! O jogador escolhe o esporte, vê onde tá faltando gente, entra... e o jogo sai! E dá pra saber com quem vai jogar: nota, avaliação e selo de confiável. Agora, pra você, que cuida do espaço: areia, quadra, society, campo ou saibro... fica tudo no mesmo painel! Agenda, turmas, mensalidades, day use, estoque... e até o material emprestado! Qualquer esporte. Um sistema só. Só Mais Um. E aí... qual é o jogo do seu espaço?'

export default function HeroSection() {
  return (
    <div className="page-width hero">
      <h1><span>Falta um? Achou.</span><span>Quer jogar? Entrou.</span></h1>
      <div className="hero-grid">
        <div className="hero-copy">
          <p>Veja as partidas com vaga perto de você, de beach tennis a futebol, e entre com um toque. Para quem joga, é de graça.</p>
          <div className="actions">
            <a className="button button-primary" href="https://app.so-mais-um.com/register">Quero jogar</a>
            <a className="button button-secondary" href="#quadra">Tenho uma quadra</a>
          </div>
        </div>
        <VideoPlayer number={3} title="Veja o Só+1" duration="44 s" posterAlt="Gente jogando vôlei de areia na praia" transcript={transcript} eager />
      </div>
      <ul className="team-line" aria-label="Onze pessoas confirmadas e uma vaga">
        {['R','A','B','D','C','L','M','T','E','G','F'].map((letter) => <li key={letter}>{letter}</li>)}
        <li><a href="https://app.so-mais-um.com/register" aria-label="Falta você. Criar conta">Você</a></li>
      </ul>
      <div className="team-note">
        <p><b>11 confirmados.</b> Falta só mais um.</p>
      </div>
    </div>
  )
}
