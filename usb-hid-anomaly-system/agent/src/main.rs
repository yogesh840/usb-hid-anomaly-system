// This file is the entry point for the Rust agent. It initializes the HID capture process and manages IPC (Inter-Process Communication).

use std::thread;
use std::sync::mpsc;
use hidapi::HidApi;
use crate::hid_capture::start_hid_capture;
use crate::ipc::start_ipc;

fn main() {
    // Initialize HID API
    let api = HidApi::new().expect("Failed to initialize HID API");

    // Create channels for IPC
    let (tx, rx) = mpsc::channel();

    // Start HID capture in a separate thread
    let capture_thread = thread::spawn(move || {
        start_hid_capture(api, tx);
    });

    // Start IPC server
    start_ipc(rx);

    // Wait for the capture thread to finish
    capture_thread.join().expect("Capture thread panicked");
}