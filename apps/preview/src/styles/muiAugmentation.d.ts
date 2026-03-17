import '@mui/material/ToggleButton';
import '@mui/material/ToggleButtonGroup';
import { OverridableStringUnion } from '@mui/types';
import { Palette, PaletteOptions } from '@mui/material/styles';

declare module '@mui/material/ToggleButton' {
  interface ToggleButtonPropsVariantOverrides {
    clean: true;
  }

  interface ToggleButtonProps {
    variant?: OverridableStringUnion<
      'clean',
      ToggleButtonPropsVariantOverrides
    >;
  }
}

declare module '@mui/material/ToggleButtonGroup' {
  interface ToggleButtonGroupPropsVariantOverrides {
    clean: true;
  }

  interface ToggleButtonGroupProps {
    variant?: OverridableStringUnion<
      'clean',
      ToggleButtonGroupPropsVariantOverrides
    >;
  }
}
declare module '@mui/material/Card' {
  interface CardPropsVariantOverrides {
    navigate: true;
  }

  interface CardProps {
    variant?: OverridableStringUnion<'navigate', CardPropsVariantOverrides>;
  }
}

declare module '@mui/material/styles' {
  interface StatusColorEntry {
    main: string;
    light: string;
    dark: string;
    contrastText: string;
  }
  interface StatusPalette {
    pending: StatusColorEntry;
    sent: StatusColorEntry;
    inProgress: StatusColorEntry;
    internalReview: StatusColorEntry;
    internalRejected: StatusColorEntry;
    completed: StatusColorEntry;
    inClientReview: StatusColorEntry;
    clientRejected: StatusColorEntry;
    approved: StatusColorEntry;
  }
  interface Palette {
    border: {
      main: string;
      selected: string;
    };
    product: {
      video3d: string;
      fooh: string;
      xr: string;
      digital: string;
      specialAction: string;
    };
    status: StatusPalette;
  }
  interface PaletteOptions {
    border?: {
      main?: string;
      selected?: string;
    };
    product?: {
      video3d?: string;
      fooh?: string;
      xr?: string;
      digital?: string;
      specialAction?: string;
    };
    status?: Partial<{
      [K in keyof StatusPalette]?: Partial<StatusColorEntry>;
    }>;
  }
  interface TypographyVariants {
    body3: React.CSSProperties;
  }

  interface TypographyVariantsOptions {
    body3?: React.CSSProperties;
  }
}
declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    body3: true;
  }
}
declare module '@mui/material/Paper' {
  interface PaperPropsVariantOverrides {
    navigate: true;
  }
}
declare module '@mui/material/Chip' {
  interface ChipPropsVariantOverrides {
    square: true;
  }
  interface ChipProps {
    variant?: OverridableStringUnion<'square', ChipPropsVariantOverrides>;
  }
}
export {};
