import clsx from "clsx";
import Price from "./price";

const Label = ({
  title,
  amount,
  currencyCode,
  position = "bottom",
}: {
  title?: string;
  amount?: string;
  currencyCode?: string;
  position?: "bottom" | "center";
}) => {
  return (
    <div
      className={clsx("absolute bottom-0 left-0 flex w-full px-4 pb-4", {
        "lg:px-[20px] lg:pb-[20px]": position === "center",
      })}
    >
      <div className="flex items-center rounded-full bg-white/95 backdrop-blur-sm p-1 text-xs font-semibold text-[#2D2D2D] shadow-lg">
        <h3 className="mr-4 line-clamp-2 flex-grow pl-2 leading-none tracking-tight">{title}</h3>
        {amount && currencyCode && (
          <Price
            className="flex-none rounded-full bg-[#FFB8D1] p-2 text-[#2D2D2D]"
            amount={amount}
            currencyCode={currencyCode}
            currencyCodeClassName="hidden @[275px]/label:inline"
          />
        )}
      </div>
    </div>
  );
};

export default Label;
