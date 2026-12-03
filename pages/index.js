
import Head from "next/head";
import Link from "next/link";
import { getFinalPosts } from "../lib/posts";
import styles from "../styles/Home.module.css";

export default function Home({ restaurants, events, resources }) {
  const sections = [
    { title: "Restaurants", posts: restaurants, path: "restaurants" },
    { title: "Upcoming Events", posts: events, path: "events" },
    { title: "Local Resources", posts: resources, path: "resources" }
  ];

  return (
    <>
      <Head>
        <title>Santa Rosa Local Directory</title>
        <meta name="description" content="Explore local restaurants, events, and resources." />
      </Head>

      <main className={styles.container}>
        <header className={styles.hero}>
          <h1>Santa Rosa Local Directory</h1>
          <p>Discover restaurants, community events, and local resources.</p>
        </header>

        {sections.map((section) => (
          <section className={styles.section} key={section.path}>
            <h2>{section.title}</h2>
            <ul>
              {section.posts.map((post) => (
                <li key={post.id}>
                  <Link href={`/${section.path}/${post.id}`}>
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <footer className={styles.footer}>
          Santa Rosa Local Directory
        </footer>
      </main>
    </>
  );
}

export async function getStaticProps() {
  const restaurants = await getFinalPosts("restaurants");
  const events = await getFinalPosts("events");
  const resources = await getFinalPosts("resources");

  return {
    props: { restaurants, events, resources },
    revalidate: 60
  };
}
