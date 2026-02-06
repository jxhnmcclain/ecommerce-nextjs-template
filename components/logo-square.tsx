import clsx from "clsx";
import LogoIcon from "./icons/logo";

export default function LogoSquare({ size }: { size?: "sm" | undefined }) {
  return (
    <div
      className={clsx(
        "flex flex-none items-center justify-center border border-[#2D2D2D]/10 bg-white shadow-soft",
        {
          "h-[40px] w-[40px] rounded-2xl": !size,
          "h-[30px] w-[30px] rounded-xl": size === "sm",
        },
      )}
    >
      <LogoIcon
        className={clsx("fill-[#2D2D2D]/80", {
          "h-6 w-6": !size,
          "h-4 w-4": size === "sm",
        })}
      />
    </div>
  );
}
