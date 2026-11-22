import type { Metadata } from "next";
import {
  DM_Serif_Display,
  JetBrains_Mono,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import {
  MichaelMusicProvider,
  MichaelThemeProvider,
} from "./context/MichaelContext";
import MichaelDesignCursor from "./components/MichaelDesignCursor";

const dmSerifDisplay = DM_Serif_Display({
  weight: ["400"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-dm-serif-display",
});

const jetbrainsMono = JetBrains_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

const spaceGrotesk = Space_Grotesk({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title:
    "Michael Andre Antoro — Information Technology Student at Universitas Tarumanagara",
  description:
    "Portfolio of Michael Andre Antoro — Information Technology Student at Universitas Tarumanagara (Semester 5, IPK 3.30/4.00).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSerifDisplay.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} antialiased`}
    >
      <body className="night">
        <MichaelThemeProvider>
          <MichaelMusicProvider>
            {children}
            <MichaelDesignCursor />
          </MichaelMusicProvider>
        </MichaelThemeProvider>
      </body>
    </html>
  );
}
