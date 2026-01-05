"use client";

import { Card } from "@/components/ui/card";
import Link from "next/link";
import { RegistrationForm } from "./components/RegistrationForm";
import { Button } from "@/components/ui/button";
import { Typography } from "@/components/ui/Typography";
import { useAuthStore } from "@/state/authStore";

import { useEffect } from "react";
import { SecondarySpinner } from "@/components/ui/spinner";
import { useRouter } from "next/navigation";

export default function Registration() {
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
            Registration
          </Typography>
          <RegistrationForm />
          <div className="mt-6 text-center">
            <p className=" text-slate-600">
              Already have an account ?
              <Link
                href="/login"
                className=" inline-block text-slate-600 hover:underline"
              >
                <Button variant="link">Login</Button>
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
