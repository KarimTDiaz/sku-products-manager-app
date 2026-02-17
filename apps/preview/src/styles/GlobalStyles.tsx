import { GlobalStyles as MuiGlobalStyles } from '@mui/material';
import { useTheme } from '@mui/material/styles';

export const GlobalStyles = () => {
  const theme = useTheme();

  return (
    <MuiGlobalStyles
      styles={{
        '*': {
          margin: 0,
          padding: 0,
          boxSizing: 'border-box',
        },
        /*  'html, body': {
           minHeight: '100vh',
         }, */
        body: {
          backgroundColor: theme.palette.background.default,
          backgroundImage: `radial-gradient(
            circle 150vw at bottom center,
            rgba(71, 110, 194, 0.24) 0%,
            transparent 40%
          )`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center bottom',
          backgroundAttachment: 'fixed',
          /*   color: theme.palette.common.white,
            fontFamily: theme.typography.fontFamily,
            fontSynthesis: 'none',
            textRendering: 'optimizeLegibility',
            WebkitFontSmoothing: 'antialiased',
            MozOsxFontSmoothing: 'grayscale', */
        },
        /*   '#root': {
            minHeight: '100vh',
          }, */
      }}
    />
  );
};
