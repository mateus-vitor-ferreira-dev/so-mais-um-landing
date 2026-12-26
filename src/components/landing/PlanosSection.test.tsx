import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import type { GradeDePlanos } from '@/lib/planos'
import PlanosSection from './PlanosSection'

const grade: GradeDePlanos = {
  parceiroUrl: 'https://preview.example/parceiro',
  planos: [
    { nome: 'Só+1 Básico', funcionalidades: [] },
    { nome: 'Plano da API', funcionalidades: ['DAY_USE', 'ESTATISTICAS'] },
  ],
}

describe('PlanosSection', () => {
  it('renderiza somente nomes e capacidades retornados pela API, sem preço', () => {
    const { container } = render(<PlanosSection grade={grade} />)
    expect(screen.getByRole('columnheader', { name: 'Básico' })).toBeInTheDocument()
    expect(screen.getByRole('columnheader', { name: 'Plano da API' })).toBeInTheDocument()
    expect(screen.getByRole('row', { name: /day use/i })).toHaveTextContent('Não temTem')
    expect(container).not.toHaveTextContent(/R\$|\/mês|preço/i)
  })

  it('some por inteiro quando a API não responde', () => {
    const { container } = render(<PlanosSection grade={null} />)
    expect(container).toBeEmptyDOMElement()
  })

  it('não inventa planos quando a API devolve apenas um', () => {
    render(<PlanosSection grade={{ ...grade, planos: [grade.planos[1]] }} />)
    expect(screen.getByRole('columnheader', { name: 'Plano da API' })).toBeInTheDocument()
    expect(screen.queryByRole('columnheader', { name: 'Básico' })).not.toBeInTheDocument()
  })
})
