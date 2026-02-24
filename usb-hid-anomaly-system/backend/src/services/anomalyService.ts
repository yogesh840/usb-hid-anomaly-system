import { Device } from '../models/device';

interface AnomalyDetectionResult {
    deviceId: string;
    isAnomalous: boolean;
    anomalyType?: string;
}

class AnomalyService {
    private deviceBehaviorMap: Map<string, any[]>;

    constructor() {
        this.deviceBehaviorMap = new Map();
    }

    public recordDeviceBehavior(device: Device, behaviorData: any): void {
        const behaviors = this.deviceBehaviorMap.get(device.device_id) || [];
        behaviors.push(behaviorData);
        this.deviceBehaviorMap.set(device.device_id, behaviors);
    }

    public detectAnomalies(device: Device): AnomalyDetectionResult {
        const behaviors = this.deviceBehaviorMap.get(device.device_id) || [];
        
        // Simple anomaly detection logic (to be replaced with a more sophisticated model)
        const isAnomalous = behaviors.length > 10; // Example condition
        const anomalyType = isAnomalous ? 'Excessive Behavior' : undefined;

        return {
            deviceId: device.device_id,
            isAnomalous,
            anomalyType,
        };
    }
}

export default new AnomalyService();