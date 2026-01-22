import { StyleSheet } from 'react-native';

export const divs = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 24,
    },
    logo: {
        alignSelf: 'center',
        marginBottom: 32,
    },
    centerText: {
        textAlign: 'center',
    },
    centerItems: {
        alignItems: 'center',
    },
    center: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    button: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    input: {
        borderWidth: 1,
        width: '100%',
    },
    dateInput: {
        borderWidth: 1,
        borderRadius: 12,
        paddingVertical: 12,
        paddingHorizontal: 16,
        width: '100%',
    },
    centerZone: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    // Clock
    active: {
        fontWeight: '700',
    },
    timeRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        marginBottom: 12,
    },
    modeLabel: {
        marginBottom: 24,
        opacity: 0.7,
    },
    digitalBox: {
        borderRadius: 10,
        paddingHorizontal: 10,
        paddingVertical: 4,
        minWidth: 56,
        alignItems: 'center',
    },
    digitalActive: {
        backgroundColor: 'transparent',
    },
    clock: {
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 6,
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowRadius: 6,
    },
    // Avatar
    avatarPreview: {
        alignItems: 'center',
        marginBottom: 16,
    },
    avatarBig: {
        width: 96,
        height: 96,
        resizeMode: 'contain',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.45)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalCard: {
        padding: 24,
        borderRadius: 16,
        alignItems: 'center',
        minWidth: '75%',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    modalAvatar: {
        width: 72,
        height: 72,
        resizeMode: 'contain',
        marginBottom: 16,
    },
    leftAlign: {
        alignItems: 'flex-start',
    },
    rightAlign: {
        alignItems: 'flex-end',
    },
    // SCORE
    score: {
        position: 'absolute',
        alignItems: 'center',
        justifyContent: 'center',
    },
    // CALENDAR
    monthHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    monthHeaderRow: {
        flexDirection: 'row',
        marginBottom: 8,
    },
    monthHeaderText: {
        textAlign: 'center',
        opacity: 0.7,
    },
    monthRow: {
        flexDirection: 'row',
        marginBottom: 6,
    },
    monthCell: {
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    // NIGHT GRAPH
    nightLoading: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    nightEmpty: {
        flex: 1,
        textAlign: 'center',
        textAlignVertical: 'center',
        opacity: 0.6,
    },
    nightGraphContainer: {
        alignItems: 'center',
    },
    nightScrollBody: {
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    // RECOMMENDATIONS
    recommendationsContainer: {
        flex: 1,
        paddingHorizontal: 16,
    },

    recommendationsCard: {
        width: '100%',
        borderRadius: 18,
        padding: 16,
        marginVertical: 10,
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 10,
        elevation: 4,
    },

    recommendationsCardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
});
