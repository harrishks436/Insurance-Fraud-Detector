from flask import Flask, render_template, request, jsonify
import pickle
import pandas as pd
import os
import numpy as np
from datetime import datetime

app = Flask(__name__)

# Load model
def load_model():
    try:
        with open("model/model.pkl", 'rb') as f:

            return pickle.load(f)
    except Exception as e:
        print(f"Error loading model: {str(e)}")
        return None

model = load_model()

@app.route('/', methods=['GET'])
def home():
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()
        
        # Create input DataFrame
        input_data = pd.DataFrame([{
            'age': int(data['age']),
            'gender': data['gender'],
            'claim_amount': float(data['claim_amount'])
        }])
        
        # One-hot encode
        input_data = pd.get_dummies(input_data)
        
        # Ensure all expected columns
        expected_columns = ['age', 'claim_amount', 'gender_Female', 'gender_Male']
        for col in expected_columns:
            if col not in input_data.columns:
                input_data[col] = 0
        input_data = input_data[expected_columns]
        
        # Predict
        proba = model.predict_proba(input_data)[0]
        prediction = model.predict(input_data)[0]
        
        return jsonify({
            'prediction': 'Fraudulent' if prediction == 1 else 'Legitimate',
            'confidence': float(np.max(proba)) * 100,
            'risk_score': int(proba[1] * 100)
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 400

@app.route('/stats', methods=['GET'])
def stats():
    # Sample analytics data - in production would come from database
    return jsonify({
        'total_claims': 1243,
        'fraud_rate': 15.2,
        'avg_claim': 2456.78,
        'recent_alerts': [
            {'id': 1001, 'date': '2023-05-15', 'amount': 5876.54, 'status': 'Confirmed'},
            {'id': 1002, 'date': '2023-05-14', 'amount': 5123.45, 'status': 'Pending'},
            {'id': 1003, 'date': '2023-05-13', 'amount': 4987.65, 'status': 'Confirmed'}
        ]
    })

if __name__ == '__main__':
    app.run(debug=True)