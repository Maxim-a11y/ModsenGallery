import type { FC } from "react";
import type { iconProps } from "../../../utils/icon";

const BurgerIcon: FC<iconProps> = ({
  width = 16,
  height = 16,
  color = "black",
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 16 16"
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M14 12.083H2V10.583H14V12.083Z" fill={color} />
      <path d="M14 8.75H2V7.25H14V8.75Z" fill={color} />
      <path d="M14 5.41699H2V3.91699H14V5.41699Z" fill={color} />
    </svg>
  );
};

export default BurgerIcon;
