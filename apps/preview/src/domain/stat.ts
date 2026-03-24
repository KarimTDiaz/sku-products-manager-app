import type { ReactElement } from 'react';

export type StatPaletteColor =
  | 'primary'
  | 'secondary'
  | 'error'
  | 'info'
  | 'success'
  | 'warning';

export type Stat = {
  title: string;
  value: number;
  icon: ReactElement;
  color: StatPaletteColor;
};
