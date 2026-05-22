import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Datasets from './pages/Datasets';
import Validation from './pages/Validation';
import Reconciliation from './pages/Reconciliation';
import Anomalies from './pages/Anomalies';
import Metrics from './pages/Metrics';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';

export default function AppRoutes() {
  return (
    <>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <ProtectedRoute element={<Home />} />
            </>
          }
        />
        <Route
          path="/datasets"
          element={
            <>
              <Navbar />
              <ProtectedRoute element={<Datasets />} />
            </>
          }
        />
        <Route
          path="/validation/:datasetId"
          element={
            <>
              <Navbar />
              <ProtectedRoute element={<Validation />} />
            </>
          }
        />
        <Route
          path="/reconciliation/:datasetId"
          element={
            <>
              <Navbar />
              <ProtectedRoute element={<Reconciliation />} />
            </>
          }
        />
        <Route
          path="/anomalies/:datasetId"
          element={
            <>
              <Navbar />
              <ProtectedRoute element={<Anomalies />} />
            </>
          }
        />
        <Route
          path="/metrics"
          element={
            <>
              <Navbar />
              <ProtectedRoute element={<Metrics />} />
            </>
          }
        />
      </Routes>
    </>
  );
}
