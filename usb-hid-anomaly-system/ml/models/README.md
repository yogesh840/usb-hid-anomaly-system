# Machine Learning Models Documentation

This directory contains the machine learning models used for detecting behavioral anomalies in USB HID devices. The models are designed to analyze the captured HID data and identify patterns that may indicate malicious activity or device malfunction.

## Model Overview

- **Purpose**: The models aim to classify device behavior based on historical data and detect anomalies that deviate from normal patterns.
- **Input Data**: The models utilize processed datasets located in the `data/processed` directory, which are prepared for training and evaluation.
- **Output**: The models provide predictions on device behavior, indicating whether an anomaly has been detected.

## Training and Evaluation

- The training of the models is handled in the `training` directory, which includes:
  - `train.py`: Script for training the machine learning models.
  - `evaluate.py`: Script for evaluating the performance of the trained models.

## Dependencies

Ensure that the required Python packages are installed as specified in the `requirements.txt` file. This file lists all necessary libraries for running the training and evaluation scripts.

## Usage

To train the models, run the `train.py` script with the appropriate parameters. After training, use the `evaluate.py` script to assess the model's performance on a validation dataset.

## Future Work

- Explore additional machine learning algorithms to improve anomaly detection accuracy.
- Implement real-time monitoring capabilities to provide immediate feedback on device behavior.
- Enhance the dataset with more diverse examples of normal and anomalous behavior for better model training.