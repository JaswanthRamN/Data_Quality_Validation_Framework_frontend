import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/home.css';

export default function Home() {
  const { user } = useAuth();

  return (
    <main className="home-container">
      <div className="home-content">
        <div className="home-hero">
          <h1 className="home-title">Welcome, {user?.name}!</h1>
          <p className="home-subtitle">
            Manage and validate your data quality with ease
          </p>
        </div>

        <div className="home-grid">
          <div className="home-card">
            <div className="card-icon">📊</div>
            <h2>Datasets</h2>
            <p>Upload and manage your datasets</p>
            <Link to="/datasets" className="card-link">
              Manage Datasets →
            </Link>
          </div>

          <div className="home-card">
            <div className="card-icon">✓</div>
            <h2>Validation</h2>
            <p>Run validation rules on your data</p>
            <Link to="/datasets" className="card-link">
              View Validations →
            </Link>
          </div>

          <div className="home-card">
            <div className="card-icon">🔄</div>
            <h2>Reconciliation</h2>
            <p>Reconcile data across systems</p>
            <Link to="/datasets" className="card-link">
              Reconcile Data →
            </Link>
          </div>

          <div className="home-card">
            <div className="card-icon">⚠️</div>
            <h2>Anomalies</h2>
            <p>Detect and investigate anomalies</p>
            <Link to="/datasets" className="card-link">
              View Anomalies →
            </Link>
          </div>

          <div className="home-card">
            <div className="card-icon">📈</div>
            <h2>Metrics</h2>
            <p>Monitor quality metrics</p>
            <Link to="/metrics" className="card-link">
              View Metrics →
            </Link>
          </div>

          <div className="home-card">
            <div className="card-icon">📋</div>
            <h2>Reports</h2>
            <p>Generate quality reports</p>
            <Link to="/datasets" className="card-link">
              Generate Reports →
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
