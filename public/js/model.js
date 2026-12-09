const select=(key,label,options,required=false)=>({key,label,type:'select',options,required});
const field=(key,label,type='text',required=false,extra={})=>({key,label,type,required,...extra});
const rel=(key,label,kind)=>field(key,label,'relation',false,{kind});
const note=(key,label)=>field(key,label,'textarea');
const status=(options)=>select('status','Situação',options,true);
const base=[field('title','Título','text',true),field('date','Data de referência','date',true),rel('owner','Responsável','people')];
export const sections={
  "projects": {
    "title": "Projetos sociais",
    "singular": "projeto",
    "group": "Impacto",
    "description": "Planeje iniciativas contínuas, objetivos, público e metas.",
    "icon": "◈",
    "fields": [
      {
        "key": "title",
        "label": "Título",
        "type": "text",
        "required": true
      },
      {
        "key": "date",
        "label": "Data de referência",
        "type": "date",
        "required": true
      },
      {
        "key": "owner",
        "label": "Responsável",
        "type": "relation",
        "required": false,
        "kind": "people"
      },
      {
        "key": "status",
        "label": "Situação",
        "type": "select",
        "options": [
          "Planejado",
          "Em andamento",
          "Concluído",
          "Pausado"
        ],
        "required": true
      },
      {
        "key": "category",
        "label": "Eixo",
        "type": "select",
        "options": [
          "Educação STEM",
          "Acessibilidade",
          "Meio ambiente",
          "Comunidade",
          "Mentoria",
          "Outro"
        ],
        "required": false
      },
      {
        "key": "end",
        "label": "Prazo",
        "type": "date",
        "required": false
      },
      {
        "key": "objective",
        "label": "Objetivo e público-alvo",
        "type": "textarea",
        "required": false
      },
      {
        "key": "target",
        "label": "Meta de participações",
        "type": "number",
        "required": false,
        "min": 0
      },
      {
        "key": "notes",
        "label": "Estratégia e próximos passos",
        "type": "textarea",
        "required": false
      },
      {
        "key": "link",
        "label": "Link de referência",
        "type": "url",
        "required": false
      },
      {
        "key": "institution",
        "label": "Instituição parceira",
        "type": "relation",
        "required": false,
        "kind": "partners"
      },
      {
        "key": "audience",
        "label": "Público / região",
        "type": "text",
        "required": false
      },
      {
        "key": "method",
        "label": "Plano de execução e indicadores",
        "type": "textarea",
        "required": false
      },
      {
        "key": "assessment",
        "label": "Avaliação e sustentabilidade",
        "type": "textarea",
        "required": false
      },
      {
        "key": "materials",
        "label": "Recursos e orçamento estimado",
        "type": "textarea",
        "required": false
      }
    ]
  },
  "actions": {
    "title": "Ações e eventos",
    "singular": "ação",
    "group": "Impacto",
    "description": "Organize ações, workshops, demonstrações e resultados realizados.",
    "icon": "✦",
    "fields": [
      {
        "key": "title",
        "label": "Título",
        "type": "text",
        "required": true
      },
      {
        "key": "date",
        "label": "Data de referência",
        "type": "date",
        "required": true
      },
      {
        "key": "owner",
        "label": "Responsável",
        "type": "relation",
        "required": false,
        "kind": "people"
      },
      {
        "key": "status",
        "label": "Situação",
        "type": "select",
        "options": [
          "Planejado",
          "Confirmado",
          "Realizado",
          "Cancelado"
        ],
        "required": true
      },
      {
        "key": "project",
        "label": "Projeto relacionado",
        "type": "relation",
        "required": false,
        "kind": "projects"
      },
      {
        "key": "end",
        "label": "Data final",
        "type": "date",
        "required": false
      },
      {
        "key": "place",
        "label": "Local / instituição",
        "type": "text",
        "required": false
      },
      {
        "key": "category",
        "label": "Formato",
        "type": "select",
        "options": [
          "Workshop",
          "Visita",
          "Demonstração",
          "Mentoria",
          "Campanha",
          "Evento",
          "Outro"
        ],
        "required": false
      },
      {
        "key": "reach",
        "label": "Participações efetivas",
        "type": "number",
        "required": false,
        "min": 0
      },
      {
        "key": "volunteers",
        "label": "Voluntários envolvidos",
        "type": "number",
        "required": false,
        "min": 0
      },
      {
        "key": "hours",
        "label": "Total de horas de voluntariado (pessoa-hora)",
        "type": "number",
        "required": false,
        "min": 0,
        "step": 0.25
      },
      {
        "key": "result",
        "label": "Resultados, metodologia de contagem e aprendizados",
        "type": "textarea",
        "required": false
      },
      {
        "key": "link",
        "label": "Link da evidência",
        "type": "url",
        "required": false
      },
      {
        "key": "education",
        "label": "Projeto educacional",
        "type": "relation",
        "required": false,
        "kind": "education"
      },
      {
        "key": "institution",
        "label": "Instituição parceira",
        "type": "relation",
        "required": false,
        "kind": "partners"
      },
      {
        "key": "audience",
        "label": "Público atendido (agregado)",
        "type": "text",
        "required": false
      },
      {
        "key": "accessibility",
        "label": "Acessibilidade e preparação",
        "type": "textarea",
        "required": false
      },
      {
        "key": "consent",
        "label": "Uso de imagem",
        "type": "select",
        "required": false,
        "options": [
          "Não se aplica",
          "Sem autorização — não divulgar",
          "Autorização confirmada",
          "A verificar"
        ]
      },
      {
        "key": "method",
        "label": "Roteiro, recursos e metodologia de contagem",
        "type": "textarea",
        "required": false
      }
    ]
  },
  "tasks": {
    "title": "Tarefas",
    "singular": "tarefa",
    "group": "Operações",
    "description": "Prioridades, responsáveis, prazos e acompanhamento.",
    "icon": "✓",
    "fields": [
      {
        "key": "title",
        "label": "Título",
        "type": "text",
        "required": true
      },
      {
        "key": "date",
        "label": "Data de referência",
        "type": "date",
        "required": true
      },
      {
        "key": "owner",
        "label": "Responsável",
        "type": "relation",
        "required": false,
        "kind": "people"
      },
      {
        "key": "status",
        "label": "Situação",
        "type": "select",
        "options": [
          "A fazer",
          "Em execução",
          "Em revisão",
          "Concluído"
        ],
        "required": true
      },
      {
        "key": "project",
        "label": "Projeto",
        "type": "relation",
        "required": false,
        "kind": "projects"
      },
      {
        "key": "priority",
        "label": "Prioridade MoSCoW",
        "type": "select",
        "options": [
          "Must · Essencial",
          "Should · Importante",
          "Could · Opcional",
          "Won’t · Fora do ciclo"
        ],
        "required": false
      },
      {
        "key": "notes",
        "label": "Descrição e critério de conclusão",
        "type": "textarea",
        "required": false
      },
      {
        "key": "block",
        "label": "Impedimentos",
        "type": "textarea",
        "required": false
      },
      {
        "key": "education",
        "label": "Projeto educacional",
        "type": "relation",
        "required": false,
        "kind": "education"
      }
    ]
  },
  "partners": {
    "title": "Parcerias",
    "singular": "parceria",
    "group": "Relacionamento",
    "description": "Acompanhe instituições, contatos institucionais e próximos passos.",
    "icon": "◇",
    "fields": [
      {
        "key": "title",
        "label": "Título",
        "type": "text",
        "required": true
      },
      {
        "key": "date",
        "label": "Data de referência",
        "type": "date",
        "required": true
      },
      {
        "key": "owner",
        "label": "Responsável",
        "type": "relation",
        "required": false,
        "kind": "people"
      },
      {
        "key": "status",
        "label": "Situação",
        "type": "select",
        "options": [
          "Mapeada",
          "Contato iniciado",
          "Em negociação",
          "Ativa",
          "Encerrada"
        ],
        "required": true
      },
      {
        "key": "category",
        "label": "Tipo",
        "type": "select",
        "options": [
          "Escola",
          "ONG",
          "Empresa",
          "Universidade",
          "Governo",
          "Equipe FIRST",
          "Outro"
        ],
        "required": false
      },
      {
        "key": "contact",
        "label": "Contato institucional",
        "type": "text",
        "required": false
      },
      {
        "key": "email",
        "label": "E-mail institucional",
        "type": "email",
        "required": false
      },
      {
        "key": "next",
        "label": "Próximo acompanhamento",
        "type": "date",
        "required": false
      },
      {
        "key": "notes",
        "label": "Proposta de colaboração e histórico",
        "type": "textarea",
        "required": false
      },
      {
        "key": "link",
        "label": "Site / documento",
        "type": "url",
        "required": false
      },
      {
        "key": "place",
        "label": "Município / região",
        "type": "text",
        "required": false
      },
      {
        "key": "objective",
        "label": "Objetivos compartilhados",
        "type": "textarea",
        "required": false
      },
      {
        "key": "result",
        "label": "Entregas e resultados",
        "type": "textarea",
        "required": false
      }
    ]
  },
  "media": {
    "title": "Comunicação",
    "singular": "publicação",
    "group": "Relacionamento",
    "description": "Calendário editorial, divulgação de ações e métricas por publicação.",
    "icon": "◉",
    "fields": [
      {
        "key": "title",
        "label": "Título",
        "type": "text",
        "required": true
      },
      {
        "key": "date",
        "label": "Data de referência",
        "type": "date",
        "required": true
      },
      {
        "key": "owner",
        "label": "Responsável",
        "type": "relation",
        "required": false,
        "kind": "people"
      },
      {
        "key": "status",
        "label": "Situação",
        "type": "select",
        "options": [
          "Ideia",
          "Em produção",
          "Em revisão",
          "Publicado"
        ],
        "required": true
      },
      {
        "key": "project",
        "label": "Projeto",
        "type": "relation",
        "required": false,
        "kind": "projects"
      },
      {
        "key": "channel",
        "label": "Canal",
        "type": "select",
        "options": [
          "Instagram",
          "LinkedIn",
          "YouTube",
          "Site",
          "Imprensa",
          "Outro"
        ],
        "required": false
      },
      {
        "key": "reach",
        "label": "Alcance informado pela plataforma",
        "type": "number",
        "required": false,
        "min": 0
      },
      {
        "key": "notes",
        "label": "Pauta, texto e aprovação",
        "type": "textarea",
        "required": false
      },
      {
        "key": "link",
        "label": "Link da publicação",
        "type": "url",
        "required": false
      },
      {
        "key": "education",
        "label": "Projeto educacional",
        "type": "relation",
        "required": false,
        "kind": "education"
      }
    ]
  },
  "budget": {
    "title": "Recursos e orçamento",
    "singular": "lançamento",
    "group": "Operações",
    "description": "Acompanhe doações financeiras, despesas e recursos previstos.",
    "icon": "$",
    "fields": [
      {
        "key": "title",
        "label": "Título",
        "type": "text",
        "required": true
      },
      {
        "key": "date",
        "label": "Data de referência",
        "type": "date",
        "required": true
      },
      {
        "key": "owner",
        "label": "Responsável",
        "type": "relation",
        "required": false,
        "kind": "people"
      },
      {
        "key": "status",
        "label": "Situação",
        "type": "select",
        "options": [
          "Previsto",
          "Confirmado",
          "Realizado",
          "Cancelado"
        ],
        "required": true
      },
      {
        "key": "direction",
        "label": "Tipo",
        "type": "select",
        "options": [
          "Receita",
          "Despesa"
        ],
        "required": true
      },
      {
        "key": "project",
        "label": "Projeto",
        "type": "relation",
        "required": false,
        "kind": "projects"
      },
      {
        "key": "amount",
        "label": "Valor em R$",
        "type": "number",
        "required": true,
        "min": 0,
        "step": 0.01
      },
      {
        "key": "notes",
        "label": "Finalidade e origem do recurso",
        "type": "textarea",
        "required": false
      },
      {
        "key": "link",
        "label": "Comprovante (link privado)",
        "type": "url",
        "required": false
      },
      {
        "key": "education",
        "label": "Projeto educacional",
        "type": "relation",
        "required": false,
        "kind": "education"
      }
    ]
  },
  "people": {
    "title": "Equipe",
    "singular": "integrante",
    "group": "Operações",
    "description": "Organize responsabilidades, membros e mentores de Outreach.",
    "icon": "♧",
    "fields": [
      {
        "key": "title",
        "label": "Nome",
        "type": "text",
        "required": true
      },
      {
        "key": "date",
        "label": "Data de referência",
        "type": "date",
        "required": true
      },
      {
        "key": "status",
        "label": "Situação",
        "type": "select",
        "options": [
          "Ativo",
          "Inativo"
        ],
        "required": true
      },
      {
        "key": "category",
        "label": "Função",
        "type": "select",
        "options": [
          "Coordenação",
          "Projetos sociais",
          "Parcerias",
          "Comunicação",
          "Documentação",
          "Mentoria",
          "Outra"
        ],
        "required": false
      },
      {
        "key": "notes",
        "label": "Responsabilidades",
        "type": "textarea",
        "required": false
      }
    ]
  },
  "evidence": {
    "title": "Documentação",
    "singular": "documento",
    "group": "Documentação",
    "description": "Biblioteca de documentos com conteúdo, versões, vínculos e fontes.",
    "icon": "▤",
    "fields": [
      {
        "key": "title",
        "label": "Título",
        "type": "text",
        "required": true
      },
      {
        "key": "date",
        "label": "Data de referência",
        "type": "date",
        "required": true
      },
      {
        "key": "owner",
        "label": "Responsável",
        "type": "relation",
        "required": false,
        "kind": "people"
      },
      {
        "key": "status",
        "label": "Situação",
        "type": "select",
        "options": [
          "Rascunho",
          "Em revisão",
          "Validado"
        ],
        "required": true
      },
      {
        "key": "project",
        "label": "Projeto",
        "type": "relation",
        "required": false,
        "kind": "projects"
      },
      {
        "key": "action",
        "label": "Ação relacionada",
        "type": "relation",
        "required": false,
        "kind": "actions"
      },
      {
        "key": "category",
        "label": "Tipo",
        "type": "select",
        "options": [
          "Relatório",
          "Material didático",
          "Foto autorizada",
          "Vídeo autorizado",
          "Depoimento autorizado",
          "Ata",
          "Outro",
          "Procedimento",
          "Pesquisa",
          "Apresentação",
          "Certificado"
        ],
        "required": false
      },
      {
        "key": "link",
        "label": "Link do material",
        "type": "url",
        "required": false
      },
      {
        "key": "notes",
        "label": "Contexto, fonte, consentimento e restrições de acesso",
        "type": "textarea",
        "required": false
      },
      {
        "key": "education",
        "label": "Projeto educacional",
        "type": "relation",
        "required": false,
        "kind": "education"
      },
      {
        "key": "version",
        "label": "Versão / revisão",
        "type": "text",
        "required": false
      },
      {
        "key": "content",
        "label": "Conteúdo ou texto do documento",
        "type": "textarea",
        "required": false
      }
    ]
  },
  "goals": {
    "title": "Metas de impacto",
    "singular": "meta",
    "group": "Impacto",
    "description": "Defina objetivos mensuráveis por período e acompanhe o progresso.",
    "icon": "◎",
    "fields": [
      {
        "key": "title",
        "label": "Título",
        "type": "text",
        "required": true
      },
      {
        "key": "date",
        "label": "Data de referência",
        "type": "date",
        "required": true
      },
      {
        "key": "owner",
        "label": "Responsável",
        "type": "relation",
        "required": false,
        "kind": "people"
      },
      {
        "key": "status",
        "label": "Situação",
        "type": "select",
        "options": [
          "Ativa",
          "Encerrada"
        ],
        "required": true
      },
      {
        "key": "metric",
        "label": "Indicador",
        "type": "select",
        "options": [
          "Ações realizadas",
          "Participações",
          "Horas voluntárias",
          "Parcerias ativas"
        ],
        "required": true
      },
      {
        "key": "end",
        "label": "Fim do período",
        "type": "date",
        "required": true
      },
      {
        "key": "target",
        "label": "Meta",
        "type": "number",
        "required": true,
        "min": 1,
        "step": 0.25
      },
      {
        "key": "notes",
        "label": "Como será medida a meta",
        "type": "textarea",
        "required": false
      }
    ]
  },
  "education": {
    "title": "Projetos educacionais",
    "singular": "projeto educacional",
    "group": "Educação",
    "description": "Programas de STEM, robótica, programação e formação de professores.",
    "icon": "▣",
    "fields": [
      {
        "key": "title",
        "label": "Título",
        "type": "text",
        "required": true
      },
      {
        "key": "date",
        "label": "Data de referência",
        "type": "date",
        "required": true
      },
      {
        "key": "owner",
        "label": "Responsável",
        "type": "relation",
        "required": false,
        "kind": "people"
      },
      {
        "key": "status",
        "label": "Situação",
        "type": "select",
        "required": true,
        "options": [
          "Planejado",
          "Em andamento",
          "Concluído",
          "Pausado"
        ]
      },
      {
        "key": "institution",
        "label": "Instituição parceira",
        "type": "relation",
        "required": false,
        "kind": "partners"
      },
      {
        "key": "category",
        "label": "Modalidade",
        "type": "select",
        "required": false,
        "options": [
          "Robótica",
          "Programação",
          "Ciência e matemática",
          "Formação docente",
          "Mentoria FIRST",
          "Inclusão STEM",
          "Outro"
        ]
      },
      {
        "key": "audience",
        "label": "Público e faixa etária (sem nomes)",
        "type": "text",
        "required": false
      },
      {
        "key": "end",
        "label": "Prazo final",
        "type": "date",
        "required": false
      },
      {
        "key": "target",
        "label": "Meta de participações",
        "type": "number",
        "required": false,
        "min": 0,
        "step": 1,
        "max": 100000000
      },
      {
        "key": "classes",
        "label": "Encontros previstos",
        "type": "number",
        "required": false,
        "min": 0,
        "step": 1,
        "max": 100000000
      },
      {
        "key": "objective",
        "label": "Objetivos de aprendizagem",
        "type": "textarea",
        "required": false
      },
      {
        "key": "method",
        "label": "Metodologia e sequência",
        "type": "textarea",
        "required": false
      },
      {
        "key": "materials",
        "label": "Materiais e acessibilidade",
        "type": "textarea",
        "required": false
      },
      {
        "key": "assessment",
        "label": "Critérios de aprendizagem",
        "type": "textarea",
        "required": false
      },
      {
        "key": "notes",
        "label": "Cronograma, riscos e próximos passos",
        "type": "textarea",
        "required": false
      },
      {
        "key": "link",
        "label": "Link do planejamento",
        "type": "url",
        "required": false
      }
    ]
  },
  "lessons": {
    "title": "Planos de aula e oficinas",
    "singular": "plano de aula",
    "group": "Educação",
    "description": "Aulas reutilizáveis, roteiros, materiais e avaliações.",
    "icon": "▤",
    "fields": [
      {
        "key": "title",
        "label": "Título",
        "type": "text",
        "required": true
      },
      {
        "key": "date",
        "label": "Data de referência",
        "type": "date",
        "required": true
      },
      {
        "key": "owner",
        "label": "Responsável",
        "type": "relation",
        "required": false,
        "kind": "people"
      },
      {
        "key": "status",
        "label": "Situação",
        "type": "select",
        "required": true,
        "options": [
          "Rascunho",
          "Em revisão",
          "Validado"
        ]
      },
      {
        "key": "education",
        "label": "Projeto educacional",
        "type": "relation",
        "required": false,
        "kind": "education"
      },
      {
        "key": "category",
        "label": "Tema",
        "type": "select",
        "required": false,
        "options": [
          "Robótica",
          "Programação",
          "Mecânica",
          "Eletrônica",
          "Ciência",
          "Matemática",
          "FIRST",
          "Outro"
        ]
      },
      {
        "key": "audience",
        "label": "Público e pré-requisitos",
        "type": "text",
        "required": false
      },
      {
        "key": "duration",
        "label": "Duração (minutos)",
        "type": "number",
        "required": false,
        "min": 1,
        "step": 1,
        "max": 100000000
      },
      {
        "key": "objective",
        "label": "Objetivos de aprendizagem",
        "type": "textarea",
        "required": false
      },
      {
        "key": "method",
        "label": "Roteiro passo a passo",
        "type": "textarea",
        "required": false
      },
      {
        "key": "materials",
        "label": "Materiais e preparação",
        "type": "textarea",
        "required": false
      },
      {
        "key": "accessibility",
        "label": "Adaptações e acessibilidade",
        "type": "textarea",
        "required": false
      },
      {
        "key": "assessment",
        "label": "Atividade de avaliação",
        "type": "textarea",
        "required": false
      },
      {
        "key": "version",
        "label": "Versão",
        "type": "text",
        "required": false
      },
      {
        "key": "link",
        "label": "Material complementar",
        "type": "url",
        "required": false
      }
    ]
  },
  "mentoring": {
    "title": "Mentorias e formação",
    "singular": "mentoria",
    "group": "Educação",
    "description": "Acompanhamento de grupos, professores e equipes FIRST.",
    "icon": "◎",
    "fields": [
      {
        "key": "title",
        "label": "Título",
        "type": "text",
        "required": true
      },
      {
        "key": "date",
        "label": "Data de referência",
        "type": "date",
        "required": true
      },
      {
        "key": "owner",
        "label": "Responsável",
        "type": "relation",
        "required": false,
        "kind": "people"
      },
      {
        "key": "status",
        "label": "Situação",
        "type": "select",
        "required": true,
        "options": [
          "Planejado",
          "Em andamento",
          "Concluído",
          "Pausado"
        ]
      },
      {
        "key": "education",
        "label": "Projeto educacional",
        "type": "relation",
        "required": false,
        "kind": "education"
      },
      {
        "key": "institution",
        "label": "Instituição parceira",
        "type": "relation",
        "required": false,
        "kind": "partners"
      },
      {
        "key": "audience",
        "label": "Grupo / equipe atendida",
        "type": "text",
        "required": false
      },
      {
        "key": "end",
        "label": "Próximo marco / encerramento",
        "type": "date",
        "required": false
      },
      {
        "key": "objective",
        "label": "Necessidade identificada",
        "type": "textarea",
        "required": false
      },
      {
        "key": "method",
        "label": "Plano de acompanhamento",
        "type": "textarea",
        "required": false
      },
      {
        "key": "result",
        "label": "Evolução e resultados",
        "type": "textarea",
        "required": false
      },
      {
        "key": "link",
        "label": "Registro autorizado",
        "type": "url",
        "required": false
      }
    ]
  },
  "campaigns": {
    "title": "Campanhas e mobilização",
    "singular": "campanha",
    "group": "Impacto",
    "description": "Arrecadações, campanhas ambientais e comunitárias.",
    "icon": "✦",
    "fields": [
      {
        "key": "title",
        "label": "Título",
        "type": "text",
        "required": true
      },
      {
        "key": "date",
        "label": "Data de referência",
        "type": "date",
        "required": true
      },
      {
        "key": "owner",
        "label": "Responsável",
        "type": "relation",
        "required": false,
        "kind": "people"
      },
      {
        "key": "status",
        "label": "Situação",
        "type": "select",
        "required": true,
        "options": [
          "Planejado",
          "Em andamento",
          "Concluído",
          "Pausado"
        ]
      },
      {
        "key": "project",
        "label": "Projeto social",
        "type": "relation",
        "required": false,
        "kind": "projects"
      },
      {
        "key": "institution",
        "label": "Instituição parceira",
        "type": "relation",
        "required": false,
        "kind": "partners"
      },
      {
        "key": "end",
        "label": "Encerramento",
        "type": "date",
        "required": false
      },
      {
        "key": "unit",
        "label": "Unidade (kg, kits, itens etc.)",
        "type": "text",
        "required": false
      },
      {
        "key": "target",
        "label": "Meta de arrecadação",
        "type": "number",
        "required": false,
        "min": 0,
        "step": 1,
        "max": 100000000
      },
      {
        "key": "collected",
        "label": "Quantidade arrecadada",
        "type": "number",
        "required": false,
        "min": 0,
        "step": 1,
        "max": 100000000
      },
      {
        "key": "distributed",
        "label": "Quantidade destinada",
        "type": "number",
        "required": false,
        "min": 0,
        "step": 1,
        "max": 100000000
      },
      {
        "key": "objective",
        "label": "Objetivo e público agregado",
        "type": "textarea",
        "required": false
      },
      {
        "key": "method",
        "label": "Logística de coleta e entrega",
        "type": "textarea",
        "required": false
      },
      {
        "key": "result",
        "label": "Prestação de contas",
        "type": "textarea",
        "required": false
      },
      {
        "key": "link",
        "label": "Comprovante autorizado",
        "type": "url",
        "required": false
      }
    ]
  },
  "evaluation": {
    "title": "Avaliação de impacto",
    "singular": "avaliação",
    "group": "Impacto",
    "description": "Aprendizagem, satisfação e resultados verificáveis em dados agregados.",
    "icon": "◉",
    "fields": [
      {
        "key": "title",
        "label": "Título",
        "type": "text",
        "required": true
      },
      {
        "key": "date",
        "label": "Data de referência",
        "type": "date",
        "required": true
      },
      {
        "key": "owner",
        "label": "Responsável",
        "type": "relation",
        "required": false,
        "kind": "people"
      },
      {
        "key": "status",
        "label": "Situação",
        "type": "select",
        "required": true,
        "options": [
          "Rascunho",
          "Em revisão",
          "Validado"
        ]
      },
      {
        "key": "project",
        "label": "Projeto social",
        "type": "relation",
        "required": false,
        "kind": "projects"
      },
      {
        "key": "education",
        "label": "Projeto educacional",
        "type": "relation",
        "required": false,
        "kind": "education"
      },
      {
        "key": "action",
        "label": "Ação / evento",
        "type": "relation",
        "required": false,
        "kind": "actions"
      },
      {
        "key": "category",
        "label": "Método",
        "type": "select",
        "required": false,
        "options": [
          "Questionário anônimo",
          "Pré e pós-teste",
          "Observação",
          "Entrevista anonimizada",
          "Indicador operacional",
          "Outro"
        ]
      },
      {
        "key": "sample",
        "label": "Tamanho da amostra",
        "type": "number",
        "required": false,
        "min": 0,
        "step": 1,
        "max": 100000000
      },
      {
        "key": "metric",
        "label": "Indicador medido",
        "type": "text",
        "required": false
      },
      {
        "key": "baseline",
        "label": "Linha de base",
        "type": "number",
        "required": false,
        "min": 0,
        "step": 0.01,
        "max": 100000000
      },
      {
        "key": "outcome",
        "label": "Resultado observado",
        "type": "number",
        "required": false,
        "min": 0,
        "step": 0.01,
        "max": 100000000
      },
      {
        "key": "unit",
        "label": "Unidade (% / pontos etc.)",
        "type": "text",
        "required": false
      },
      {
        "key": "method",
        "label": "Metodologia e período",
        "type": "textarea",
        "required": false
      },
      {
        "key": "result",
        "label": "Interpretação e limitações",
        "type": "textarea",
        "required": false
      },
      {
        "key": "link",
        "label": "Dados agregados / evidência",
        "type": "url",
        "required": false
      }
    ]
  },
  "volunteering": {
    "title": "Voluntariado",
    "singular": "atividade voluntária",
    "group": "Operações",
    "description": "Escalas e logística de apoio às ações.",
    "icon": "♧",
    "fields": [
      {
        "key": "title",
        "label": "Título",
        "type": "text",
        "required": true
      },
      {
        "key": "date",
        "label": "Data de referência",
        "type": "date",
        "required": true
      },
      {
        "key": "owner",
        "label": "Responsável",
        "type": "relation",
        "required": false,
        "kind": "people"
      },
      {
        "key": "status",
        "label": "Situação",
        "type": "select",
        "required": true,
        "options": [
          "Planejado",
          "Confirmado",
          "Realizado",
          "Cancelado"
        ]
      },
      {
        "key": "action",
        "label": "Ação / evento",
        "type": "relation",
        "required": false,
        "kind": "actions"
      },
      {
        "key": "project",
        "label": "Projeto social",
        "type": "relation",
        "required": false,
        "kind": "projects"
      },
      {
        "key": "education",
        "label": "Projeto educacional",
        "type": "relation",
        "required": false,
        "kind": "education"
      },
      {
        "key": "place",
        "label": "Local",
        "type": "text",
        "required": false
      },
      {
        "key": "startTime",
        "label": "Horário inicial",
        "type": "time",
        "required": false
      },
      {
        "key": "endTime",
        "label": "Horário final",
        "type": "time",
        "required": false
      },
      {
        "key": "target",
        "label": "Vagas previstas",
        "type": "number",
        "required": false,
        "min": 0,
        "step": 1,
        "max": 100000000
      },
      {
        "key": "volunteers",
        "label": "Voluntários confirmados",
        "type": "number",
        "required": false,
        "min": 0,
        "step": 1,
        "max": 100000000
      },
      {
        "key": "notes",
        "label": "Funções e instruções",
        "type": "textarea",
        "required": false
      }
    ]
  },
  "resources": {
    "title": "Materiais e recursos",
    "singular": "recurso",
    "group": "Operações",
    "description": "Materiais de oficinas, reservas e necessidades de reposição.",
    "icon": "◇",
    "fields": [
      {
        "key": "title",
        "label": "Título",
        "type": "text",
        "required": true
      },
      {
        "key": "date",
        "label": "Data de referência",
        "type": "date",
        "required": true
      },
      {
        "key": "owner",
        "label": "Responsável",
        "type": "relation",
        "required": false,
        "kind": "people"
      },
      {
        "key": "status",
        "label": "Situação",
        "type": "select",
        "required": true,
        "options": [
          "Disponível",
          "Reservado",
          "Em uso",
          "Indisponível"
        ]
      },
      {
        "key": "project",
        "label": "Projeto social",
        "type": "relation",
        "required": false,
        "kind": "projects"
      },
      {
        "key": "education",
        "label": "Projeto educacional",
        "type": "relation",
        "required": false,
        "kind": "education"
      },
      {
        "key": "category",
        "label": "Categoria",
        "type": "text",
        "required": false
      },
      {
        "key": "place",
        "label": "Armazenamento",
        "type": "text",
        "required": false
      },
      {
        "key": "quantity",
        "label": "Quantidade física",
        "type": "number",
        "required": true,
        "min": 0
      },
      {
        "key": "minimum",
        "label": "Estoque mínimo",
        "type": "number",
        "required": false,
        "min": 0,
        "step": 1,
        "max": 100000000
      },
      {
        "key": "reserved",
        "label": "Quantidade reservada",
        "type": "number",
        "required": false,
        "min": 0,
        "step": 1,
        "max": 100000000
      },
      {
        "key": "unit",
        "label": "Unidade",
        "type": "text",
        "required": false
      },
      {
        "key": "unitPrice",
        "label": "Custo unitário estimado (R$)",
        "type": "number",
        "required": false,
        "min": 0,
        "step": 0.01,
        "max": 100000000
      },
      {
        "key": "notes",
        "label": "Conservação e reposição",
        "type": "textarea",
        "required": false
      },
      {
        "key": "link",
        "label": "Referência",
        "type": "url",
        "required": false
      }
    ]
  },
  "meetings": {
    "title": "Reuniões e atas",
    "singular": "reunião",
    "group": "Documentação",
    "description": "Decisões, responsáveis, encaminhamentos e prazos.",
    "icon": "▤",
    "fields": [
      {
        "key": "title",
        "label": "Título",
        "type": "text",
        "required": true
      },
      {
        "key": "date",
        "label": "Data de referência",
        "type": "date",
        "required": true
      },
      {
        "key": "owner",
        "label": "Responsável",
        "type": "relation",
        "required": false,
        "kind": "people"
      },
      {
        "key": "status",
        "label": "Situação",
        "type": "select",
        "required": true,
        "options": [
          "Planejado",
          "Realizado",
          "Cancelado"
        ]
      },
      {
        "key": "project",
        "label": "Projeto social",
        "type": "relation",
        "required": false,
        "kind": "projects"
      },
      {
        "key": "education",
        "label": "Projeto educacional",
        "type": "relation",
        "required": false,
        "kind": "education"
      },
      {
        "key": "institution",
        "label": "Instituição parceira",
        "type": "relation",
        "required": false,
        "kind": "partners"
      },
      {
        "key": "place",
        "label": "Local / canal",
        "type": "text",
        "required": false
      },
      {
        "key": "agenda",
        "label": "Pauta",
        "type": "textarea",
        "required": false
      },
      {
        "key": "content",
        "label": "Ata e decisões",
        "type": "textarea",
        "required": false
      },
      {
        "key": "notes",
        "label": "Encaminhamentos e responsáveis",
        "type": "textarea",
        "required": false
      },
      {
        "key": "end",
        "label": "Data de acompanhamento",
        "type": "date",
        "required": false
      },
      {
        "key": "link",
        "label": "Ata ou material",
        "type": "url",
        "required": false
      }
    ]
  },
  "procedures": {
    "title": "Procedimentos e manuais",
    "singular": "procedimento",
    "group": "Documentação",
    "description": "Padronização de eventos, comunicação, segurança e transição.",
    "icon": "▤",
    "fields": [
      {
        "key": "title",
        "label": "Título",
        "type": "text",
        "required": true
      },
      {
        "key": "date",
        "label": "Data de referência",
        "type": "date",
        "required": true
      },
      {
        "key": "owner",
        "label": "Responsável",
        "type": "relation",
        "required": false,
        "kind": "people"
      },
      {
        "key": "status",
        "label": "Situação",
        "type": "select",
        "required": true,
        "options": [
          "Rascunho",
          "Em revisão",
          "Validado"
        ]
      },
      {
        "key": "category",
        "label": "Área",
        "type": "select",
        "required": false,
        "options": [
          "Organização",
          "Eventos",
          "Educação",
          "Segurança",
          "Comunicação",
          "Parcerias",
          "Financeiro",
          "Transição de equipe"
        ]
      },
      {
        "key": "version",
        "label": "Versão",
        "type": "text",
        "required": false
      },
      {
        "key": "end",
        "label": "Revisar até",
        "type": "date",
        "required": false
      },
      {
        "key": "objective",
        "label": "Finalidade e escopo",
        "type": "textarea",
        "required": false
      },
      {
        "key": "content",
        "label": "Procedimento passo a passo",
        "type": "textarea",
        "required": false
      },
      {
        "key": "materials",
        "label": "Recursos e responsabilidades",
        "type": "textarea",
        "required": false
      },
      {
        "key": "notes",
        "label": "Critérios de validação e histórico",
        "type": "textarea",
        "required": false
      },
      {
        "key": "link",
        "label": "Complemento",
        "type": "url",
        "required": false
      }
    ]
  },
  "risks": {
    "title": "Riscos e checklist",
    "singular": "risco / verificação",
    "group": "Operações",
    "description": "Segurança, acessibilidade, autorizações e preparação.",
    "icon": "!",
    "fields": [
      {
        "key": "title",
        "label": "Título",
        "type": "text",
        "required": true
      },
      {
        "key": "date",
        "label": "Data de referência",
        "type": "date",
        "required": true
      },
      {
        "key": "owner",
        "label": "Responsável",
        "type": "relation",
        "required": false,
        "kind": "people"
      },
      {
        "key": "status",
        "label": "Situação",
        "type": "select",
        "required": true,
        "options": [
          "Pendente",
          "Em tratamento",
          "Verificado",
          "Encerrado"
        ]
      },
      {
        "key": "action",
        "label": "Ação / evento",
        "type": "relation",
        "required": false,
        "kind": "actions"
      },
      {
        "key": "project",
        "label": "Projeto social",
        "type": "relation",
        "required": false,
        "kind": "projects"
      },
      {
        "key": "education",
        "label": "Projeto educacional",
        "type": "relation",
        "required": false,
        "kind": "education"
      },
      {
        "key": "category",
        "label": "Tipo",
        "type": "select",
        "required": false,
        "options": [
          "Logística",
          "Segurança",
          "Acessibilidade",
          "Autorização de imagem",
          "Materiais",
          "Comunicação",
          "Financeiro",
          "Outro"
        ]
      },
      {
        "key": "probability",
        "label": "Probabilidade (1–5)",
        "type": "number",
        "required": false,
        "min": 1,
        "step": 1,
        "max": 5
      },
      {
        "key": "severity",
        "label": "Impacto (1–5)",
        "type": "number",
        "required": false,
        "min": 1,
        "step": 1,
        "max": 5
      },
      {
        "key": "objective",
        "label": "Risco ou verificação",
        "type": "textarea",
        "required": false
      },
      {
        "key": "method",
        "label": "Medida preventiva",
        "type": "textarea",
        "required": false
      },
      {
        "key": "result",
        "label": "Resultado",
        "type": "textarea",
        "required": false
      }
    ]
  },
  "funding": {
    "title": "Captação e patrocínios",
    "singular": "oportunidade",
    "group": "Relacionamento",
    "description": "Editais, propostas e contrapartidas.",
    "icon": "$",
    "fields": [
      {
        "key": "title",
        "label": "Título",
        "type": "text",
        "required": true
      },
      {
        "key": "date",
        "label": "Data de referência",
        "type": "date",
        "required": true
      },
      {
        "key": "owner",
        "label": "Responsável",
        "type": "relation",
        "required": false,
        "kind": "people"
      },
      {
        "key": "status",
        "label": "Situação",
        "type": "select",
        "required": true,
        "options": [
          "Mapeada",
          "Em preparação",
          "Enviada",
          "Aprovada",
          "Recusada",
          "Encerrada"
        ]
      },
      {
        "key": "institution",
        "label": "Instituição parceira",
        "type": "relation",
        "required": false,
        "kind": "partners"
      },
      {
        "key": "project",
        "label": "Projeto social",
        "type": "relation",
        "required": false,
        "kind": "projects"
      },
      {
        "key": "education",
        "label": "Projeto educacional",
        "type": "relation",
        "required": false,
        "kind": "education"
      },
      {
        "key": "end",
        "label": "Prazo de envio / retorno",
        "type": "date",
        "required": false
      },
      {
        "key": "amount",
        "label": "Valor potencial em R$",
        "type": "number",
        "required": false,
        "min": 0,
        "step": 0.01,
        "max": 100000000
      },
      {
        "key": "objective",
        "label": "Objetivo da proposta",
        "type": "textarea",
        "required": false
      },
      {
        "key": "notes",
        "label": "Requisitos, contrapartidas e próximos passos",
        "type": "textarea",
        "required": false
      },
      {
        "key": "link",
        "label": "Edital / proposta",
        "type": "url",
        "required": false
      }
    ]
  },
  "strategy": {
    "title": "Planejamento estratégico",
    "singular": "objetivo estratégico",
    "group": "Impacto",
    "description": "Prioridades de temporada, SMART e 5W2H.",
    "icon": "◎",
    "fields": [
      {
        "key": "title",
        "label": "Título",
        "type": "text",
        "required": true
      },
      {
        "key": "date",
        "label": "Data de referência",
        "type": "date",
        "required": true
      },
      {
        "key": "owner",
        "label": "Responsável",
        "type": "relation",
        "required": false,
        "kind": "people"
      },
      {
        "key": "status",
        "label": "Situação",
        "type": "select",
        "required": true,
        "options": [
          "Planejado",
          "Em andamento",
          "Concluído",
          "Pausado"
        ]
      },
      {
        "key": "end",
        "label": "Prazo final",
        "type": "date",
        "required": false
      },
      {
        "key": "category",
        "label": "Eixo",
        "type": "select",
        "required": false,
        "options": [
          "Educação",
          "Comunidade",
          "Sustentabilidade",
          "Inclusão",
          "Parcerias",
          "Comunicação",
          "Gestão"
        ]
      },
      {
        "key": "objective",
        "label": "Objetivo SMART",
        "type": "textarea",
        "required": false
      },
      {
        "key": "method",
        "label": "5W2H: ações, responsáveis, local, prazo, método e custo",
        "type": "textarea",
        "required": false
      },
      {
        "key": "assessment",
        "label": "Indicadores e critérios de sucesso",
        "type": "textarea",
        "required": false
      },
      {
        "key": "notes",
        "label": "Restrições, riscos e revisão",
        "type": "textarea",
        "required": false
      }
    ]
  },
  "lessonsLearned": {
    "title": "Lições aprendidas",
    "singular": "aprendizado",
    "group": "Documentação",
    "description": "Memória institucional e continuidade entre temporadas.",
    "icon": "◈",
    "fields": [
      {
        "key": "title",
        "label": "Título",
        "type": "text",
        "required": true
      },
      {
        "key": "date",
        "label": "Data de referência",
        "type": "date",
        "required": true
      },
      {
        "key": "owner",
        "label": "Responsável",
        "type": "relation",
        "required": false,
        "kind": "people"
      },
      {
        "key": "status",
        "label": "Situação",
        "type": "select",
        "required": true,
        "options": [
          "Rascunho",
          "Em revisão",
          "Validado"
        ]
      },
      {
        "key": "project",
        "label": "Projeto social",
        "type": "relation",
        "required": false,
        "kind": "projects"
      },
      {
        "key": "education",
        "label": "Projeto educacional",
        "type": "relation",
        "required": false,
        "kind": "education"
      },
      {
        "key": "action",
        "label": "Ação / evento",
        "type": "relation",
        "required": false,
        "kind": "actions"
      },
      {
        "key": "objective",
        "label": "Contexto e problema",
        "type": "textarea",
        "required": false
      },
      {
        "key": "result",
        "label": "Resultado e evidências",
        "type": "textarea",
        "required": false
      },
      {
        "key": "content",
        "label": "Aprendizado e recomendação",
        "type": "textarea",
        "required": false
      },
      {
        "key": "notes",
        "label": "Ação preventiva",
        "type": "textarea",
        "required": false
      },
      {
        "key": "link",
        "label": "Material relacionado",
        "type": "url",
        "required": false
      }
    ]
  }
};
export const day=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo'}).format(new Date());
export const season=()=>Number(day().slice(0,4))+(Number(day().slice(5,7))>=11?1:0);
export const safeUrl=v=>{try{const u=new URL(v);return ['https:','http:'].includes(u.protocol)?u.href:''}catch{return ''}};
export const money=n=>Number(n||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
export const fmt=d=>d?d.slice(0,10).split('-').reverse().join('/'):'—';
export const num=n=>Number(n||0).toLocaleString('pt-BR',{maximumFractionDigits:2});
export const active=records=>records.filter(r=>!r.archived_at);
export function validate(kind,body,records=[]){const schema=sections[kind];if(!schema)throw Error('Categoria inválida.');const result={};for(const f of schema.fields){const v=body[f.key];if(v===undefined||v===null||String(v).trim()===''){if(f.required)throw Error('Preencha '+f.label+'.');continue}if(f.type==='number'){const n=Number(v);if(!Number.isFinite(n)||n<(f.min??0)||n>(f.max??100000000))throw Error('Valor inválido: '+f.label);if((f.step??1)===1&&!Number.isInteger(n))throw Error('Use números inteiros: '+f.label);result[f.key]=n}else{const s=String(v).trim();if(s.length>(f.type==='textarea'?4000:300))throw Error('Campo muito longo: '+f.label);if(f.type==='select'&&!f.options.includes(s))throw Error('Opção inválida: '+f.label);if(f.type==='url'&&!safeUrl(s))throw Error('Use um endereço HTTP ou HTTPS.');if(f.type==='date'&&(!/^\d{4}-\d{2}-\d{2}$/.test(s)||Number.isNaN(Date.parse(s))||new Date(s+'T00:00:00Z').toISOString().slice(0,10)!==s))throw Error('Data inválida.');if(f.type==='relation'&&!records.some(r=>r.id===s&&r.kind===f.kind))throw Error('Vínculo não encontrado: '+f.label);result[f.key]=s}}
if(result.end&&result.date&&result.end<result.date)throw Error('Data final anterior à inicial.');if(['actions','volunteering','meetings'].includes(kind)&&result.status==='Realizado'&&result.date>day())throw Error('Uma ação futura não pode estar realizada.');if(kind==='campaigns'&&Number(result.distributed||0)>Number(result.collected||0))throw Error('Quantidade destinada superior à arrecadada.');if(kind==='evidence'&&!result.link&&!result.content)throw Error('Informe conteúdo ou link do documento.');if(result.startTime&&result.endTime&&result.endTime<=result.startTime)throw Error('Horário final deve ser posterior ao inicial.');return result}
export function indicators(records,from='',to=''){const rows=active(records),inRange=r=>(!from||r.body.date>=from)&&(!to||r.body.date<=to),actions=rows.filter(r=>r.kind==='actions'&&r.body.status==='Realizado'&&inRange(r)),tasks=rows.filter(r=>r.kind==='tasks'&&inRange(r)),budget=rows.filter(r=>r.kind==='budget'&&r.body.status==='Realizado'&&inRange(r));const sum=(rs,k)=>rs.reduce((n,r)=>n+Number(r.body[k]||0),0);return {actions:actions.length,reach:sum(actions,'reach'),hours:sum(actions,'hours'),volunteers:sum(actions,'volunteers'),projects:rows.filter(r=>r.kind==='projects'&&r.body.status==='Em andamento').length,education:rows.filter(r=>r.kind==='education'&&r.body.status==='Em andamento').length,documents:rows.filter(r=>['evidence','lessons','procedures','lessonsLearned','evaluation'].includes(r.kind)&&r.body.status==='Validado').length,partners:rows.filter(r=>r.kind==='partners'&&r.body.status==='Ativa').length,tasks:tasks.length,done:tasks.filter(r=>r.body.status==='Concluído').length,income:sum(budget.filter(r=>r.body.direction==='Receita'),'amount'),expenses:sum(budget.filter(r=>r.body.direction==='Despesa'),'amount')}}
export function alerts(records,today=day()){return active(records).filter(r=>(r.kind==='tasks'&&r.body.status!=='Concluído'&&r.body.date<today)||(r.kind==='partners'&&r.body.next&&r.body.next<=today&&!['Encerrada'].includes(r.body.status))||(r.kind==='media'&&r.body.status!=='Publicado'&&r.body.date<today)||(['projects','education','mentoring','campaigns','strategy'].includes(r.kind)&&r.body.end&&r.body.end<today&&!['Concluído','Pausado'].includes(r.body.status))||(r.kind==='funding'&&r.body.end&&r.body.end<today&&!['Aprovada','Recusada','Encerrada'].includes(r.body.status))||(r.kind==='risks'&&!['Verificado','Encerrado'].includes(r.body.status)&&r.body.date<=today)||(r.kind==='procedures'&&r.body.end&&r.body.end<=today)||(r.kind==='resources'&&r.body.minimum!==undefined&&Number(r.body.quantity||0)-Number(r.body.reserved||0)<=Number(r.body.minimum))).sort((a,b)=>a.body.date.localeCompare(b.body.date))}
export function csv(rows){return '\ufeff'+rows.map(r=>r.map(v=>{const s=String(v??'');return '"'+(/^[=+\-@\t\r]/.test(s)?"'"+s:s).replace(/"/g,'""')+'"'}).join(';')).join('\r\n')}
export function goalValue(records,goal){const b=goal.body;const m=indicators(records,b.date,b.end);return {'Ações realizadas':m.actions,'Participações':m.reach,'Horas voluntárias':m.hours,'Parcerias ativas':m.partners}[b.metric]||0}

export function projectSummary(records,id){const rs=active(records),project=rs.find(r=>r.id===id&&['projects','education'].includes(r.kind));if(!project)return null;const key=project.kind==='education'?'education':'project',linked=rs.filter(r=>r.body[key]===id);return {project,linked,...indicators(linked),documents:linked.filter(r=>['evidence','lessons','evaluation','lessonsLearned'].includes(r.kind)).length}}
export function riskScore(body){return Number(body.probability||0)*Number(body.severity||0)}
export function documentText(record,records){return '# '+record.body.title+'\n\n'+sections[record.kind].title+' · '+fmt(record.body.date)+'\n\n'+sections[record.kind].fields.filter(f=>!['title','date'].includes(f.key)).map(f=>{const v=record.body[f.key];return v===undefined||v===''?'':'## '+f.label+'\n'+(f.type==='relation'?records.find(r=>r.id===v)?.body.title||'Vínculo indisponível':v)+'\n'}).filter(Boolean).join('\n')}
