import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'MediPredict AI - Sistem Diagnosis Penyakit Berbasis AI',
  description: 'Clinical Decision Support System untuk mengklasifikasikan 41 jenis penyakit berdasarkan 133 gejala menggunakan Machine Learning (SVM)',
  keywords: 'medis, diagnosis, AI, machine learning, penyakit, gejala, kesehatan',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
