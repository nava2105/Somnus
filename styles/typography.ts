import { StyleSheet } from 'react-native';

export const typography = StyleSheet.create({
    title: {
        fontSize: 30,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: 12,
    },
    titleL: {
        fontSize: 30,
        fontWeight: '700',
        textAlign: 'left',
        marginBottom: 12,
    },
    subtitle: {
        fontSize: 20,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: 12,
    },
    subtitleL: {
        fontSize: 20,
        fontWeight: '700',
        textAlign: 'left',
        marginBottom: 12,
    },
    description: {
        fontSize: 16,
        textAlign: 'center',
        opacity: 0.75,
        marginBottom: 24,
        lineHeight: 22,
    },
    body: {
        fontSize: 14,
        marginBottom: 8,
        textAlign: 'center',
    },
    buttonText: {
        fontWeight: '600',
        fontSize: 16,
    },
    muted: {
        opacity: 0.7,
    },
    // Clock
    timeText: {
        fontSize: 42,
        fontWeight: '300',
        marginHorizontal: 4,
    },
    ampm: {
        fontSize: 18,
        marginLeft: 8,
        opacity: 0.7,
    },
    // CALENDAR
    monthText: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    // NIGHT GRAPH
    nightLabel: {
        textAlign: 'center',
        marginTop: 8,
        opacity: 0.7,
    },
    nightLoadingText: {
        marginTop: 8,
        opacity: 0.7,
    },
    // RECOMMENDATIONS
    cardTitle: {
        fontSize: 18,
        fontWeight: '600',
        flex: 1,
    },

    bodyS: {
        fontSize: 14,
    },

    link: {
        fontWeight: '600',
    },

    bodyLine: {
        fontSize: 14,
        lineHeight: 20,
    },
});
