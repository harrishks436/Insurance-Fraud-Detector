# Insurance Claim Fraud Detection System (Flask)

This project is a **machine learning–powered web application** built with Flask to detect **fraudulent insurance claims**.  
It exposes REST APIs for prediction and analytics using a pre-trained classification model.

---

## Features

### Fraud Prediction API
- Accepts claim details via JSON
- Performs preprocessing (one-hot encoding)
- Predicts whether a claim is **Fraudulent** or **Legitimate**
- Returns confidence and risk score

### Analytics Endpoint
- Provides sample statistics such as:
  - Total claims
  - Fraud rate
  - Average claim amount
  - Recent fraud alerts

### Web Interface
- Home route renders a frontend (`index.html`)
- Can be extended into a full dashboard

---

## Tech Stack

| Layer | Technology |
|-----|-----------|
| Backend | Flask (Python) |
| ML Model | Pickle-serialized classifier |
| Data Processing | Pandas, NumPy |
| API Format | JSON |
| Frontend | HTML (Flask templates) |

---

## Project Structure

├── app.py
├── model/
│ └── model.pkl
├── templates/
│ └── index.html
├── README.md
├── LICENSE
└── .gitignore


---

## API Endpoints

### 1. Predict Fraud
**POST** `/predict`

**Request (JSON):**
```json
{
  "age": 45,
  "gender": "Male",
  "claim_amount": 3200.50
}

{
  "prediction": "Fraudulent",
  "confidence": 92.4,
  "risk_score": 87
}
2. Statistics

GET /stats

Returns summary analytics and recent alerts in JSON format.

Installation & Run
1. Clone Repository
git clone https://github.com/harrishks436/Insurance-Fraud-Detector.git
cd Insurance-Fraud-Detector.git

2. Install Dependencies
pip install flask pandas numpy

3. Run Application
python app.py


Application will run at:

http://127.0.0.1:5000

Notes

Ensure model/model.pkl exists before running.

This project is suitable for academic, portfolio, and demo purposes.