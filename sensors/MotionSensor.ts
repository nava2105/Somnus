import { Accelerometer } from 'expo-sensors';

let subscription: any = null;

export const startMotionSensor = (
    onMotion?: (event: { time: number; movement: number }) => void
) => {
    Accelerometer.setUpdateInterval(1000);

    subscription = Accelerometer.addListener((data) => {
        if (!onMotion) return;

        const magnitude = Math.sqrt(
            data.x * data.x +
            data.y * data.y +
            data.z * data.z
        );

        onMotion({
            time: Date.now(),
            movement: Number(magnitude.toFixed(4)),
        });
    });

    console.log('🟢 Motion sensor started');
};

export const stopMotionSensor = () => {
    subscription?.remove();
    subscription = null;
    console.log('🔴 Motion sensor stopped');
};
