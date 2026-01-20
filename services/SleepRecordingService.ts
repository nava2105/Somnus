// services/SleepRecordingService.ts
import { getUser } from '@/storage/appStorage';
import { sendSleepSession } from '@/api/session';

class SleepRecordingService {
    private startTime: number | null = null;
    private audioData: any[] = [];
    private motionData: any[] = [];
    private lightData: any[] = [];

    startSession() {
        this.startTime = Date.now();
        this.audioData = [];
        this.motionData = [];
        this.lightData = [];
        console.log('🟢 Sleep session started');
    }

    recordAudio(event: any) {
        if (this.startTime) this.audioData.push(event);
    }

    recordMotion(event: any) {
        if (this.startTime) this.motionData.push(event);
    }

    async stopSession() {
        if (!this.startTime) return;

        const user = await getUser();
        if (!user?.user_id) return;

        const endTime = Date.now();
        const duration = endTime - this.startTime;

        const payload = {
            user_id: user.user_id,
            startTime: this.startTime,
            endTime,
            duration,
            audioData: this.audioData,
            motionData: this.motionData,
            lightData: this.lightData,
            summary: {
                audio_events: this.audioData.length,
                motion_events: this.motionData.length,
                light_events: 0,
            },
        };

        console.log('📤 Sending sleep session →', payload);

        const data = await sendSleepSession(payload);

        console.log('✅ Sleep session saved & scored', data);

        this.startTime = null;
        this.audioData = [];
        this.motionData = [];
    }

    getRecordingState() {
        return { isRecording: this.startTime !== null };
    }
}

export const sleepRecordingService = new SleepRecordingService();
