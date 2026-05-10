import Link from "next/link";
import { LogoMark } from "@/components/brand/logo-mark";

export function SiteLogo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 shrink-0">
      <LogoMark className="h-11 w-9 sm:h-12 sm:w-10" />
      <span className="flex flex-col leading-none">
        <span className="font-logo-script text-3xl text-[#2d7a3e] sm:text-[2rem] tracking-wide">
          Arihant
        </span>
        <span className="mt-0.5 text-[0.65rem] font-bold uppercase tracking-[0.22em] text-aa-blue sm:text-[0.7rem]">
          AUTOMATION
        </span>
      </span>
    </Link>
  );
}
