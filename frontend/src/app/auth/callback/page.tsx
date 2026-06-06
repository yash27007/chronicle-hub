"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";

export default function AuthCallbackPage() {
  const { setTokens } = useAuth();
  const [status, setStatus] = useState("Completing sign-in…");

  useEffect(() => {
    fetch("http://localhost:8000/api/auth/social-token/", { credentials: "include" })
      .then(r => r.json())
      .then(data => {
        if (data.access) {
          setTokens(data.access, data.refresh);
          window.location.href = "/feed";
        } else {
          setStatus("Sign-in failed. Redirecting…");
          setTimeout(() => { window.location.href = "/login"; }, 2000);
        }
      })
      .catch(() => {
        setStatus("Something went wrong. Redirecting…");
        setTimeout(() => { window.location.href = "/login"; }, 2000);
      });
  }, [setTokens]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-sm text-muted-foreground">{status}</p>
    </div>
  );
}
