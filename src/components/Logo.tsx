import Image from "next/image";

const frames = {
  header: "h-9 w-auto md:h-10",
  hero: "h-auto w-[min(100%,20rem)] sm:w-[min(100%,28rem)] md:w-[min(100%,36rem)]",
  footer: "h-11 w-auto",
} as const;

type Variant = keyof typeof frames;

export function Logo({
  variant = "header",
  preload = false,
}: {
  variant?: Variant;
  preload?: boolean;
}) {
  return (
    <Image
      src="/logo.png"
      alt="UnVoce"
      width={538}
      height={109}
      preload={preload}
      className={`${frames[variant]} shrink-0`}
      style={
        variant === "hero"
          ? { height: "auto", width: "min(100%, 36rem)" }
          : { width: "auto", height: variant === "footer" ? "2.75rem" : "2.5rem" }
      }
    />
  );
}
