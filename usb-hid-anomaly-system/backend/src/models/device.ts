import { Schema, model } from 'mongoose';

const deviceSchema = new Schema({
    device_id: {
        type: String,
        required: true,
        unique: true
    },
    vendor_id: {
        type: String,
        required: true
    },
    connection_status: {
        type: String,
        enum: ['connected', 'disconnected', 'unknown'],
        default: 'unknown'
    },
    last_seen: {
        type: Date,
        default: Date.now
    },
    anomaly_detected: {
        type: Boolean,
        default: false
    }
});

const Device = model('Device', deviceSchema);

export default Device;