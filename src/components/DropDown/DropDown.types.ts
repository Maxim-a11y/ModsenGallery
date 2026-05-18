export interface DropDownProps {
  options: SortType[];
  onClick: (value: string) => void;
  value: string;
}

export interface SortType {
  id: number;
  type: string;
  name: string;
}
