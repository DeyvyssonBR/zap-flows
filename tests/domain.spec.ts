import { describe, expect, it } from 'vitest';
import { createFollowUpFromMessage, normalizeContactPhone, mapImportRow, ZAP_FLOWS_MVP_MODULES } from '../packages/domain/src';

describe('Zap Flows domain MVP', () => {
  it('normalizes Brazilian WhatsApp phone numbers into E.164-like format', () => {
    expect(normalizeContactPhone('(11) 98888-7777')).toBe('+5511988887777');
    expect(normalizeContactPhone('5511988887777')).toBe('+5511988887777');
  });

  it('creates a personal follow-up from a WhatsApp message without commercial lead language', () => {
    const followUp = createFollowUpFromMessage({
      messageId: 'msg_1',
      contactId: 'contact_1',
      body: 'Me lembra de enviar o PDF amanhã',
      now: new Date('2026-05-17T12:00:00Z'),
    });

    expect(followUp.title).toBe('Enviar o PDF');
    expect(followUp.status).toBe('pending');
    expect(followUp.source).toBe('whatsapp_message');
    expect(followUp.contactId).toBe('contact_1');
  });

  it('maps imported rows into personal contacts, tasks, notes, and documents', () => {
    const mapped = mapImportRow({
      Nome: 'Maria Silva',
      Telefone: '(21) 99999-0000',
      Tarefa: 'Revisar contrato',
      Nota: 'Documento recebido pelo WhatsApp',
      Documento: 'contrato.pdf',
    });

    expect(mapped.contact?.name).toBe('Maria Silva');
    expect(mapped.contact?.phone).toBe('+5521999990000');
    expect(mapped.task?.title).toBe('Revisar contrato');
    expect(mapped.note?.body).toContain('Documento recebido');
    expect(mapped.document?.filename).toBe('contrato.pdf');
  });

  it('locks the MVP away from SaaS commercial modules', () => {
    expect(ZAP_FLOWS_MVP_MODULES).toContain('personal_inbox');
    expect(ZAP_FLOWS_MVP_MODULES).toContain('data_import_center');
    expect(ZAP_FLOWS_MVP_MODULES).not.toContain('billing');
    expect(ZAP_FLOWS_MVP_MODULES).not.toContain('subscription_plans');
    expect(ZAP_FLOWS_MVP_MODULES).not.toContain('agency_mode');
  });
});
