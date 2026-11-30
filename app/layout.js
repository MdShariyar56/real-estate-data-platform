import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

export const metadata = {
  title: "HomeSearchData | Property discovery with housing data",
  description: "Explore demo property data, market trends and calculators. No account needed.",
};

// Sets the theme before first paint to avoid a flash
const themeScript = `try{var t=localStorage.getItem('hsd-theme');document.documentElement.classList.toggle('dark',t?t==='dark':true)}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body className={jakarta.variable}>{children}</body>
    </html>
  );
}
