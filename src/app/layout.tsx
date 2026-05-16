import "./globals.css";

export const metadata = {
  title: "GQube Sports Arena",
  description: "Premium sports arena in Chennai",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}