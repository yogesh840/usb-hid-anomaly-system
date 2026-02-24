import numpy as np
import pandas as pd
from sklearn.metrics import classification_report, confusion_matrix
import joblib
import os

def load_model(model_path):
    if os.path.exists(model_path):
        model = joblib.load(model_path)
        return model
    else:
        raise FileNotFoundError(f"Model file not found at {model_path}")

def load_data(data_path):
    if os.path.exists(data_path):
        data = pd.read_csv(data_path)
        return data
    else:
        raise FileNotFoundError(f"Data file not found at {data_path}")

def evaluate_model(model, X_test, y_test):
    y_pred = model.predict(X_test)
    print("Confusion Matrix:")
    print(confusion_matrix(y_test, y_pred))
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred))

def main():
    model_path = 'path/to/your/model.pkl'  # Update with your model path
    data_path = 'path/to/your/test_data.csv'  # Update with your test data path

    model = load_model(model_path)
    test_data = load_data(data_path)

    X_test = test_data.drop('target', axis=1)  # Update 'target' with your target column name
    y_test = test_data['target']  # Update 'target' with your target column name

    evaluate_model(model, X_test, y_test)

if __name__ == "__main__":
    main()