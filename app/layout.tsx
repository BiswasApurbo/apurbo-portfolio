import type { Metadata } from "next";
import "./globals.css";
import { Github, Linkedin, Facebook, Instagram, Mail, GraduationCap } from "lucide-react";
import { SiOrcid } from "react-icons/si";
import SiteNav from "@/components/site-nav";
import { orcidUrl, siteStats } from "@/lib/portfolio-data";

const title = "Apurbo Biswas | ML Engineer and Medical Imaging Researcher";
const description =
  "Portfolio of Apurbo Biswas, ML Engineer and Computer Science graduate working on machine learning for medical imaging, computer vision and language.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.apurbobiswas.online"),
  title,
  description,
  openGraph: {
    title,
    description,
    images: ["/profile.jpeg"],
  },
};

const intro =
  "ML Engineer and Computer Science graduate working on machine learning for medical imaging, computer vision and language. Research author and peer reviewer.";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/BiswasApurbo", Icon: Github },
  {
    label: "Google Scholar",
    href: "https://scholar.google.com/citations?user=NGmnks8AAAAJ&hl=en&oi=ao",
    Icon: GraduationCap,
  },
  { label: "ORCID", href: orcidUrl, Icon: SiOrcid },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/apurbo-biswas23/",
    Icon: Linkedin,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/apurbobiswas.apurbo1",
    Icon: Facebook,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/biswas._.apurbo/",
    Icon: Instagram,
  },
  { label: "Email", href: "mailto:apurbobiswas.aiub@gmail.com", Icon: Mail },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-slate-800">

        {/* ================= MOBILE PROFILE ================= */}
        <div className="md:hidden relative z-40 bg-white px-6 pt-10 pb-6 border-b border-slate-200">
          <img
            src="/profile.jpeg"
            alt="Apurbo Biswas"
            className="w-28 h-28 rounded-2xl object-cover mb-4"
          />

          <h1 className="text-xl font-semibold">
            Apurbo Biswas
          </h1>

          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            {intro}
          </p>

          <div className="flex gap-5 mt-4 text-slate-600">
            <SocialLinks size={18} />
          </div>
        </div>

        <div className="md:flex">

          {/* ================= DESKTOP SIDEBAR ================= */}
          <aside className="hidden md:flex w-[28%] min-w-[340px] h-screen fixed left-0 top-0 border-r border-slate-200 px-10 py-8 flex-col z-50 bg-white">
            <div>
              <img
                src="/profile.jpeg"
                alt="Apurbo Biswas"
                className="w-32 h-32 rounded-2xl object-cover mb-5 shadow-sm"
              />

              <h1 className="text-3xl font-semibold tracking-tight">
                Apurbo Biswas
              </h1>

              <p className="text-base text-slate-600 mt-4 leading-relaxed">
                {intro}
              </p>
            </div>

            <div className="mt-6">
              <h3 className="text-xs font-semibold mb-4 tracking-wider text-slate-500 uppercase">
                Connect
              </h3>

              <div className="flex items-center gap-4 text-slate-600">
                <SocialLinks size={22} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-6">
              {siteStats.map(({ value, label }) => (
                <div
                  key={label}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-3"
                >
                  <div className="text-lg font-semibold">{value}</div>
                  <div className="text-xs text-slate-500">{label}</div>
                </div>
              ))}
            </div>

            <div className="mt-auto text-xs text-slate-400 tracking-wide">
              © {new Date().getFullYear()} Apurbo Biswas
            </div>
          </aside>

          {/* ================= RIGHT SECTION ================= */}
          {/* Offset matches the sidebar, which never gets narrower than 340px */}
          <div className="w-full md:ml-[max(28%,340px)] md:w-[calc(100%-max(28%,340px))]">

            <SiteNav />

            <main className="px-6 md:px-10 xl:px-24 pt-24 md:pt-32 pb-24 min-h-screen">
              {children}
            </main>

          </div>

        </div>

      </body>
    </html>
  );
}

/* COMPONENTS */

function SocialLinks({ size }: { size: number }) {
  return socialLinks.map(({ label, href, Icon }) => (
    <a
      key={label}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="hover:text-black transition duration-200 hover:scale-105"
    >
      <Icon size={size} />
    </a>
  ));
}
