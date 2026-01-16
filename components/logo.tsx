import Image from "next/image"

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/lealta-logo.png"
      alt="Lealta Building Supplies"
      width={200}
      height={60}
      className={className}
      unoptimized={true}
      priority
    />
  )
}
