import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ApexPipeline | Guaranteed Decision-Maker Meetings for UAE Consultancies",
  description:
    "We place 3 to 5 vetted international founders and corporate clients onto your calendar every week on a pure pay-per-qualified-show model. Zero upfront retainers.",
  keywords: [
    "UAE Business Setup",
    "Corporate Services Dubai",
    "Commercial Fit-Out Leads",
    "B2B Outbound Agency",
    "Pay Per Show Meetings",
  ],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${jakarta.variable}`}>
      <body className="min-h-screen bg-[#0A1128] text-[#F8FAFC] font-sans antialiased selection:bg-[#00E5FF]/20 selection:text-[#00E5FF]">
        {children}
      </body>
    </html>
  );
}
