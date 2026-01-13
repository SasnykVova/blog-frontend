"use client";

import { Separator } from "@/components/ui/separator";
import EditProfileForm from "./EditProfileForm";
import ProfileBreadcrumbs from "./ProfileBreadcrumbs";
import { Typography } from "@/components/ui/Typography";
import { useAuthStore } from "@/state/authStore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function Profile() {
  const router = useRouter();
  const { user, isHydrated } = useAuthStore();

  useEffect(() => {
    if (!user && isHydrated) {
      router.replace("/");
    }
  }, [user, router, isHydrated]);

  if (!user) {
    return null;
  }

  return (
    <div className="max-w-175 m-auto pb-25">
      <ProfileBreadcrumbs />
      <Typography as="h1" variant="h2" className="mt-4">
        Profile
      </Typography>
      <Separator className="my-8" />
      <EditProfileForm />
    </div>
  );
}
