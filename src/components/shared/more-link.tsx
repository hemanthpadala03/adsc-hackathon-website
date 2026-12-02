import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function MoreLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-rwth-50 underline-offset-4 hover:underline"
    >
      {children} <ArrowRight className="size-4" aria-hidden />
    </Link>
  );
}
