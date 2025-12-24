import { Button } from "@/components/ui/button";
import { MoveLeft } from "lucide-react";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className=" min-h-screen">
      <div className="custom-container">
        <Link href="/" className="flex gap-2 items-center p-2">
          <Button variant="link">
            <MoveLeft />
            Go back to Blogs
          </Button>
        </Link>
      </div>
      <div className=" min-h-[calc(100vh-40px)] flex flex-1 flex-col justify-center items-center">
        {children}
      </div>
    </div>
  );
}
