import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Priyanka Bhadrappanavar | Software Engineer",
  description:
    "Full-stack Software Engineer & MS Information Systems student at Northeastern University. 3+ years at L&T Technology Services. Specializing in iOS, AI/ML, and cloud-native systems.",
  keywords: [
    "Priyanka Bhadrappanavar",
    "Software Engineer",
    "Full Stack Developer",
    "iOS Developer",
    "AI Engineer",
    "Boston",
    "Northeastern University",
    "Portfolio",
  ],
  authors: [{ name: "Priyanka Bhadrappanavar" }],
  openGraph: {
    title: "Priyanka Bhadrappanavar | Software Engineer",
    description:
      "Full-stack Software Engineer & MS Information Systems student at Northeastern University.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">{children}</body>
    </html>
  );
}
