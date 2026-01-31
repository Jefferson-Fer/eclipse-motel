import Link from 'next/link';
import { Fragment } from 'react';

import type { BreadcrumbLink } from '@/contracts/commons';

import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbSeparator } from '../breadcrumb';

type BreadcrumbHeaderProps = {
  links: BreadcrumbLink[];
};

const BreadcrumbHeader = ({ links }: BreadcrumbHeaderProps) => {
  return (
    <Breadcrumb>
      <BreadcrumbList className="mb-0 flex-nowrap whitespace-nowrap">
        {links.map((link, index) => (
          <Fragment key={link.label}>
            {index !== links.length - 1 ? (
              <>
                {link.href ? (
                  <Link href={link.href} className="hover:text-primary">
                    <BreadcrumbItem>{link.label}</BreadcrumbItem>
                  </Link>
                ) : (
                  <BreadcrumbItem>{link.label}</BreadcrumbItem>
                )}
                <BreadcrumbSeparator />
              </>
            ) : (
              <BreadcrumbItem className="cursor-not-allowed text-muted-foreground/70">
                {link.label}
              </BreadcrumbItem>
            )}
          </Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
};

export default BreadcrumbHeader;
