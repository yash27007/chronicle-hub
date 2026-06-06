import { Navbar } from "@/components/shared/Navbar";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <div className="min-h-[calc(100vh-56px)] flex items-center justify-center px-4 py-16">
        {children}
      </div>
    </>
  );
}
