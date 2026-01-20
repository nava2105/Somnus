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
});
