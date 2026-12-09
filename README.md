# Sharks Outreach · 9199

Sistema independente de organização da equipe de Outreach da FRC Sharks #9199. Não depende do SOS, não compartilha seu banco nem altera o sistema de ponto.

## Executar no computador

Requisitos: Node.js 20 ou superior. Não há dependências externas para instalar.

1. Extraia o ZIP e abra a pasta `Sharks-Outreach` no VS Code.
2. Abra um terminal nessa pasta.
3. Execute:

```bash
npm run dev
```

Abra `http://localhost:3000`. Sem configuração do Supabase, o site disponibiliza uma demonstração **local** com exemplos fictícios. As mudanças ficam no navegador; não são sincronizadas nem representam dados reais. Para apagar os exemplos, limpe o armazenamento local deste site. Para testar em outro computador use o modo conectado; o servidor de desenvolvimento escuta somente em 127.0.0.1.

## O que o sistema oferece

| Área | Recursos |
|---|---|
| Visão geral | Indicadores de ações realizadas, participações, pessoa-hora, parcerias, tarefas e recursos |
| Projetos sociais | Eixos, objetivos, metas, responsáveis, prazos e vínculos |
| Ações e eventos | Datas, local, tipo, resultado, participações, voluntariado, evidência e projeto relacionado |
| Tarefas | Kanban, prioridade MoSCoW, impedimentos, responsável, prazo e critério de conclusão |
| Calendário | Ações, tarefas, publicações, prazos de projetos e retornos de parceiros |
| Parcerias | Instituições, contatos institucionais, situação e próximos passos |
| Comunicação | Pauta, canal, publicação, alcance informado e link |
| Equipe | Cadastro de membros e mentores por responsabilidade (não é cadastro de login) |
| Recursos e orçamento | Receitas e despesas, planejadas e realizadas, vínculos e comprovantes |
| Metas de impacto | Indicadores por período e barras de progresso |
| Documentação | Links de materiais, relatórios e evidências autorizadas |
| Relatórios | Filtro por período, CSV e impressão pelo navegador (Salvar como PDF) |
| Administração | Permissões, arquivamento reversível, restauração e trilha de auditoria |

A estética usa o escudo Sharks do projeto anterior, marsala #590c1b, laranja #ff731d, fundo #f7f5f5 e layout responsivo. O painel foi projetado especificamente para Outreach, sem seções de programação do robô ou controle de ponto.

## Configurar o banco (uso real compartilhado)

1. Crie um **novo projeto** em [supabase.com](https://supabase.com/). Não use o banco do SOS.
2. Abra SQL Editor → New query. Cole e execute todo `supabase/schema.sql` uma vez.
3. Em Authentication → Users, crie a conta do primeiro administrador, com e-mail confirmado. Desative cadastro público em Authentication se o projeto for exclusivo da equipe. Não compartilhe senhas.
4. Abra `supabase/primeiro-admin.sql`, substitua `SEU-EMAIL@EXEMPLO.COM` pelo e-mail criado e execute o SQL.
5. Copie a Project URL e a chave **publishable** (ou a antiga anon). Edite `public/config.js`:

```js
export const config = {
  url: 'https://SEU-PROJETO.supabase.co',
  key: 'sb_publishable_SUA_CHAVE_PUBLICA'
};
```

Nunca coloque a chave secret ou service_role no navegador, no código ou no GitHub. O aplicativo recusa chaves de tipo incorreto. Ao configurar o Supabase, a demonstração é desativada e o login real passa a ser exigido. Em produção sem configuração, o sistema permanece bloqueado, sem demonstração automática.

6. Para adicionar integrantes, crie/convide a conta em Authentication → Users, confirme o e-mail e autorize a conta no site → Administração → Contas e permissões. A conta de acesso e o cadastro operacional em Equipe são independentes. Administradores não podem alterar sua própria permissão pelo site. Para recuperação de conta, utilize os recursos do painel Auth do Supabase; esta versão não inclui fluxo próprio de recuperação de senha.

### Segurança

- As três tabelas têm RLS ativada e não permitem operações diretas de anon/authenticated. Funções RPC verificam a conta autenticada e o papel registrado no banco.
- Integrantes autorizados leem e editam registros de Outreach; somente administradores arquivam, restauram, gerenciam papéis e consultam auditoria.
- Arquivamento não exclui o registro. Exige justificativa e guarda o estado anterior e posterior no banco, com data e autor. A tela mostra as últimas 200 operações; não há exclusão de histórico pela interface.
- Controle de revisão impede substituição silenciosa de registros editados por outra pessoa. Em conflito, feche o formulário, saia e entre novamente para carregar a versão atual.
- Links de evidência devem ter acesso restrito no serviço de origem. O app não armazena imagens nem documentos diretamente, nem faz reconhecimento facial. Não registre nomes de crianças, dados sensíveis, endereços privados ou contatos pessoais desnecessários; use dados agregados e consentimento institucional para imagens.
- O banco não foi executado em um projeto Supabase real, pois este ZIP foi solicitado como projeto novo e independente. Valide o SQL e os fluxos de autorização em um projeto de teste antes de usar dados reais.

## Publicar na Vercel

1. Configure o banco e `public/config.js` primeiro.
2. Crie um repositório **novo** no GitHub, por exemplo `Sharks-Outreach`.
3. No terminal da pasta extraída:

```bash
git init
git add .
git commit -m "Sharks Outreach - versão inicial"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/Sharks-Outreach.git
git push -u origin main
```

4. Na Vercel, escolha Add New Project → importe o novo repositório. Framework preset: Other. O `vercel.json` informa build command `npm run build` e output directory `public`. Não selecione o projeto SOS existente.
5. Clique em Deploy. A URL será criada pela Vercel. Faça login com a conta inicial e cadastre a equipe.

## Como são calculados os indicadores

- Participações: soma do número de presenças em ações marcadas como Realizado, não número de pessoas únicas. A mesma pessoa pode participar de mais de uma ação.
- Horas de voluntariado: soma de pessoa-hora informada por ação. Exemplo: 5 pessoas trabalhando 2h = 10 pessoa-hora.
- Alcance digital: métrica por publicação registrada em Comunicação; não é somada às participações presenciais.
- Parcerias ativas e projetos em andamento: situação atual, não reconstrução histórica. Uma meta de parcerias ativas usa a fotografia atual desse indicador.
- Orçamento realizado: apenas receitas e despesas com situação Realizado. Não é extrato bancário.
- Relatório e metas de ações/participações/horas: datas de referência das ações realizadas dentro do período. Uma ação de vários dias é contabilizada pela data inicial.
- Arquivados não contam nos indicadores. Nenhum exemplo é inserido no banco real.

## Estrutura de arquivos

```
Sharks-Outreach/
├── public/
│   ├── index.html         # Interface e estrutura HTML
│   ├── style.css          # Identidade visual e responsividade
│   ├── config.js          # URL e chave pública do novo Supabase
│   ├── assets/            # Escudo da Sharks
│   └── js/
│       ├── model.js       # Campos, validação, indicadores, CSV
│       ├── store.js       # Autenticação, API, demo local
│       └── app.js         # Telas, formulários e interação
├── supabase/
│   ├── schema.sql         # Tabelas, segurança, RPCs e auditoria
│   └── primeiro-admin.sql
├── scripts/               # Servidor local e checagem de build
├── tests/                 # Testes de lógica
├── package.json
├── vercel.json
└── README.md
```

## Testes e validação

```bash
npm test
npm run build
```

Os testes unitários verificam validação de campos e datas, contagem de ações, exclusão lógica dos indicadores, filtros, pendências, links e neutralização de fórmulas no CSV. O build verifica a sintaxe dos módulos e arquivos necessários. O navegador de teste do ambiente de criação bloqueou o acesso ao servidor local (`ERR_BLOCKED_BY_ADMINISTRATOR`); portanto o teste visual e funcional integral no navegador permanece pendente, assim como o teste real do Supabase.

Checklist antes de publicar: criar ação, confirmar os totais, editar, exportar CSV, arquivar e restaurar como administrador, testar que integrante não consegue arquivar ou acessar auditoria, testar conta sem papel, confirmar bloqueio de escrita concorrente e testar a tela no celular. Nenhum recurso do SOS foi alterado durante a criação.

## Outreach 2.0
Aplique `supabase/expansao-outreach.sql` depois do esquema inicial (ou ao banco já existente). Os novos módulos usam a mesma autenticação, auditoria e revisão otimista. Painéis de projetos sociais e educacionais agrupam ações, tarefas, materiais, documentos, avaliações e orçamento. Documentos podem conter texto e links autorizados, com exportação Markdown. Não armazene nomes de crianças, dados pessoais de participantes ou links públicos de imagens sem autorização. As horas/participações são somadas exclusivamente a partir de ações realizadas, evitando duplicação com escalas e avaliações.
