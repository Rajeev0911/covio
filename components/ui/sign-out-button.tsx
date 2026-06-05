"use client";

import { useRouter } from "next/navigation";

export function SignOutButton() {
  const router = useRouter();
  return (
    <button
      onClick={async () => {
        await fetch("/api/auth/logout", { method: "POST" });
        router.push("/");
        router.refresh();
      }}
      className="text-xs text-stone-400 hover:text-stone-700 px-3 py-1.5 rounded-lg hover:bg-stone-50 transition-colors w-full text-left"
    >
      Sign out
    </button>
  );
}