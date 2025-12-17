import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
import pickle
import os

# Read the data
df = pd.read_csv("C:/Users/asus/Desktop/insurance-fraud-detector/insurance.csv")  # Changed path to match your file

# Preprocessing
X = df.drop('fraudulent', axis=1)
y = df['fraudulent']  # Fixed column name to match your CSV

# Convert categorical variables
X = pd.get_dummies(X)

# Split data
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Train model
model = RandomForestClassifier(random_state=42)
model.fit(X_train, y_train)

# Save model
os.makedirs("model", exist_ok=True)
with open('model/model.pkl', 'wb') as f:
    pickle.dump(model, f)

print("Model trained and saved successfully!")