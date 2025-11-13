import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Meeting Recap Assistant",
  description: "Generate meeting notes and optional audio recap using an OpenAI Assistant.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
