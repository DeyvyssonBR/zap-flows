import { NAVIGATION, ZAP_FLOWS_MVP_MODULES } from '../../../packages/domain/src';

const kpis = [
  ['Pendências hoje', '7'],
  ['Conversas importantes', '12'],
  ['Documentos recentes', '5'],
  ['Imports processados', '3'],
];

const tasks = [
  'Responder mensagem sobre documento recebido',
  'Revisar PDF importado de contrato',
  'Conferir planilha Google Sheets de contatos',
  'Criar lembrete para acompanhamento amanhã',
];

export default function HomePage() {
  return <div className="shell">
    <aside className="side">
      <div className="brand">Zap Flows</div>
      <div className="muted">Transforme conversas em clareza.</div>
      <nav className="nav">{NAVIGATION.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
    </aside>
    <main className="main">
      <section className="hero">
        <div>
          <span className="pill">Uso pessoal/interno · MVP privado</span>
          <h1>Painel pessoal para WhatsApp, tarefas, documentos e dados.</h1>
          <p className="muted">Centralize conversas importantes, contatos, acompanhamentos, importações e IA assistiva sem billing, SaaS comercial ou automação agressiva.</p>
        </div>
        <button className="button">Nova importação</button>
      </section>
      <section className="grid">{kpis.map(([label,value]) => <div className="card" key={label}><div className="muted">{label}</div><div className="kpi">{value}</div></div>)}</section>
      <section style={{display:'grid',gridTemplateColumns:'1.2fr .8fr',gap:16,marginTop:16}}>
        <div className="card"><h2>Hoje</h2><div className="list">{tasks.map((task) => <div className="row" key={task}><span>{task}</span><span className="muted">pendente</span></div>)}</div></div>
        <div className="card"><h2>Escopo travado</h2><div className="list">{ZAP_FLOWS_MVP_MODULES.slice(0,10).map((m) => <div className="row" key={m}>{m}</div>)}</div></div>
      </section>
    </main>
  </div>;
}
