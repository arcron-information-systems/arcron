import Image from "next/image";
import charcoalWordmark from "@/public/images/arcronlogogreen.png";
import whiteWordmark from "@/public/images/arcronlogowhite.png";

const imageClass = "h-[28px] w-auto";

export default function Wordmark({
  variant = "auto",
  preload = false,
}: {
  variant?: "auto" | "white";
  preload?: boolean;
}) {
  if (variant === "white") {
    return (
      <Image
        src={whiteWordmark}
        alt="Arcron"
        width={140}
        height={28}
        preload={preload}
        className={`block ${imageClass}`}
      />
    );
  }

  return (
    <>
      <Image
        src={charcoalWordmark}
        alt="Arcron"
        width={140}
        height={28}
        preload={preload}
        className={`block dark:hidden ${imageClass}`}
      />
      <Image
        src={whiteWordmark}
        alt="Arcron"
        width={140}
        height={28}
        preload={preload}
        className={`hidden dark:block ${imageClass}`}
      />
    </>
  );
}
