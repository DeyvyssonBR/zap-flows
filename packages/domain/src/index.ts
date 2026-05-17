import { z } from 'zod';

export const ZAP_FLOWS_MVP_MODULES = [
  'auth',
  'personal_account',
  'personal_workspace',
  'personal_inbox',
  'conversations',
  'contacts',
  'tasks',
  'follow_ups',
  'documents',
  'data_import_center',
  'google_sheets_sync',
  'csv_xlsx_import',
  'pdf_basic_import',
  'personal_dashboards',
  'ai_assist',
  'admin_instance',
  'audit_logs',
  'backups',
] as const;

export type ZapFlowsMvpModule = typeof ZAP_FLOWS_MVP_MODULES[number];

export const ContactSchema = z.object({
  id: z.string(),
  workspaceId: z.string(),
  name: z.string().min(1),
  phone: z.string().min(8).optional(),
  email: z.string().email().optional(),
  relation: z.string().optional(),
  tags: z.array(z.string()).default([]),
  notes: z.string().optional(),
  source: z.enum(['manual', 'whatsapp', 'google_sheets', 'csv', 'xlsx', 'pdf']).default('manual'),
});

export const TaskSchema = z.object({
  id: z.string(),
  workspaceId: z.string(),
  title: z.string().min(1),
  status: z.enum(['pending', 'doing', 'done', 'archived']).default('pending'),
  priority: z.enum(['low', 'normal', 'high']).default('normal'),
  dueAt: z.coerce.date().optional(),
  contactId: z.string().optional(),
  sourceMessageId: z.string().optional(),
});

export const FollowUpSchema = z.object({
  id: z.string(),
  workspaceId: z.string().default('personal'),
  title: z.string(),
  status: z.enum(['pending', 'waiting', 'done', 'archived']),
  source: z.enum(['manual', 'whatsapp_message', 'import', 'ai_suggestion']),
  contactId: z.string().optional(),
  messageId: z.string().optional(),
  createdAt: z.date(),
});

export type Contact = z.infer<typeof ContactSchema>;
export type Task = z.infer<typeof TaskSchema>;
export type FollowUp = z.infer<typeof FollowUpSchema>;

export function normalizeContactPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('55')) return `+${digits}`;
  if (digits.length === 10 || digits.length === 11) return `+55${digits}`;
  return `+${digits}`;
}

export function createFollowUpFromMessage(input: { messageId: string; contactId: string; body: string; now: Date }): FollowUp {
  const clean = input.body
    .replace(/^me\s+lembra\s+de\s+/i, '')
    .replace(/\s+amanh[ãa].*$/i, '')
    .trim();
  const title = clean ? clean.charAt(0).toUpperCase() + clean.slice(1) : 'Revisar mensagem';
  return FollowUpSchema.parse({
    id: `follow_${input.messageId}`,
    workspaceId: 'personal',
    title,
    status: 'pending',
    source: 'whatsapp_message',
    contactId: input.contactId,
    messageId: input.messageId,
    createdAt: input.now,
  });
}

export type ImportedRow = Record<string, unknown>;
export type MappedImportRow = {
  contact?: { name: string; phone?: string; email?: string };
  task?: { title: string };
  note?: { body: string };
  document?: { filename: string };
  errors: string[];
};

function pick(row: ImportedRow, keys: string[]): string | undefined {
  for (const key of keys) {
    const found = Object.keys(row).find((candidate) => candidate.toLowerCase().trim() === key.toLowerCase());
    if (found && row[found] != null && String(row[found]).trim()) return String(row[found]).trim();
  }
  return undefined;
}

export function mapImportRow(row: ImportedRow): MappedImportRow {
  const name = pick(row, ['nome', 'name', 'contato', 'pessoa']);
  const phone = pick(row, ['telefone', 'phone', 'whatsapp', 'celular']);
  const email = pick(row, ['email', 'e-mail']);
  const taskTitle = pick(row, ['tarefa', 'task', 'pendencia', 'pendência']);
  const noteBody = pick(row, ['nota', 'note', 'observacao', 'observação']);
  const filename = pick(row, ['documento', 'arquivo', 'pdf', 'file']);
  const errors: string[] = [];
  if (!name && !taskTitle && !noteBody && !filename) errors.push('Linha sem dados reconhecíveis');

  return {
    contact: name ? { name, phone: phone ? normalizeContactPhone(phone) : undefined, email } : undefined,
    task: taskTitle ? { title: taskTitle } : undefined,
    note: noteBody ? { body: noteBody } : undefined,
    document: filename ? { filename } : undefined,
    errors,
  };
}

export const NAVIGATION = [
  { label: 'Início', href: '/' },
  { label: 'Inbox', href: '/inbox' },
  { label: 'Contatos', href: '/contacts' },
  { label: 'Acompanhamentos', href: '/follow-ups' },
  { label: 'Tarefas', href: '/tasks' },
  { label: 'Documentos', href: '/documents' },
  { label: 'Importações', href: '/imports' },
  { label: 'Painéis', href: '/dashboards' },
  { label: 'IA Assistiva', href: '/ai' },
  { label: 'Admin', href: '/admin' },
] as const;
