document.addEventListener('DOMContentLoaded', function() {
    // Initialize dashboard
    loadDashboardStats();
    initCharts();
    loadRecentAlerts();
    
    // Form submission
    document.getElementById('predictionForm').addEventListener('submit', function(e) {
        e.preventDefault();
        predictFraud();
    });
});

function loadDashboardStats() {
    fetch('/stats')
        .then(response => response.json())
        .then(data => {
            document.getElementById('total-claims').textContent = data.total_claims;
            document.getElementById('fraud-rate').textContent = data.fraud_rate + '%';
            document.getElementById('avg-claim').textContent = '$' + data.avg_claim.toLocaleString();
            document.getElementById('high-risk').textContent = data.recent_alerts.length;
        });
}

function initCharts() {
    // Claims Chart
    const claimsCtx = document.getElementById('claimsChart').getContext('2d');
    new Chart(claimsCtx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Total Claims',
                data: [120, 190, 170, 210, 230, 200],
                borderColor: '#007bff',
                backgroundColor: 'rgba(0, 123, 255, 0.1)',
                tension: 0.3
            }, {
                label: 'Fraudulent Claims',
                data: [18, 29, 25, 32, 35, 30],
                borderColor: '#dc3545',
                backgroundColor: 'rgba(220, 53, 69, 0.1)',
                tension: 0.3
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'top',
                }
            }
        }
    });

    // Fraud Chart
    const fraudCtx = document.getElementById('fraudChart').getContext('2d');
    new Chart(fraudCtx, {
        type: 'doughnut',
        data: {
            labels: ['Legitimate', 'Fraudulent'],
            datasets: [{
                data: [85, 15],
                backgroundColor: ['#28a745', '#dc3545'],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                }
            }
        }
    });
}

function loadRecentAlerts() {
    fetch('/stats')
        .then(response => response.json())
        .then(data => {
            const tableBody = document.getElementById('alertsTable');
            tableBody.innerHTML = '';
            
            data.recent_alerts.forEach(alert => {
                const row = document.createElement('tr');
                
                let statusClass = '';
                if (alert.status === 'Confirmed') statusClass = 'text-danger';
                if (alert.status === 'Pending') statusClass = 'text-warning';
                
                row.innerHTML = `
                    <td>${alert.id}</td>
                    <td>${alert.date}</td>
                    <td>$${alert.amount.toLocaleString()}</td>
                    <td class="${statusClass}">${alert.status}</td>
                    <td>
                        <button class="btn btn-sm btn-outline-primary">Review</button>
                    </td>
                `;
                
                tableBody.appendChild(row);
            });
        });
}

function predictFraud() {
    const formData = {
        age: document.getElementById('age').value,
        gender: document.getElementById('gender').value,
        claim_amount: document.getElementById('claim_amount').value
    };
    
    fetch('/predict', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
    })
    .then(response => response.json())
    .then(data => {
        if (data.error) {
            alert('Error: ' + data.error);
            return;
        }
        
        displayResult(data);
    })
    .catch(error => {
        console.error('Error:', error);
        alert('An error occurred during prediction');
    });
}

function displayResult(data) {
    const resultContainer = document.getElementById('resultContainer');
    const initialMessage = document.getElementById('initialMessage');
    const predictionText = document.getElementById('predictionText');
    const confidenceText = document.getElementById('confidenceText');
    const riskBar = document.getElementById('riskBar');
    const riskAlert = document.getElementById('riskAlert');
    const riskLevel = document.getElementById('riskLevel');
    
    // Show result container
    initialMessage.classList.add('d-none');
    resultContainer.classList.remove('d-none');
    
    // Set prediction text
    predictionText.textContent = data.prediction;
    confidenceText.textContent = `Confidence: ${data.confidence.toFixed(2)}%`;
    
    // Set risk bar
    riskBar.style.width = `${data.risk_score}%`;
    riskBar.textContent = `${data.risk_score}%`;
    
    // Set risk level and color
    let riskClass = 'low-risk';
    if (data.risk_score > 70) {
        riskLevel.textContent = 'High';
        riskClass = 'high-risk';
        riskBar.classList.add('bg-danger');
    } else if (data.risk_score > 30) {
        riskLevel.textContent = 'Medium';
        riskClass = 'medium-risk';
        riskBar.classList.add('bg-warning');
    } else {
        riskLevel.textContent = 'Low';
        riskClass = 'low-risk';
        riskBar.classList.add('bg-success');
    }
    
    // Set alert color
    riskAlert.className = 'alert ' + riskClass;
    
    // Set prediction color
    if (data.prediction === 'Fraudulent') {
        predictionText.className = 'mb-0 text-danger';
    } else {
        predictionText.className = 'mb-0 text-success';
    }
}