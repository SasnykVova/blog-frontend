import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import React from "react";
import { IArticle } from "../../types/article.interface";

export interface IBreadcrumbData {
  label: string;
  href: string;
}

interface IArticalBreadcrumbsProps {
  article: IArticle;
}

const ArticalBreadcrumbs: React.FunctionComponent<IArticalBreadcrumbsProps> = ({
  article,
}) => {
  const breadcrumbData: IBreadcrumbData[] = [
    { label: "Home", href: "/" },
    { label: article.title, href: "/" },
  ];

  return (
    <Breadcrumb className="py-4">
      <BreadcrumbList>
        {breadcrumbData.map(({ href, label }, i) => (
          <React.Fragment key={label}>
            <BreadcrumbItem>
              {breadcrumbData.length - 1 === i ? (
                <BreadcrumbPage>{label}</BreadcrumbPage>
              ) : (
                <BreadcrumbLink href={href}>{label}</BreadcrumbLink>
              )}
            </BreadcrumbItem>
            {breadcrumbData.length - 1 !== i && <BreadcrumbSeparator />}
          </React.Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
};

export default ArticalBreadcrumbs;
