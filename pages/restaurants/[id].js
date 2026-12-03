
import Head from "next/head";
import { getFinalPosts, getFinalPost } from "../../lib/posts";

export default function Restaurant({ post }) {
  return (
    <>
      <Head>
        <title>{post.title} | Santa Rosa Directory</title>
      </Head>

      <main style={{ maxWidth: "900px", margin: "40px auto", padding: "20px" }}>
        <h1>{post.title}</h1>

        <div dangerouslySetInnerHTML={{ __html: post.content }} />

        <h2>Restaurant Details</h2>
        <p><strong>Cuisine:</strong> {post.cuisine}</p>
        <p><strong>Location:</strong> {post.location}</p>
        <p><strong>Average Price:</strong> {post.average_price}</p>
        <p><strong>Rating:</strong> {post.rating}</p>
      </main>
    </>
  );
}

export async function getStaticPaths() {
  const posts = await getFinalPosts("restaurants");

  return {
    paths: posts.map((post) => ({
      params: { id: String(post.id) }
    })),
    fallback: "blocking"
  };
}

export async function getStaticProps({ params }) {
  const post = await getFinalPost("restaurants", params.id);

  if (!post) {
    return { notFound: true, revalidate: 60 };
  }

  return {
    props: { post },
    revalidate: 60
  };
}
