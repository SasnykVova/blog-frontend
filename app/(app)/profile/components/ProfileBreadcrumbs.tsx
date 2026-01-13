import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import React from "react";

export interface IBreadcrumbData {
  label: string;
  href: string;
}

const ProfileBreadcrumbs: React.FunctionComponent = () => {
  const breadcrumbData: IBreadcrumbData[] = [
    { label: "Home", href: "/" },
    { label: "Profile", href: "/" },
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

export default ProfileBreadcrumbs;
