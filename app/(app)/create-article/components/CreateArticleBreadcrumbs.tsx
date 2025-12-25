import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import React from "react";
import { IBreadcrumbData } from "../../[id]/components/ArticalBreadcrumbs";

const CreateArticleBreadcrumbs: React.FunctionComponent = () => {
  const breadcrumbData: IBreadcrumbData[] = [
    { label: "Home", href: "/" },
    { label: "Create Artical", href: "/" },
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

export default CreateArticleBreadcrumbs;
