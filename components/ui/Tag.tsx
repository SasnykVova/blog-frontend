import { cn } from "@/lib/utils";
import React from "react";

interface ITagProps {
  children: React.ReactNode;
  className?: string;
}

const Tag: React.FunctionComponent<ITagProps> = ({ children, className }) => {
  return (
    <div
      className={cn("px-2 rounded-sm bg-(--tag) whitespace-nowrap", className)}
    >
      # {children}
    </div>
  );
};

export default Tag;
