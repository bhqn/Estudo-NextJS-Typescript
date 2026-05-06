import "./globals.css";
import  Header from "../components/header"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Home - Aula NextJS do zero",
  description: "aprendendo Next Js",
  openGraph: {
      title: "Home - Aula NextJS do zero",
  description: "aprendendo Next Js",
 
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`antialiased`}>
      <body>
        <Header/>
        {children}</body>
    </html>
  );
}
