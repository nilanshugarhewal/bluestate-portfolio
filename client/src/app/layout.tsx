import type { Metadata } from "next";

import "@/styles/main.scss";
import "@/styles/base/_reset.scss";

export const metadata: Metadata = {
  title: "BlueState",
  description: "BlueState Music",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
