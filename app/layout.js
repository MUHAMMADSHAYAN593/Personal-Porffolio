import "./globals.css";
import "@/components/hero-cover.css";
import Navbar from "./components/Navbar";
import AmbientBackdrop from "@/components/ambient-backdrop";
import PointerFollower from "@/components/pointer-follower";
import { ScrollProgressBar } from "@/components/scroll-effects";
import { PortfolioUXProvider } from "@/components/portfolio-ux-provider";
import { ThemeProvider } from "@/components/theme-provider";

const siteUrl = "https://personal-porffolio-99in.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Muhammad Shayan — AI/ML & Full-Stack Engineer",
  description:
    "Muhammad Shayan builds AI/ML applications, structured LLM workflows, multi-agent pipelines, and modern web interfaces. Based in Karachi, Pakistan.",
  keywords: [
    "Muhammad Shayan",
    "AI/ML Developer",
    "Machine Learning",
    "Generative AI",
    "Agentic AI",
    "LangGraph",
    "Python",
    "Next.js",
    "Karachi Pakistan",
  ],
  authors: [{ name: "Muhammad Shayan", url: siteUrl }],
  creator: "Muhammad Shayan",
  publisher: "Muhammad Shayan",
  applicationName: "Muhammad Shayan Portfolio",
  referrer: "strict-origin-when-cross-origin",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Muhammad Shayan — AI/ML & Full-Stack Engineer",
    description:
      "Explore Muhammad Shayan's work in AI/ML, generative AI, agentic workflows, and software engineering.",
    url: siteUrl,
    siteName: "Muhammad Shayan Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Muhammad Shayan — AI/ML and Software Engineering Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Shayan — AI/ML & Full-Stack Engineer",
    description:
      "AI/ML, generative AI, agentic workflows, and software engineering projects by Muhammad Shayan.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Muhammad Shayan",
  url: siteUrl,
  image: `${siteUrl}/opengraph-image`,
  jobTitle: "AI/ML & Full-Stack Developer",
  description:
    "Developer working across artificial intelligence, machine learning, generative AI workflows, and web applications.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Karachi",
    addressCountry: "PK",
  },
  sameAs: [
    "https://github.com/MUHAMMADSHAYAN593",
    "https://www.linkedin.com/in/muhammad-shayan-akhlaq-b98872283/",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="antialiased min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <PortfolioUXProvider>
            <ScrollProgressBar />
            <AmbientBackdrop />
            <PointerFollower />
            <Navbar />
            <div className="flex-1 relative z-10">{children}</div>
          </PortfolioUXProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
