import '../globalStyles.scss';

import type { AppProps } from 'next/app';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { memo } from 'react';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
});

const MyApp = memo(({ Component, pageProps }: AppProps) => {
  return (
    <div className={`${inter.variable} ${jetbrainsMono.variable} font-sans`}>
      <Component {...pageProps} />
    </div>
  );
});

MyApp.displayName = 'MyApp';

export default MyApp;
