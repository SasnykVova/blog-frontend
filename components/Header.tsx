"use client";

import { BookOpen, LogOut, PenSquare } from "lucide-react";
import Link from "next/link";
import React from "react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { getInitials } from "@/utils/getInitials";
import { Typography } from "./ui/Typography";
import { useAuthStore } from "@/state/authStore";

const Header: React.FunctionComponent = () => {
  const { token, user, isHydrated, logout } = useAuthStore();

  console.log(token);
  console.log(user);

  return (
    <div className=" bg-white border-b border-(--color-border) sticky top-0 left-0 z-50 p-2">
      <div className=" custom-container">
        <div className="flex items-center justify-between min-h-11">
          <Link href="/" className="flex items-center gap-4">
            <BookOpen
              color="var(--color-primary)"
              className="w-8 h-8 text-var(--color-primary)"
            />
            <Typography
              as="h2"
              variant="h3"
              className=" hidden sm:inline whitespace-nowrap"
            >
              Tech Blog
            </Typography>
          </Link>

          <nav className="flex items-center gap-4">
            {!isHydrated ? null : token && user ? (
              <>
                <Link href="/create-article">
                  <Button size="sm">
                    <PenSquare className="w-4 h-4" />
                    <span className="hidden sm:block">Create an artical</span>
                  </Button>
                </Link>
                <div className="flex items-center gap-2">
                  <Avatar>
                    <AvatarImage
                      src={user?.avatarUrl}
                      alt={user?.fullName || "User"}
                    />
                    <AvatarFallback>
                      {getInitials(user.fullName)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden md:inline">{user?.fullName}</span>
                </div>
                <Button variant="ghost" size="sm" onClick={logout}>
                  <LogOut className="w-4 h-4" />
                </Button>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="secondary" size="sm">
                    Увійти
                  </Button>
                </Link>
                <Link href="/registration">
                  <Button size="sm">Реєстрація</Button>
                </Link>
              </>
            )}
          </nav>
        </div>
      </div>
    </div>
  );
};

export default Header;
