import type { Metadata } from 'next';
import { Roboto } from 'next/font/google';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import ThemeRegistry from '@/context/ThemeRegistry/ThemeRegistry';

const body = Roboto({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Nuevo proyecto',
  description: 'Proyecto creado desde next-template',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang='es-MX'
      className={body.variable}
    >
      <body>
        <AppRouterCacheProvider>
          <ThemeRegistry>{children}</ThemeRegistry>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
