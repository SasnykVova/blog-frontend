"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import LoginForm from "./components/LoginForm";
import { Typography } from "@/components/ui/Typography";
import { useAuthStore } from "@/state/authStore";
import { SecondarySpinner } from "@/components/ui/spinner";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const { isHydrated, user } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.replace("/");
    }
  }, [user, router]);

  if (!isHydrated || user) {
    return (
      <div className=" flex justify-center items-center pt-80">
        <SecondarySpinner className=" size-8" />
      </div>
    );
  }

  return (
    <div className="mx-auto px-4 py-12 flex flex-col flex-1 items-center justify-center">
      <div className="max-w-md min-w-112.5">
        <Card className="p-8">
          <Typography as="h1" variant="h2" className=" mb-6 text-center">
            Login
          </Typography>
          <LoginForm />
          <div className="mt-6 text-center">
            <p className=" text-slate-600">
              Don&apos;t have an account ?
              <Link
                href="/registration"
                className=" inline-block text-slate-600 hover:underline"
              >
                <Button variant="link">Sign out</Button>
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
