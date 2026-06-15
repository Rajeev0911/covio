"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "./button";

export function SignOutButton() {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  return (
    <Button
      variant="ghost"
      isLoading={isLoggingOut}
      onClick={async () => {
        setIsLoggingOut(true);
        try {
          await fetch("/api/auth/logout", { method: "POST" });
          router.push("/");
          router.refresh();
        } catch (error) {
          setIsLoggingOut(false);
        }
      }}
      className="text-xs text-stone-400 hover:text-stone-700 px-3 py-1.5 rounded-lg hover:bg-stone-50 transition-colors w-full justify-start font-normal"
    >
      Sign out
    </Button>
  );
}