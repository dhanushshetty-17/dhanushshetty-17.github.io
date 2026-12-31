import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar, { type SearchPage } from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { profile } from "../data/profile";
import { asset, siteOrigin } from "../lib/site";
import { allProjects, projectTitle } from "../data/projects-all";

const inter = localFont({
  src: "./fonts/inter-latin.woff2", variable: "--font-inter",
  weight: "100 900", display: "swap"
});

export const metadata: Metadata = {
  description: profile.summary,
  metadataBase: siteOrigin ? new URL(siteOrigin) : undefined,
  title: { default: `${profile.name} · Software Engineering`, template: `%s · ${profile.name}` }
};

const searchPages: SearchPage[] = [
  { href: "/projects", label: "Projects", group: "Page" },
  { href: "/about", label: "About", group: "Page" },
  { href: "/certifications", label: "Credentials", group: "Page" },
  { href: "/skills", label: "Skills", group: "Page" },
  { href: "/github", label: "GitHub", group: "Page" },
  { href: "/education", label: "Education", group: "Page" },
  { href: "/build", label: "How I build", group: "Page" },
  { href: "/contact", label: "Contact", group: "Page" },
  ...allProjects.map((project) => ({
    href: "/projects/" + project.slug,
    label: projectTitle(project),
    group: "Case study"
  }))
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Navbar pages={searchPages} resume={asset(profile.resumePath)} />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
