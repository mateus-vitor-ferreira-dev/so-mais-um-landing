import type { Funcionalidade, GradeDePlanos } from '@/lib/planos'

const featureRows: Array<[string, Funcionalidade | 'BASE']> = [
  ['Quadras e agenda', 'BASE'],
  ['Partidas e jogadores', 'BASE'],
  ['Day use', 'DAY_USE'],
  ['Estatísticas', 'ESTATISTICAS'],
  ['Turmas e mensalidades', 'ESCOLINHA'],
  ['Equipamento emprestado', 'EQUIPAMENTOS'],
  ['Estoque do bar', 'ESTOQUE'],
]

function Availability({ available }: { available: boolean }) {
  return available ? (
    <><svg className="plan-check" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg><span className="sr-only-custom">Tem</span></>
  ) : <><span className="plan-no" aria-hidden="true" /><span className="sr-only-custom">Não tem</span></>
}

export default function PlanosSection({ grade }: { grade: GradeDePlanos | null }) {
  if (!grade) return null

  return (
    <div className="plans">
      <h3>O que vem em cada plano</h3>
      <table>
        <thead><tr><td />{grade.planos.map((plan) => <th key={plan.nome} scope="col">{plan.nome.replace(/^Só\+1\s+/i, '')}</th>)}</tr></thead>
        <tbody>
          {featureRows.map(([label, feature]) => (
            <tr key={feature}>
              <th scope="row">{label}</th>
              {grade.planos.map((plan) => <td key={plan.nome}><Availability available={feature === 'BASE' || plan.funcionalidades.includes(feature)} /></td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="plans-note">Nenhum plano limita o número de quadras.</p>
    </div>
  )
}
