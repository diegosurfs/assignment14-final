
import Head from "next/head";
import { getFinalPosts, getFinalPost } from "../../lib/posts";

export default function Event({ post }) {
  return (
    <>
      <Head>
        <title>{post.title} | Santa Rosa Directory</title>
      </Head>

      <main style={{ maxWidth: "900px", margin: "40px auto", padding: "20px" }}>
        <h1>{post.title}</h1>

        <div dangerouslySetInnerHTML={{ __html: post.content }} />

        <h2>Event Details</h2>
        <p><strong>Event Date:</strong> {post.event_date}</p>
        <p><strong>Event Location:</strong> {post.event_location}</p>
        <p><strong>Event Type:</strong> {post.event_type}</p>
        <p><strong>Event Price:</strong> {post.event_price}</p>
      </main>
    </>
  );
}

export async function getStaticPaths() {
  const posts = await getFinalPosts("events");

  return {
    paths: posts.map((post) => ({
      params: { id: String(post.id) }
    })),
    fallback: "blocking"
  };
}

export async function getStaticProps({ params }) {
  const post = await getFinalPost("events", params.id);

  if (!post) {
    return { notFound: true, revalidate: 60 };
  }

  return {
    props: { post },
    revalidate: 60
  };
}
