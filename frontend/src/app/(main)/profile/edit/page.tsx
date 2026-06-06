"use client";
import { useEffect, useState } from "react";
import { api, type Profile } from "@/lib/api";
import { GradientAvatar } from "@/components/shared/GradientAvatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export default function ProfileEditPage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [saving, setSaving] = useState(false);
  const [charCount, setCharCount] = useState(0);

  useEffect(() => {
    if (!localStorage.getItem("access")) { window.location.href = "/login"; return; }
    api.getProfile()
      .then(p => { setProfile(p); setCharCount(p.bio.length); })
      .catch((err) => {
        if (err?.response?.status === 401) window.location.href = "/login";
        else toast.error("Could not load profile.");
      });
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!profile) return;
    setSaving(true);
    try {
      const updated = await api.updateProfile({
        first_name: profile.first_name,
        last_name: profile.last_name,
        bio: profile.bio,
        instagram_url: profile.instagram_url,
        twitter_url: profile.twitter_url,
      });
      setProfile(updated);
      toast.success("Profile updated!");
    } catch { toast.error("Failed to save."); }
    setSaving(false);
  }

  if (!profile) return <div className="max-w-xl mx-auto px-6 py-16 text-sm text-muted-foreground">Loading…</div>;

  return (
    <div className="max-w-xl mx-auto px-6 py-12">
      <h1 className="font-serif font-bold text-3xl mb-8">Edit profile</h1>

      {/* Live avatar preview */}
      <div className="flex items-center gap-4 mb-8 p-4 rounded-xl border border-border bg-card">
        <GradientAvatar email={profile.email} size="lg" />
        <div>
          <p className="font-semibold">
            {[profile.first_name, profile.last_name].filter(Boolean).join(" ") || profile.email.split("@")[0]}
          </p>
          <p className="text-sm text-muted-foreground">{profile.email}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="first_name">First name</Label>
            <Input id="first_name" value={profile.first_name} onChange={e => setProfile({ ...profile, first_name: e.target.value })} placeholder="Jane" className="rounded-lg" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="last_name">Last name</Label>
            <Input id="last_name" value={profile.last_name} onChange={e => setProfile({ ...profile, last_name: e.target.value })} placeholder="Doe" className="rounded-lg" />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="bio">Bio</Label>
            <span className={`text-xs ${charCount > 160 ? "text-destructive" : "text-muted-foreground"}`}>{charCount}/160</span>
          </div>
          <Textarea
            id="bio"
            value={profile.bio}
            onChange={e => { setProfile({ ...profile, bio: e.target.value }); setCharCount(e.target.value.length); }}
            placeholder="Tell readers about yourself…"
            rows={4}
            className="resize-none rounded-lg"
            maxLength={180}
          />
        </div>

        <Separator />

        <div className="space-y-4">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Social links</p>
          <div className="space-y-1.5">
            <Label htmlFor="instagram">Instagram</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/></svg>
              </span>
              <Input id="instagram" type="url" value={profile.instagram_url} onChange={e => setProfile({ ...profile, instagram_url: e.target.value })} placeholder="https://instagram.com/yourhandle" className="pl-9 rounded-lg" />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="twitter">Twitter / X</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </span>
              <Input id="twitter" type="url" value={profile.twitter_url} onChange={e => setProfile({ ...profile, twitter_url: e.target.value })} placeholder="https://x.com/yourhandle" className="pl-9 rounded-lg" />
            </div>
          </div>
        </div>

        <Button type="submit" className="w-full h-11 rounded-full text-white" style={{ background: "var(--amber)", border: "none" }} disabled={saving}>
          {saving ? "Saving…" : "Save changes"}
        </Button>
      </form>
    </div>
  );
}
