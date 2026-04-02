import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pixelloop Admin",
  description: "Admin panel for Pixelloop content management",
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[#0B0B0D] min-h-screen text-white">
      {children}
    </div>
  );
}
