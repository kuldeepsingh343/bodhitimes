import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "BodhiTimes",
  description: "Unfolding the Truth",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans bg-gray-50 text-gray-900">
        {/* Header / Navbar */}
        <header className="bg-blue-900 text-white p-4 shadow-md sticky top-0 z-50">
          <div className="container mx-auto flex flex-wrap justify-between items-center">
            <h1 className="text-2xl font-bold">BodhiTimes</h1>
            <nav>
              <ul className="flex flex-wrap gap-4 text-sm font-medium">
                <li><Link href="/">Home</Link></li>
                <li><Link href="/fact-check">Fact Check</Link></li>
                <li><Link href="/desh-videsh">देश-विदेश</Link></li>
                <li><Link href="/rajniti">राजनीति</Link></li>
                <li><Link href="/lakhimpur-kheri">लखीमपुर खीरी</Link></li>
                <li><Link href="/sitapur">सीतापुर</Link></li>
                <li><Link href="/khel-jagat">खेल जगत</Link></li>
                <li><Link href="/mausam-update">मौसम अपडेट</Link></li>
                <li><Link href="/finance">फाइनैन्स</Link></li>
                <li><Link href="/technology-update">टेक्नोलॉजी अपडेट</Link></li>
                <li><Link href="/manoranjan">मनोरंजन</Link></li>
                <li><Link href="/dharm-sanskriti">धर्म और संस्कृति</Link></li>
                <li><Link href="/vyapar-samachar">व्यापार समाचार</Link></li>
                <li><Link href="/swasthya-samachar">स्वास्थ्य समाचार</Link></li>
                <li><Link href="/social-media-trend">सोशल मीडिया ट्रेंड</Link></li>
                <li><Link href="/trending">ट्रेंडिंग</Link></li>
              </ul>
            </nav>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto p-6">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-800 text-gray-300 p-4 text-center text-sm">
          © {new Date().getFullYear()} BodhiTimes — Unfolding the Truth
        </footer>
      </body>
    </html>
  );
}
