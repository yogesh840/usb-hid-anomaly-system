mod ipc {
    use std::sync::mpsc::{self, Sender, Receiver};
    use std::thread;
    use serde::{Serialize, Deserialize};

    #[derive(Serialize, Deserialize)]
    pub struct Message {
        pub device_id: String,
        pub event_type: String,
        pub data: String,
    }

    pub struct IPC {
        sender: Sender<Message>,
        receiver: Receiver<Message>,
    }

    impl IPC {
        pub fn new() -> IPC {
            let (sender, receiver) = mpsc::channel();
            IPC { sender, receiver }
        }

        pub fn send(&self, message: Message) {
            self.sender.send(message).unwrap();
        }

        pub fn receive(&self) -> Message {
            self.receiver.recv().unwrap()
        }

        pub fn start_listener<F>(&self, callback: F)
        where
            F: Fn(Message) + Send + 'static,
        {
            let receiver = self.receiver.clone();
            thread::spawn(move || {
                while let Ok(message) = receiver.recv() {
                    callback(message);
                }
            });
        }
    }
}