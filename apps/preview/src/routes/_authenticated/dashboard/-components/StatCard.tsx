import type { Stat, StatPaletteColor } from '@/domain/stat'
import { Box, Card, CardContent, Stack, Typography } from '@mui/material'
import { styled } from '@mui/material/styles'

export const StatCard = ({ stat }: { stat: Stat }) => {
    return (
        <StatCardRoot statColor={stat.color} variant="outlined">
            <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Box>
                        <Typography variant="overline" color="text.secondary" fontWeight="bold">
                            {stat.title}
                        </Typography>
                        <Typography variant="h4" fontWeight="bold">
                            {stat.value}
                        </Typography>
                    </Box>
                    <Box sx={{ p: 1.5, bgcolor: 'action.hover', borderRadius: '50%' }}>
                        <>{stat.icon}</>
                    </Box>
                </Stack>
            </CardContent>
        </StatCardRoot>
    )
}

const StatCardRoot = styled(Card, {
    shouldForwardProp: (prop) => prop !== 'statColor',
})<{ statColor: StatPaletteColor }>(({ theme, statColor }) => ({
    height: '100%',
    borderLeftWidth: 8,
    borderLeftStyle: 'solid',
    borderColor: theme.palette[statColor].main,
    transition: 'transform 0.2s',
    '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: theme.shadows[3],
    },
}))
