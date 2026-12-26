import Icone from './Icone'

const questions = [
  ['É de graça para jogar?', 'É. Você cria a conta, entra em partidas e usa tudo sem pagar. O valor que aparece na partida é a sua parte da quadra. Quem assina o Só+1 é o dono do espaço.'],
  ['Como eu pago a minha parte?', 'Direto para quem organizou, por Pix. O app divide o valor pelas vagas e mostra a chave para quem já entrou. O Só+1 não recebe esse dinheiro.'],
  ['Como são sorteados os times?', 'Quem organiza toca em "Sortear times" e o app divide os confirmados. A diferença entre os times é de no máximo uma pessoa.'],
  ['A quadra onde eu jogo não está no app. E agora?', 'A partida precisa de uma quadra cadastrada. Fale com o dono do espaço para ele entrar no Só+1.'],
  ['Tenho uma quadra. Como eu começo?', 'Você assina um dos planos, cadastra o espaço e a nossa equipe analisa o pedido. Aprovado, você cuida de tudo pelo painel, sem limite de quadras.'],
  ['Posso apagar minha conta?', 'Pode, direto no perfil. Para receber uma cópia dos seus dados, peça pelo contato que está na Política de Privacidade.'],
]

export default function FAQSection() {
  return (
    <section id="duvidas" className="landing-section">
      <div className="page-width faq-grid">
        <h2>Antes de entrar em quadra</h2>
        <div className="faq-list">
          {questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
          {/* roadmap: so-mais-um-api#382 (conferido pelo contrato:check) */}
          <p className="coming-soon"><b>Ainda não temos:</b> avisos pelo WhatsApp. Hoje eles chegam no app e por e-mail.</p>
        </div>
      </div>
      <div className="page-width">
        <div className="contact-box" id="contato">
          <div><h3>Ficou alguma dúvida? Fale com a gente</h3><p>Tem quadra e quer ver o painel antes de assinar? Mostramos para você.</p></div>
          <div className="actions">
            <a className="button button-primary" href="https://wa.me/553591722707?text=Oi!%20Vim%20pelo%20site%20do%20S%C3%B3%2B1."><Icone nome="whatsapp" />Chamar no WhatsApp</a>
            <a className="button button-secondary" href="mailto:empresa.so.mais.um@gmail.com"><Icone nome="email" />Mandar e-mail</a>
          </div>
        </div>
      </div>
    </section>
  )
}
