# Só+1 Landing

Landing pública do Só+1, feita com Next.js 16, React 19 e TypeScript. A página atende dois percursos: jogadores encontram partidas e donos de espaços conhecem o painel e os planos disponíveis.

## Como a página funciona

São **6 seções** na home:

1. abertura com proposta, vídeo e chamada para cadastro;
2. percurso do jogador, do encontro da partida à avaliação;
3. **12 modalidades** vindas de `GET /sports`, em duas filas arrastáveis;
4. percurso do espaço esportivo, com vídeo e a grade de `GET /plans/public`;
5. dúvidas e contatos;
6. chamada final.

O conteúdo estático é renderizado no servidor. Só os vídeos, as filas de modalidades e o menu do celular são Client Components. Os MP4 não entram no HTML inicial: cada vídeo mostra uma capa e só recebe o arquivo depois do clique.

Quando a API de modalidades não responde, a vitrine usa o catálogo de fallback auditado pelo `contrato:check`. Quando a API de planos falha ou responde com uma grade inválida, a comparação de planos some por inteiro; a página nunca inventa plano, capacidade ou preço.

## Desenvolvimento

Requisitos: Node.js 20.9 ou superior e npm.

```bash
npm ci
npm run dev
```

O site abre em `http://localhost:3000`. `API_URL` é opcional e, quando ausente, usa `https://api.so-mais-um.com`.

## Verificação

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run readme:check
npm run contrato:check
```

- `lint`: regras do ESLint e do Next;
- `typecheck`: TypeScript sem emissão;
- `test`: contratos de conteúdo, API, acessibilidade e interações;
- `build`: exportação estática para `out/`;
- `readme:check`: confere os números deste README contra o código;
- `contrato:check`: compara modalidades e ícones com a API pública.

## Rotas

- `/`: landing;
- `/termos-de-uso`: termos;
- `/politica-de-privacidade`: política de privacidade.

As três rotas compartilham a navegação clara e o mesmo rodapé. Cadastro, login e portal de parceiros continuam fora deste repositório, em `app.so-mais-um.com`.
