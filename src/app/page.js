import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Home</h1>

      <Link href="/blog">Blog</Link>
      <br />
      <Link href="/product">Product</Link>
      <br />
      <Link href="/articles/breaking-news-123?lang=en">Breaking News</Link>
      <br/>
    </div>
  );
}
 