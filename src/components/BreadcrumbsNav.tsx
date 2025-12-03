"use client";

import getRoutes from "@/navigation/routes";
import { Breadcrumbs, Typography } from "@mui/material";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const BreadcrumbsNav = ({ dict, lang }: { dict: any; lang: string }) => {
  const pathname = usePathname();
  const routes = getRoutes(dict);
  const [breadcrumbs, setBreadcrumbs] = React.useState<any[]>([]);

  const getFirstThreeSegments = (pathname: string) => {
    const parts = pathname.split("/").filter(Boolean);
    return parts.slice(2).slice(0, 3);
  };

  React.useEffect(() => {
    const segments = getFirstThreeSegments(pathname);

    let breadcrumbs = [];
    const firstBreadcrumb = routes.find((route) =>
      route.path?.includes(segments[0])
    );

    if (firstBreadcrumb) {
      breadcrumbs.push(firstBreadcrumb);

      const secondBreadcrumb = firstBreadcrumb.categories?.find((cat) =>
        cat.path?.includes(segments[1])
      );
      if (secondBreadcrumb) {
        breadcrumbs.push(secondBreadcrumb);

        const thirdBreadcrumb = secondBreadcrumb.children?.find((c) =>
          c.path?.includes(segments[2])
        );
        if (thirdBreadcrumb) {
          breadcrumbs.push(thirdBreadcrumb);
        }
      }
    }
    setBreadcrumbs(breadcrumbs);
  }, [pathname]);
  return (
    <Breadcrumbs aria-label="breadcrumb" separator=">">
      {breadcrumbs.map((b, idx) => {
        const isLast = idx === breadcrumbs.length - 1;

        return isLast ? (
          <Typography key={idx} color="white">
            {b.title}
          </Typography>
        ) : (
          <Link key={idx} href={`/${lang}/dashboard/${b.path}`}>
            <Typography className="hover:text-white"> {b.title}</Typography>
          </Link>
        );
      })}
    </Breadcrumbs>
  );
};

export default BreadcrumbsNav;
