import { getProjectBySlug } from "@/app/data/projects";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) return {};

  const description = project.description || project.tagline;

  return {
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      type: "article",
      title: `${project.title} — Case Study | Muhammad Shayan`,
      description,
      url: `/projects/${project.slug}`,
      siteName: "Muhammad Shayan Portfolio",
    },
  };
}

export default function ProjectLayout({ children }) {
  return children;
}
