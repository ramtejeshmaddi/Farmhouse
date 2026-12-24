import Image from "next/image";

type BrandProps = {
  className?: string;
  priority?: boolean;
};

export default function Brand({ className = "", priority = false }: BrandProps) {
  return (
    <a className={`brand ${className}`.trim()} href="#home" aria-label="Ram's Nature Nest home">
      <Image
        className="brand-logo"
        src="/Images/Logo.webp"
        alt=""
        width={52}
        height={52}
        priority={priority}
      />
      <span>Ram&apos;s Nature Nest</span>
    </a>
  );
}
