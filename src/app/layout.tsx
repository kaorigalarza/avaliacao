import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

//fonte
const lufga = localFont({
  src: [
    {
      path: '../../public/Lufga/Fontspring-DEMO-lufga-regular.otf',
      weight: '400',
      style: 'normal',
    },

    {
      path: '../../public/Lufga/Fontspring-DEMO-lufga-medium.otf',
      weight: '500',
      style: 'normal',
    },

    {
      path: '../../public/Lufga/Fontspring-DEMO-lufga-bold.otf',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-lufga',
});
//

export const metadata: Metadata = {
  title: 'No Pain, No Gain',
  description: 'Prova de front-end aplicada dia 16/04/2026',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='pt-br'>
      <body
        className={`${lufga.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
