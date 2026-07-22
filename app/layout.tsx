import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { AppProvider } from "@/components/app-store";
import { WorkspaceProvider } from "@/lib/store/workspace-store";
import { OutlookProvider } from "@/components/integrations/outlook";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Nucleus — Business OS",
    template: "%s · Nucleus",
  },
  description:
    "An AI-powered Business Operating System. Run your entire business from one place.",
  applicationName: "Nucleus",
  appleWebApp: {
    capable: true,
    title: "Nucleus",
    statusBarStyle: "black-translucent",
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0f0f17",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${mono.variable} font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <AppProvider>
            <WorkspaceProvider>
              <OutlookProvider>{children}</OutlookProvider>
            </WorkspaceProvider>
          </AppProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
