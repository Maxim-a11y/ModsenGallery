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
      <path
        d="M13.0488 4.0127L9.06055 8L13.0488 11.9883L11.9883 13.0488L8 9.06055L4.0127 13.0488L2.95117 11.9883L6.93848 8L2.95117 4.0127L4.0127 2.95117L8 6.93848L11.9883 2.95117L13.0488 4.0127Z"
        fill={color}
      />
    </svg>
  );
};

export default BurgerIcon;
