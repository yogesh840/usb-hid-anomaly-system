// This file contains the parser module for the USB HID anomaly detection system.
// It is responsible for parsing captured HID data and extracting relevant information.

use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize)]
pub struct HidEvent {
    pub device_id: String,
    pub event_type: String,
    pub timestamp: u64,
    pub data: Vec<u8>,
}

pub fn parse_hid_data(raw_data: &[u8]) -> Result<HidEvent, &'static str> {
    if raw_data.len() < 10 {
        return Err("Insufficient data to parse");
    }

    let device_id = String::from_utf8_lossy(&raw_data[0..4]).to_string();
    let event_type = String::from_utf8_lossy(&raw_data[4..8]).to_string();
    let timestamp = u64::from_le_bytes(raw_data[8..16].try_into().map_err(|_| "Failed to parse timestamp")?);
    let data = raw_data[16..].to_vec();

    Ok(HidEvent {
        device_id,
        event_type,
        timestamp,
        data,
    })
}