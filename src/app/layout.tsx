import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from 'sonner';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'CV Roaster — Análise de Currículo com IA',
  description:
    'Envie seu currículo e receba feedback brutalmente honesto e acionável. Otimização para ATS, correções gramaticais, reescrita de bullets com o Método XYZ e análise de lacunas de habilidades.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.className} bg-slate-50 min-h-screen`}>
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
