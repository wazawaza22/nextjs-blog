import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p> I am Shanreel Evangelista BSIT - WMD3A. My hobbies include watching series and sometimes im playing basketball. My favorite song right now is "Purple Rain," and my favorite food is the cooking of my mom and dad. In five years, I see myself happy and at peace with what I am doing, seeing my dreams come true, and never stopping until I achieve even more.</p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}