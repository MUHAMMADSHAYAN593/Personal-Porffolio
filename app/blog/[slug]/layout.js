import { blogs } from "@/app/data/blogs";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = blogs.find((item) => item.slug === slug);

  if (!post) return {};

  return {
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      siteName: "Muhammad Shayan Portfolio",
    },
  };
}

export default function BlogPostLayout({ children }) {
  return children;
}
