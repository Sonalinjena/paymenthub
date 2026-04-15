import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import AuthLayout from "./layouts/AuthLayout";
import AppLayout from "./layouts/AppLayout";
import Login from "./pages/Login";
import Home from "./pages/Home";

// Billing Components
import FeeConstructor from "./pages/billing/FeeConstructor";
import FeeMapping from "./pages/billing/FeeMapping";
import FeeSetup from "./pages/billing/FeeSetup";

// Configuration Components
import ProgramConfig from "./pages/configuration/ProgramConfig";
import AdminProgram from "./pages/configuration/AdminProgram";

// Phase 1 Component Imports
import CardPayment from "./pages/transactions/CardPayment";
import PayCapture from "./pages/transactions/PayCapture";
import PaymentsPageDesigner from "./pages/payments/PaymentsPageDesigner";
import ProgramCreation from "./pages/program/ProgramCreation";
import RentalLedger from "./pages/rental/RentalLedger";
import RentalReport from "./pages/rental/RentalReport";

// Phase 2 Component Imports
import Merchant from "./pages/merchant/Merchant";
import MerchantOnboard from "./pages/merchant/MerchantOnboard";
import MerchantApproval from "./pages/merchant/MerchantApproval";

// Phase 3 Component Imports
import Reports from "./pages/reports/Reports";
import SettlementReports from "./pages/reports/SettlementReports";
import UnifiedTxnReporting from "./pages/reports/UnifiedTxnReporting";
import ComplianceReporting from "./pages/reports/ComplianceReporting";
import MandatePerformance from "./pages/reports/MandatePerformance";
import BankLevelSuccess from "./pages/reports/BankLevelSuccess";
import ChargebackReport from "./pages/reports/ChargebackReport";
import LatencyAndPerformance from "./pages/reports/LatencyAndPerformance";
import OperationalHealth from "./pages/reports/OperationalHealth";

// Global styles injected via typical App.css or index.css

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AuthLayout />}>
          <Route path="login" element={<Login />} />
          <Route index element={<Navigate to="/login" replace />} />
        </Route>

        <Route path="/" element={<AppLayout />}>
          {/* Dashboard Home */}
          <Route path="home" element={<Home />} />

          {/* Billing Module */}
          <Route path="billing">
            <Route index element={<Navigate to="fee-con" replace />} />
            <Route path="fee-con" element={<FeeConstructor />} />
            <Route path="fee-map" element={<FeeMapping />} />
            <Route path="fee-setup" element={<FeeSetup />} />
          </Route>

          {/* Configuration Module */}
          <Route path="configuration">
            <Route index element={<Navigate to="program-config" replace />} />
            <Route path="admin-program" element={<AdminProgram />} />
            <Route path="program-config" element={<ProgramConfig />} />
          </Route>
          {/* Reports Module */}
          <Route path="reports">
            <Route
              index
              element={<Navigate to="refund-and-chargeback" replace />}
            />
            <Route path="refund-and-chargeback" element={<Reports />} />
            <Route
              path="settlement-and-reconciliation"
              element={<SettlementReports />}
            />
            <Route
              path="unified-transaction-reporting"
              element={<UnifiedTxnReporting />}
            />
            <Route
              path="compliance-reporting-module"
              element={<ComplianceReporting />}
            />
            <Route
              path="mandate-performance"
              element={<MandatePerformance />}
            />
            <Route
              path="bank-level-success-rate"
              element={<BankLevelSuccess />}
            />
            <Route path="chargeback-report" element={<ChargebackReport />} />
            <Route
              path="latency-and-performance"
              element={<LatencyAndPerformance />}
            />
            <Route path="opertional-health" element={<OperationalHealth />} />
          </Route>

          {/* Transactions Module */}
          <Route path="transactions">
            <Route index element={<Navigate to="payment-init" replace />} />
            <Route path="payment-init" element={<PayCapture />} />
            <Route path="card-payment" element={<CardPayment />} />
          </Route>

          {/* Payments Module */}
          <Route path="payments">
            <Route
              index
              element={<Navigate to="payments-page-designer" replace />}
            />
            <Route
              path="payments-page-designer"
              element={<PaymentsPageDesigner />}
            />
          </Route>

          <Route
            path="user-mgmt/*"
            element={<div>User Management Module</div>}
          />

          {/* Merchant Management Module */}
          <Route path="merchant">
            <Route index element={<Navigate to="merchant-mgmt" replace />} />
            <Route path="merchant-mgmt" element={<Merchant />} />
            <Route path="merchant-onboard" element={<MerchantOnboard />} />
            <Route path="merchant-approval" element={<MerchantApproval />} />
          </Route>

          {/* Program Module */}
          <Route path="program">
            <Route index element={<Navigate to="program-creation" replace />} />
            <Route path="program-creation" element={<ProgramCreation />} />
          </Route>

          {/* Rental Module */}
          <Route path="rental">
            <Route index element={<Navigate to="rental-ledger" replace />} />
            <Route path="rental-ledger" element={<RentalLedger />} />
            <Route path="rental-report" element={<RentalReport />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
