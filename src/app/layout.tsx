import type { Metadata } from "next";
import { JetBrains_Mono, Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/contexts/ThemeContext";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shantanu Dwivedi | Full-Stack Engineer",
  description:
    "Full-stack engineer with 6+ years of experience in scalable backend systems, AI automation, cloud platforms, and privacy-first distributed architectures.",
  openGraph: {
    title: "Shantanu Dwivedi | Full-Stack Engineer",
    description:
      "Building AI-powered, distributed, and developer-friendly systems.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const stored = localStorage.getItem('portfolio-theme');
                const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
                const theme = stored || (prefersLight ? 'light' : 'dark');
                document.documentElement.classList.remove('light', 'dark');
                document.documentElement.classList.add(theme);
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${outfit.variable} ${jetbrainsMono.variable} min-h-screen bg-background font-sans text-foreground antialiased`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
