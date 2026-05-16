import "./globals.css";

export const metadata = {
  title: "StreamFlix",
  description: "Netflix-like streaming UI built with Next.js and Tailwind CSS"
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
