import { BookOpen, ExternalLink } from "lucide-react";
import React from "react";
import { Typography } from "./ui/Typography";
import Link from "next/link";
import { Button } from "./ui/button";
import { useAuthStore } from "@/state/authStore";

interface IFooterNavData {
  href: string;
  label: string;
}

interface IFooterSocialNetworkData {
  href: string;
  label: string;
}

const Footer: React.FunctionComponent = () => {
  const footerNavData: IFooterNavData[] = [
    { href: "/login", label: "Login" },
    { href: "/registration", label: "Registration" },
  ];

  const footerSocialNetworkData: IFooterSocialNetworkData[] = [
    { href: "#", label: "GitHub" },
    { href: "#", label: "Twitter" },
    { href: "#", label: "LinkedIn" },
  ];

  const user = useAuthStore.getState().user;

  return (
    <footer className="bg-white border-t border-(--color-border mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <BookOpen className="w-6 h-6 text-(--color-primary)" />
              <Typography as="h3" variant="h3">
                Tech Blog
              </Typography>
            </Link>
            <p className="text-(--color-text-secondary)">
              A platform for sharing knowledge and experience in the field of
              web development.
            </p>
          </div>

          <div>
            <Typography as="h3" variant="h3" className="mb-4">
              Navigation
            </Typography>
            <ul className="text-(--color-text-secondary)">
              <li>
                <Link
                  href="/"
                  className="hover:text-(--color-primary) transition-colors"
                >
                  Home
                </Link>
              </li>
              {!!user &&
                footerNavData.map(({ label, href }, i) => (
                  <li key={i}>
                    <Link
                      href={href}
                      className="hover:text-(--color-primary) transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          <div>
            <Typography className="mb-4" as="h3" variant="h3">
              Socail network
            </Typography>
            <div className="flex flex-col">
              {footerSocialNetworkData.map(({ href, label }, i) => (
                <a
                  key={i}
                  href={href}
                  className="text-(--color-text-secondary) hover:text-(--color-primary) transition-colors ml-[-16px]"
                >
                  <Button variant="link">
                    <ExternalLink size={10} /> {label}
                  </Button>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-(--color-border) text-center text-(--color-text-secondary)">
          <p>&copy; 2025 Tech Blog. Всі права захищені.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
