import type { GradeDePlanos } from '@/lib/planos'
import PlanosSection from './PlanosSection'
import VideoPlayer from './VideoPlayer'

const transcript = 'Terça à noite, quadra vazia... é dinheiro indo embora! Enquanto isso, no WhatsApp: duzentas mensagens, e ninguém sabe quem vai jogar! Calma! Agora existe o Só Mais Um. Nesse painel, você cuida do seu espaço inteiro. Suas quadras, com o preço de cada uma, tudo num lugar só. O jogador acha a sua quadra pelo celular, entra na partida... e pronto! Lotou! E sabe aquela terça vazia? Olha ela agora! E sem vender o mesmo horário duas vezes. Tem escolinha? Você vê as turmas, os alunos, e quem já pagou a mensalidade. Vai abrir um day use? A lista mostra quem entrou, e quem ainda não pagou. Até no estoque do bar, você vê o que tá acabando! Menos confusão no WhatsApp. Mais gente na quadra. Só Mais Um. Bora encher essa agenda?'

export default function OwnerSection({ grade }: { grade: GradeDePlanos | null }) {
  return (
    <section className="owner" id="quadra">
      <div className="page-width">
        <div className="owner-grid">
          <div className="owner-copy">
            <h2>Sua terça à noite não precisa ficar vazia</h2>
            <p>Os jogadores acham a sua quadra pelo app. Você cuida de agenda, turmas, mensalidades, day use e estoque num painel só.</p>
            <div className="actions">
              {/* /seja-parceiro só abre com convite: sem ele, o dono caía em "Convite inválido" */}
              <a className="button button-primary" href="https://wa.me/553591722707?text=Oi!%20Quero%20cadastrar%20meu%20espa%C3%A7o%20no%20S%C3%B3%2B1.">Cadastrar meu espaço</a>
              <a className="button button-secondary" href="#contato">Falar com a gente</a>
            </div>
          </div>
          <VideoPlayer number={1} title="Bora encher a agenda" duration="46 s" posterAlt="Painel do Só+1 com a agenda do dia" transcript={transcript} />
        </div>
        <PlanosSection grade={grade} />
      </div>
    </section>
  )
}
