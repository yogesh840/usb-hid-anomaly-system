import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, confusion_matrix
import joblib
import os

# Load the dataset
def load_data(data_path):
    data = pd.read_csv(data_path)
    return data

# Preprocess the data
def preprocess_data(data):
    # Example preprocessing steps
    X = data.drop('label', axis=1)
    y = data['label']
    return X, y

# Train the model
def train_model(X_train, y_train):
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)
    return model

# Save the model
def save_model(model, model_path):
    joblib.dump(model, model_path)

def main():
    data_path = os.path.join('..', 'data', 'processed', 'training_data.csv')
    model_path = os.path.join('..', 'models', 'anomaly_detection_model.pkl')

    # Load and preprocess data
    data = load_data(data_path)
    X, y = preprocess_data(data)

    # Split the data
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    # Train the model
    model = train_model(X_train, y_train)

    # Evaluate the model
    y_pred = model.predict(X_test)
    print(confusion_matrix(y_test, y_pred))
    print(classification_report(y_test, y_pred))

    # Save the trained model
    save_model(model, model_path)

if __name__ == "__main__":
    main()