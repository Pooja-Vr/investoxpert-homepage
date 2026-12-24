import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-10">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 md:px-10 xl:h-32 xl:px-[100px] xl:py-7">
        <Link href="/" className="relative h-10 w-24 xl:h-[58px] xl:w-[140px]">
          <Image
            src="/images/Logo.svg"
            alt="InvestoXpert Advisors"
            fill
            className="object-contain object-left"
          />
        </Link>
        <Link
          href="#contact"
          className="flex h-11 items-center justify-center rounded-full bg-white px-6 text-sm font-medium text-black xl:h-[72px] xl:w-[154px] xl:text-base"
        >
          Contact Us
        </Link>
      </div>
    </header>
  );
}
