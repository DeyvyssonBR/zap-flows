const content: Record<string, { title: string; description: string; primary: string; cards: string[] }> = {
  inbox: {
    title: 'Inbox pessoal',
    description: 'Conversas importantes do WhatsApp com filtros por pendência, favorito, tag e tarefa vinculada.',
    primary: 'Marcar conversa como importante',
    cards: ['Aguardando resposta', 'Com tarefa pendente', 'Com documento recente', 'Favoritas'],
  },
  contacts: {
    title: 'Contatos',
    description: 'Pessoas organizadas por telefone, relação, tags, notas, documentos e histórico.',
    primary: 'Novo contato',
    cards: ['Sem tag', 'Recentes', 'Com acompanhamento', 'Importados'],
  },
  'follow-ups': {
    title: 'Acompanhamentos',
    description: 'Assuntos pessoais em andamento sem linguagem comercial: novo, em andamento, aguardando, concluído e arquivado.',
    primary: 'Novo acompanhamento',
    cards: ['Pendentes', 'Aguardando resposta', 'Em andamento', 'Arquivados'],
  },
  tasks: {
    title: 'Tarefas e lembretes',
    description: 'Tarefas criadas manualmente ou a partir de mensagens, vinculadas a contatos, documentos e conversas.',
    primary: 'Nova tarefa',
    cards: ['Hoje', 'Atrasadas', 'Alta prioridade', 'Sem prazo'],
  },
  documents: {
    title: 'Documentos',
    description: 'PDFs, anexos e arquivos recebidos/importados com texto extraído e busca.',
    primary: 'Enviar PDF',
    cards: ['PDFs recentes', 'Sem categoria', 'Com extração', 'Vinculados a contato'],
  },
  imports: {
    title: 'Data Import Center',
    description: 'Importe Google Sheets, CSV, XLSX e PDF com preview, mapeamento, dedupe e revisão humana antes de confirmar.',
    primary: 'Conectar Google Sheets',
    cards: ['Google Sheets', 'CSV/XLSX', 'PDF', 'Histórico de jobs'],
  },
  dashboards: {
    title: 'Painéis pessoais',
    description: 'Visão Hoje, pendências, conversas importantes, documentos, importações e qualidade da organização.',
    primary: 'Exportar painel',
    cards: ['Hoje', 'Pendências', 'Qualidade', 'Atividade recente'],
  },
  ai: {
    title: 'IA Assistiva',
    description: 'Resumo, classificação, extração e sugestão de próximo passo sempre com revisão humana.',
    primary: 'Resumir conversa',
    cards: ['Sugestão de resposta', 'Resumo de PDF', 'Criar tarefa sugerida', 'Classificar tags'],
  },
  admin: {
    title: 'Admin da instância',
    description: 'Controle da própria instância: integrações, jobs, filas, logs, backups, privacidade e saúde do sistema.',
    primary: 'Rodar backup',
    cards: ['WhatsApp', 'Google Sheets', 'Filas/jobs', 'Auditoria'],
  },
};

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const page = content[section] ?? content.dashboards;
  return <main className="main">
    <a className="pill" href="/">← Voltar ao início</a>
    <section className="hero">
      <div>
        <h1>{page.title}</h1>
        <p className="muted">{page.description}</p>
      </div>
      <button className="button">{page.primary}</button>
    </section>
    <section className="grid">{page.cards.map((card, index) => <div className="card" key={card}>
      <div className="muted">Módulo</div>
      <div className="kpi">0{index + 1}</div>
      <h3>{card}</h3>
      <p className="muted">Estado vazio premium: mostre orientação clara, ação primária e exemplos de dados.</p>
    </div>)}</section>
  </main>;
}
