# Plano de execução do MVP

Semana 1: base técnica
- Confirmar decisão WhatsApp: Meta Cloud API ou importação semiassistida.
- Subir Next.js, NestJS, PostgreSQL, Redis e FastAPI.
- Criar auth local simples e workspace pessoal padrão.
- Criar seed inicial.

Semana 2: contatos e inbox
- CRUD de contatos.
- Estrutura de conversas/mensagens.
- Inbox pessoal com filtros: importante, pendente, documento, tarefa.
- Timeline básica por contato.

Semana 3: tarefas e acompanhamentos
- Criar tarefa manual.
- Criar tarefa a partir de mensagem.
- Criar acompanhamento.
- Tags e notas.

Semana 4: Data Import Center
- Upload CSV/XLSX.
- Conexão Google Sheets inicial.
- Preview, mapping, validação e dedupe.
- Histórico de DataImportJob.

Semana 5: documentos e PDF
- Upload de PDF.
- Storage privado.
- Extração básica de texto via FastAPI.
- Vincular PDF a contato/tarefa/acompanhamento.

Semana 6: painéis pessoais
- Painel Hoje.
- Pendências.
- Conversas importantes.
- Importações.
- Qualidade da organização.

Semana 7: IA assistiva
- Resumo de conversa.
- Sugestão de próxima ação.
- Extração simples de dados.
- AIInsight com revisão humana.

Semana 8: admin, backup e hardening
- Admin da instância.
- Logs/auditoria.
- Backups/exportação.
- Testes finais.
- Deploy privado.
