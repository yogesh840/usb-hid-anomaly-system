import { Request, Response } from 'express';
import { Device } from '../models/device';
import { AnomalyService } from '../services/anomalyService';

export const getConnectedDevices = async (req: Request, res: Response) => {
    try {
        const devices = await Device.find();
        res.status(200).json(devices);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving devices', error });
    }
};

export const monitorDevice = async (req: Request, res: Response) => {
    const { deviceId } = req.params;
    try {
        const device = await Device.findById(deviceId);
        if (!device) {
            return res.status(404).json({ message: 'Device not found' });
        }
        // Logic to start monitoring the device
        res.status(200).json({ message: 'Monitoring started', device });
    } catch (error) {
        res.status(500).json({ message: 'Error monitoring device', error });
    }
};

export const stopMonitoringDevice = async (req: Request, res: Response) => {
    const { deviceId } = req.params;
    try {
        const device = await Device.findById(deviceId);
        if (!device) {
            return res.status(404).json({ message: 'Device not found' });
        }
        // Logic to stop monitoring the device
        res.status(200).json({ message: 'Monitoring stopped', device });
    } catch (error) {
        res.status(500).json({ message: 'Error stopping device monitoring', error });
    }
};