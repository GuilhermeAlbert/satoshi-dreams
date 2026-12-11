import Image from "next/image";
import { assetPath } from "@/lib/site-config";

export function HoodMark({ className = "size-12" }: { className?: string }) {
  return (
    <Image
      aria-hidden="true"
      alt=""
      className={`object-contain ${className}`}
      width={64}
      height={72}
      src={assetPath("/images/optimized/satoshi-hood.png")}
    />
  );
}
