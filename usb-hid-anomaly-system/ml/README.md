# Machine Learning Module for USB HID Behavioral Anomaly Detection

This directory contains the machine learning components of the USB HID Behavioral Anomaly Detection and Device Monitoring System. The primary objectives of this module are to train models that can detect anomalies in USB HID device behavior and to evaluate their performance.

## Directory Structure

- **data/**: Contains raw and processed datasets used for training and testing the machine learning models.
  - **raw/**: Raw data collected from USB HID devices.
  - **processed/**: Processed datasets ready for model training.

- **experiments/**: Contains Jupyter notebooks for experimenting with data analysis and model training.
  - **notebook.ipynb**: A notebook for exploring data and testing model training.

- **models/**: Documentation and files related to the machine learning models used in the project.

- **training/**: Contains scripts for training and evaluating machine learning models.
  - **train.py**: Script for training the machine learning models.
  - **evaluate.py**: Script for evaluating the performance of the trained models.

- **requirements.txt**: Lists the Python dependencies required for the machine learning module.

## Getting Started

To set up the machine learning environment, follow these steps:

1. Install the required Python packages:
   ```
   pip install -r requirements.txt
   ```

2. Prepare the datasets by placing raw data in the `data/raw/` directory and processing it as needed.

3. Use the `train.py` script to train the models on the processed datasets.

4. Evaluate the models using the `evaluate.py` script to assess their performance.

## Contributing

Contributions to improve the machine learning models and their performance are welcome. Please follow the project's contribution guidelines for submitting changes.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.