"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/lib/api";
import { GradientAvatar } from "@/components/shared/GradientAvatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export default function OnboardPage() {
  const { user, refreshUser } = useAuth();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("access")) { window.location.href = "/login"; }
  }, []);

  const previewName = [firstName, lastName].filter(Boolean).join(" ") || (user?.email ?? "");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!firstName.trim()) { toast.error("First name is required."); return; }
    setSaving(true);
    try {
      await api.updateProfile({ first_name: firstName.trim(), last_name: lastName.trim() });
      await refreshUser();
      toast.success("Welcome to ChronicleHub!");
      window.location.href = "/feed";
    } catch {
      toast.error("Something went wrong. Try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="min-h-[calc(100vh-56px)] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <div className="bg-card border border-border rounded-2xl p-8 shadow-sm">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="font-serif font-bold text-2xl mb-1">Welcome aboard</h1>
            <p className="text-muted-foreground text-sm">Let readers know who you are.</p>
          </div>

          {/* Live avatar preview */}
          <div className="flex flex-col items-center mb-8 gap-3">
            <GradientAvatar email={user?.email ?? ""} name={previewName} size="xl" />
            <p className="font-semibold text-lg">
              {[firstName, lastName].filter(Boolean).join(" ") || "Your Name"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="first_name">First name <span className="text-destructive">*</span></Label>
                <Input
                  id="first_name"
                  value={firstName}
                  onChange={e => setFirstName(e.target.value)}
                  placeholder="Jane"
                  autoFocus
                  className="h-11 rounded-lg"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="last_name">Last name</Label>
                <Input
                  id="last_name"
                  value={lastName}
                  onChange={e => setLastName(e.target.value)}
                  placeholder="Doe"
                  className="h-11 rounded-lg"
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-11 rounded-full text-white mt-2"
              style={{ background: "var(--amber)", border: "none" }}
              disabled={saving}
            >
              {saving ? "Saving…" : "Continue to ChronicleHub"}
            </Button>
          </form>

          <div className="text-center mt-4">
            <Link href="/feed" className="text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground transition-colors">
              Skip for now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
