interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
}

export default function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="max-w-[470px]">
      <p className="text-base uppercase text-brand">{eyebrow}</p>
      <h2 className="mt-2 text-xl font-medium md:whitespace-nowrap md:text-[22px]">{title}</h2>
      <p className="mt-2 text-xs leading-[17px] text-gray-500">{description}</p>
    </div>
  );
}
