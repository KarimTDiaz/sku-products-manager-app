import { createTheme, responsiveFontSizes } from '@mui/material/styles';
import { forwardRef, type ElementType } from 'react';
import { Link, LinkProps } from '@tanstack/react-router';
import '@fontsource/inter';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/800.css';


const LinkBehavior = forwardRef<
    HTMLAnchorElement,
    Omit<LinkProps, 'to'> & { href: LinkProps['to'] }
>((props, ref) => {
    const { href, ...other } = props;
    return <Link ref={ref} to={href} {...other} />;
}) as ElementType;

declare module '@mui/material/styles' {
    interface TypeBackground {
        lighter?: string;
        darker?: string;
    }
    interface Palette {
        gradients: {
            title1: string;
            title2: string;
        };
        status: StatusPalette;
    }
    interface PaletteOptions {
        gradients?: {
            title1: string;
            title2: string;
        };
        status?: StatusPaletteOptions;
    }
}

type StatusColorEntry = {
    main: string;
    light: string;
    dark: string;
    contrastText: string;
};

type StatusPalette = {
    pending: StatusColorEntry;
    sent: StatusColorEntry;
    inProgress: StatusColorEntry;
    internalReview: StatusColorEntry;
    internalRejected: StatusColorEntry;
    completed: StatusColorEntry;
    inClientReview: StatusColorEntry;
    clientRejected: StatusColorEntry;
    approved: StatusColorEntry;
};

type StatusPaletteOptions = Partial<{
    [K in keyof StatusPalette]?: Partial<StatusColorEntry>;
}>;
export const theme = createTheme({
    palette: {
        mode: 'dark' as const,
        common: {
            black: '#000',
            white: '#fbfbfb'
        },
        primary: {
            main: '#476EC2',
            contrastText: 'rgba(255, 255, 255, 0.31)'
        },
        background: {
            default: '#131518',
            paper: '#1E2024',
            lighter: '#343743',
            darker: 'rgba(0, 0, 0, 0.2)'
        },
        border: {
            main: '#676D81',
            selected: '#D3D3D3'
        },
        product: {
            video3d: '#EB4F4F',
            fooh: '#E4EB4F',
            xr: '#3F71D0',
            digital: '#4FEB69',
            specialAction: '#A82B74'
        },
        status: {
            pending:          { main: '#78849E', light: '#9BA4B5', dark: '#5A6478', contrastText: '#FFFFFF' },
            sent:             { main: '#42A5F5', light: '#64B5F6', dark: '#1E88E5', contrastText: '#FFFFFF' },
            inProgress:       { main: '#FFA726', light: '#FFB74D', dark: '#FB8C00', contrastText: 'rgba(0,0,0,0.87)' },
            internalReview:   { main: '#AB47BC', light: '#BA68C8', dark: '#8E24AA', contrastText: '#FFFFFF' },
            internalRejected: { main: '#FF7043', light: '#FF8A65', dark: '#E64A19', contrastText: 'rgba(0,0,0,0.87)' },
            completed:        { main: '#26A69A', light: '#4DB6AC', dark: '#00897B', contrastText: '#FFFFFF' },
            inClientReview:   { main: '#7E57C2', light: '#9575CD', dark: '#5E35B1', contrastText: '#FFFFFF' },
            clientRejected:   { main: '#EF5350', light: '#E57373', dark: '#C62828', contrastText: '#FFFFFF' },
            approved:         { main: '#66BB6A', light: '#81C784', dark: '#43A047', contrastText: 'rgba(0,0,0,0.87)' },
        },
        gradients: {
            title1:
                'linear-gradient(180deg, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0.5) 100%)',
            title2:
                'linear-gradient(180deg, rgba(255, 255, 255, 0.692) 0%, rgba(255, 255, 255, 0.2) 100%)'
        }
    },

    shape: {
        borderRadius: 10
    },
    typography: {
        fontFamily: `'Inter', sans-serif`,
        fontWeightMedium: 500,
        h1: {
            fontSize: '2rem', // xs
            '@media (min-width:600px)': {
                fontSize: '2.5rem' // sm
            },
            '@media (min-width:900px)': {
                fontSize: '3rem' // md
            },
            '@media (min-width:1200px)': {
                fontSize: '3.5rem' // lg
            },
            '@media (min-width:1536px)': {
                fontSize: '4rem' // xl
            }
        },
        h2: {
            fontSize: '1.75rem', // xs
            '@media (min-width:600px)': {
                fontSize: '2rem' // sm
            },
            '@media (min-width:900px)': {
                fontSize: '2.25rem' // md
            },
            '@media (min-width:1200px)': {
                fontSize: '2.5rem' // lg
            },
            '@media (min-width:1536px)': {
                fontSize: '3rem' // xl
            }
        },
        h3: {
            fontSize: '1.5rem', // xs
            '@media (min-width:600px)': {
                fontSize: '1.75rem' // sm
            },
            '@media (min-width:900px)': {
                fontSize: '2rem' // md
            },
            '@media (min-width:1200px)': {
                fontSize: '2.25rem' // lg
            },
            '@media (min-width:1536px)': {
                fontSize: '2.5rem' // xl
            }
        },
        h4: {
            fontSize: '1.25rem', // xs
            ['@media (min-width:600px)']: {
                fontSize: '1.5rem' // sm
            },
            ['@media (min-width:900px)']: {
                fontSize: '1.75rem' // md
            },
            ['@media (min-width:1200px)']: {
                fontSize: '2rem' // lg
            },
            ['@media (min-width:1536px)']: {
                fontSize: '2.25rem' // xl
            }
        },
        h5: {
            fontSize: '1.125rem', // xs
            ['@media (min-width:600px)']: {
                fontSize: '1.25rem' // sm
            },
            ['@media (min-width:900px)']: {
                fontSize: '1.5rem' // md
            },
            ['@media (min-width:1200px)']: {
                fontSize: '1.75rem' // lg
            },
            ['@media (min-width:1536px)']: {
                fontSize: '2rem' // xl
            }
        },
        h6: {
            fontSize: '1rem', // xs
            '@media (min-width:600px)': {
                fontSize: '1.125rem' // sm
            },
            '@media (min-width:900px)': {
                fontSize: '1.25rem' // md
            },
            '@media (min-width:1200px)': {
                fontSize: '1.375rem' // lg
            },
            '@media (min-width:1536px)': {
                fontSize: '1.5rem' // xl
            }
        },
        body1: {
            fontSize: '1rem', // xs
            '@media (min-width:600px)': {
                fontSize: '1rem' // sm
            },
            '@media (min-width:900px)': {
                fontSize: '1.125rem' // md
            },
            '@media (min-width:1200px)': {
                fontSize: '1.25rem' // lg
            },
            '@media (min-width:1536px)': {
                fontSize: '1.375rem' // xl
            }
        },
        body2: {
            fontSize: '0.875rem', // xs
            fontWeight: 500,
            '@media (min-width:600px)': {
                fontSize: '1rem' // sm
            }
        },
        body3: {
            fontFamily: `'Inter', sans-serif`,
            fontSize: '12px',
            fontWeight: 200
        }
    },
    components: {
        MuiButtonBase: {
            defaultProps: {
                LinkComponent: LinkBehavior
            }
        },
        MuiButton: {
            styleOverrides: {
                root: ({ theme }) => ({
                    color: theme.palette.common.white,
                    padding: '0px 16px',
                    border: `1px solid ${theme.palette.border.selected}`,
                    borderRadius: 45,
                    fontWeight: 400,
                    textTransform: 'none',
                    '&.Mui-disabled': {
                        backgroundColor: theme.palette.background.paper,
                        color: theme.palette.common.white
                    },
                    '&:hover': {
                        border: 'none',
                        backgroundColor: theme.palette.primary.light
                    }
                })
            },
            variants: [
                {
                    props: { variant: 'text' },
                    style: ({ theme }) => ({
                        border: 'none',
                        '&.Mui-selected': {
                            backgroundColor: theme.palette.primary.light
                        }
                    })
                },
                {
                    props: { variant: 'contained' },
                    style: ({ theme }) => ({
                        border: 'none'
                    })
                }
            ]
        },
        MuiMenu: {
            styleOverrides: {
                root: {},
                paper: ({ theme }) => ({
                    marginTop: 10,
                    backgroundColor: theme.palette.common.white,
                    color: theme.palette.common.black
                })
            }
        },
        MuiAppBar: {
            styleOverrides: {
                root: {
                    backgroundColor: 'transparent',
                    boxShadow: 'none'
                }
            },
            defaultProps: { color: 'transparent' }
        },
        MuiToggleButtonGroup: {
            styleOverrides: {
                root: ({ theme }) => ({
                    padding: 4,
                    borderRadius: 45,
                    border: `1px solid ${theme.palette.common.white}`
                })
            },
            variants: [
                {
                    props: { variant: 'clean' },
                    style: {
                        fontWeight: 400,
                        border: 'none',
                        gap: 12
                    }
                }
            ]
        },
        MuiToggleButton: {
            styleOverrides: {
                root: ({ theme }) => ({
                    padding: '0px 16px',
                    border: 'none',
                    fontWeight: theme.typography.fontWeightLight,
                    '&.Mui-selected': {
                        borderRadius: 45,
                        backgroundColor: theme.palette.primary.main,
                        '&:hover': {
                            backgroundColor: theme.palette.primary.light
                        }
                    },
                    '&:hover': {
                        borderRadius: 45
                    }
                })
            },
            variants: [
                {
                    props: { variant: 'clean' },
                    style: ({ theme }) => ({
                        backgroundColor: theme.palette.background.paper,
                        padding: '0px 16px',
                        fontWeight: 400,
                        '&.Mui-selected': {
                            backgroundColor: theme.palette.primary.light
                        }
                    })
                }
            ]
        },
        MuiCard: {
            styleOverrides: {
                root: ({ theme }) => ({
                    border: `3px solid ${theme.palette.border.main}`
                })
            },
            variants: [
                {
                    props: { variant: 'navigate' },
                    style: ({ theme }) => ({
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        transition: 'background-size 0.3s ease-in-out',
                        '&:hover': {
                            border: `3px solid ${theme.palette.border.selected}`,
                            filter: 'drop-shadow(0 0 0.4rem #eeeeee4d)'
                        },
                        '&.Mui-selected': {
                            border: `3px solid ${theme.palette.border.selected}`
                        }
                    })
                }
            ]
        },
        MuiMenuItem: {
            styleOverrides: {
                root: ({ theme }) => ({
                    fontSize: '0.8rem',
                    '@media (min-width:600px)': {
                        fontSize: '0.875rem'
                    }
                })
            }
        },
        MuiChip: {
            variants: [
                {
                    props: { variant: 'square' },
                    style: () => ({
                        textTransform: 'uppercase',
                        borderRadius: '4px'
                    })
                }
            ]
        },
        MuiInputBase: {
            styleOverrides: {
                input: ({ theme }) => ({
                    fontSize: '14px'
                })
            }
        },
        MuiOutlinedInput: {
            styleOverrides: {
                root: ({ theme }) => ({
                    backgroundColor: 'transparent',

                }),
                input: ({ theme }) => ({
                    '&:-webkit-autofill': {
                        WebkitBoxShadow: 'none',
                        WebkitTextFillColor: theme.palette.common.white,
                        transition: 'background-color 5000s ease-in-out 0s',
                        borderRadius: 'inherit'
                    },
                })
            }
        }
    }
});

export default responsiveFontSizes(theme);
