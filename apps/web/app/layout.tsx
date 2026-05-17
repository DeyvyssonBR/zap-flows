import type { ReactNode } from 'react';
import './globals.css';

export const metadata = { title: 'Zap Flows', description: 'Painel privado de organização pessoal via WhatsApp' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
