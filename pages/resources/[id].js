
import Head from "next/head";
import { getFinalPosts, getFinalPost } from "../../lib/posts";

export default function Resource({ post }) {
  return (
    <>
      <Head>
        <title>{post.title} | Santa Rosa Directory</title>
      </Head>

      <main style={{ maxWidth: "900px", margin: "40px auto", padding: "20px" }}>
        <h1>{post.title}</h1>

        <div dangerouslySetInnerHTML={{ __html: post.content }} />

        <h2>Resource Details</h2>
        <p><strong>Resource Type:</strong> {post.resource_type}</p>
        <p><strong>Author:</strong> {post.author}</p>
        <p>
          <strong>Resource URL:</strong>{" "}
          <a href={post.resource_url}>{post.resource_url}</a>
        </p>
        <p><strong>Description:</strong> {post.description}</p>
      </main>
    </>
  );
}

export async function getStaticPaths() {
  const posts = await getFinalPosts("resources");

  return {
    paths: posts.map((post) => ({
      params: { id: String(post.id) }
    })),
    fallback: "blocking"
  };
}

export async function getStaticProps({ params }) {
  const post = await getFinalPost("resources", params.id);

  if (!post) {
    return { notFound: true, revalidate: 60 };
  }

  return {
    props: { post },
    revalidate: 60
  };
}
