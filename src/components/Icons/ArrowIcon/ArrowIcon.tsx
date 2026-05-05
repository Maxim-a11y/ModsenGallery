import type { FC } from "react";
import type { iconProps } from "../../../utils/icon";

interface ArrowIconProps {
  rotation?: number;
}

const ArrowIcon: FC<iconProps & ArrowIconProps> = ({
  width = 16,
  height = 16,
  color = "black",
  rotation = 0,
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 16 16"
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      style={{ rotate: `${rotation}deg` }}
    >
      <path
        d="M7.99999 7.36667L11.3 10.6667L12.2427 9.72401L7.99999 5.48134L3.75732 9.72401L4.69999 10.6667L7.99999 7.36667Z"
        fill={color}
      />
    </svg>
  );
};

export default ArrowIcon;
