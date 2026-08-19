import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Banking App Mockup",
  description: "A mobile banking UI mockup — Home, Transfer/Pay, and Transfer Details screens.",
};

export default function BankLayout({ children }: { children: React.ReactNode }) {
  return children;
}
