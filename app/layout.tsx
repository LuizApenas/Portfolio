import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Luiz Felipe dos Santos | Desenvolvedor Full-Stack",
  description:
    "Desenvolvedor Full-Stack com experiência em Go, GraphQL, RabbitMQ, TypeScript, Next.js e PostgreSQL. Uberlândia, MG.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${newsreader.variable} ${jakarta.variable} ${jetbrains.variable} pt-root`}
      >
        {children}
      </body>
    </html>
  );
}
