import { StatusOption } from "../domain/status";

export interface EditableStatusFieldProps {
  source: string;
  options: StatusOption[] | [];
  choices: StatusOption[] | [];
}

export interface StatusChipFieldProps {
  source: string;
  options: StatusOption[];
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
}
