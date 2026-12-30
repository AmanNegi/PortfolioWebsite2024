import { cn } from "@/lib/utils";
import Image from "next/image";

interface CompanyLogoProps {
  src: string;
  darkSrc?: string;
  className?: string;
}

export function CompanyLogo({ src, darkSrc, className }: CompanyLogoProps) {
  return (
    <>
      <Image
        src={src}
        alt=""
        width={88}
        height={88}
        className={cn(
          "shrink-0 object-contain",
          className,
          darkSrc && "dark:hidden",
        )}
      />
      {darkSrc && (
        <Image
          src={darkSrc}
          alt=""
          width={88}
          height={88}
          className={cn(
            "hidden shrink-0 object-contain dark:block",
            className,
          )}
        />
      )}
    </>
  );
}
