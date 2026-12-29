import Head from 'next/head';
import { FC, memo, PropsWithChildren } from 'react';

import { HomepageMeta } from '../../data/types';

const SITE_URL = 'https://davide-martinico-portfolio.netlify.app/';

interface PageProps extends PropsWithChildren<HomepageMeta> {}

const Page: FC<PageProps> = memo(({ children, title, description }) => (
  <>
    <Head>
      <title>{title}</title>
      <meta content={description} name="description" />
      <link href="/favicon.ico" rel="icon" sizes="any" />
      <meta content="website" property="og:type" />
      <meta content={SITE_URL} property="og:url" />
      <meta content={title} property="og:title" />
      <meta content={description} property="og:description" />
      <meta content="it_IT" property="og:locale" />
      <meta content={`${SITE_URL}ogImage.webp`} property="og:image" />
      <meta content="1599" property="og:image:width" />
      <meta content="686" property="og:image:height" />
      <meta content="Schermata del portfolio di Davide Martinico" property="og:image:alt" />
      <meta content="summary_large_image" name="twitter:card" />
      <link href={SITE_URL} rel="canonical" />
      <meta content="#0d1117" name="theme-color" />
      <meta content="width=device-width, initial-scale=1" name="viewport" />
    </Head>
    {children}
  </>
));

Page.displayName = 'Page';
export default Page;
