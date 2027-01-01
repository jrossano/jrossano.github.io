import Link from "next/link";
import { posts } from "@/content/site";

export function BlogPosts() {
  return (
    <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {posts.map((post) => (
        <li key={post.id}>
          <article className="panel h-full p-5 sm:p-6">
            <h3 className="text-xl font-bold text-cloud">
              <Link href={`/blog/${post.id}/`} className="hover:text-sky">
                {post.title}
              </Link>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ash">{post.summary}</p>
          </article>
        </li>
      ))}
    </ol>
  );
}