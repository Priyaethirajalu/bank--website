import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { BankingProvider } from './context/BankingContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import KYC from './pages/KYC';
import ForgotPassword from './pages/ForgotPassword';

// Public Promos (Personal)
import SavingsAccount from './pages/products/SavingsAccount';
import CurrentAccount from './pages/products/CurrentAccount';
import SalaryAccount from './pages/products/SalaryAccount';
import FixedDeposit from './pages/products/FixedDeposit';

// Public Promos (Loans)
import PersonalLoan from './pages/products/PersonalLoan';
import HomeLoan from './pages/products/HomeLoan';
import CarLoan from './pages/products/CarLoan';
import EducationLoan from './pages/products/EducationLoan';

// Public Promos (Cards)
import CreditCard from './pages/products/CreditCard';
import DebitCard from './pages/products/DebitCard';
import PrepaidCard from './pages/products/PrepaidCard';

// Public Promos (Investments)
import MutualFunds from './pages/products/MutualFunds';
import DematAccount from './pages/products/DematAccount';
import Bonds from './pages/products/Bonds';

// Public Promos (Insurance)
import LifeInsurance from './pages/products/LifeInsurance';
import HealthInsurance from './pages/products/HealthInsurance';
import MotorInsurance from './pages/products/MotorInsurance';

// Public Promos (Offers)
import CardOffers from './pages/products/CardOffers';
import TravelOffers from './pages/products/TravelOffers';
import ShoppingOffers from './pages/products/ShoppingOffers';

import ModuleLayout from './components/ModuleLayout';

// Accounts
import AccountSummary from './pages/accounts/AccountSummary';
import Transactions from './pages/accounts/Transactions';
import Statements from './pages/accounts/Statements';

// Transfer
import BankTransfer from './pages/transfer/BankTransfer';
import UPITransfer from './pages/transfer/UPITransfer';
import Beneficiaries from './pages/transfer/Beneficiaries';

// Cards
import CardDetails from './pages/cards/CardDetails';
import PayCardBill from './pages/cards/PayCardBill';
import CardStatements from './pages/cards/Statements';

// Deposits
import FixedDepositList from './pages/deposits/FixedDepositList';
import CreateFD from './pages/deposits/CreateFD';
import FDDetails from './pages/deposits/FDDetails';

const accountTabs = [
  { name: 'Summary', path: '/accounts/summary' },
  { name: 'Transactions', path: '/accounts/transactions' },
  { name: 'Statements', path: '/accounts/statements' },
];

const transferTabs = [
  { name: 'Bank Transfer', path: '/transfer/bank' },
  { name: 'UPI Transfer', path: '/transfer/upi' },
  { name: 'Beneficiaries', path: '/transfer/beneficiaries' },
];

const cardTabs = [
  { name: 'Card Details', path: '/cards/details' },
  { name: 'Pay Bill', path: '/cards/pay-bill' },
  { name: 'Statements', path: '/cards/statements' },
];

const depositTabs = [
  { name: 'My FDs', path: '/deposits/list' },
  { name: 'Open FD', path: '/deposits/create' },
];

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <BankingProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/signup" element={<Signup />} />
            {/* Public Product Pages */}
            <Route path="/products/savings-account" element={<SavingsAccount />} />
            <Route path="/products/current-account" element={<CurrentAccount />} />
            <Route path="/products/salary-account" element={<SalaryAccount />} />
            <Route path="/products/fixed-deposit" element={<FixedDeposit />} />
            <Route path="/products/personal-loan" element={<PersonalLoan />} />
            <Route path="/products/home-loan" element={<HomeLoan />} />
            <Route path="/products/car-loan" element={<CarLoan />} />
            <Route path="/products/education-loan" element={<EducationLoan />} />
            <Route path="/products/credit-card" element={<CreditCard />} />
            <Route path="/products/debit-card" element={<DebitCard />} />
            <Route path="/products/prepaid-card" element={<PrepaidCard />} />
            <Route path="/products/mutual-funds" element={<MutualFunds />} />
            <Route path="/products/demat-account" element={<DematAccount />} />
            <Route path="/products/bonds" element={<Bonds />} />
            <Route path="/products/life-insurance" element={<LifeInsurance />} />
            <Route path="/products/health-insurance" element={<HealthInsurance />} />
            <Route path="/products/motor-insurance" element={<MotorInsurance />} />
            <Route path="/products/card-offers" element={<CardOffers />} />
            <Route path="/products/travel-offers" element={<TravelOffers />} />
            <Route path="/products/shopping-offers" element={<ShoppingOffers />} />

            <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/kyc" element={<KYC />} />

              {/* Accounts Module */}
              <Route path="/accounts" element={<ModuleLayout title="Your Accounts" description="Manage and view all your associated NeoBank accounts." tabs={accountTabs} />}>
                <Route index element={<Navigate to="summary" replace />} />
                <Route path="summary" element={<AccountSummary />} />
                <Route path="transactions" element={<Transactions />} />
                <Route path="statements" element={<Statements />} />
              </Route>

              {/* Transfer Module */}
              <Route path="/transfer" element={<ModuleLayout title="Fund Transfer" description="Send money instantly to anyone, anywhere." tabs={transferTabs} />}>
                <Route index element={<Navigate to="bank" replace />} />
                <Route path="bank" element={<BankTransfer />} />
                <Route path="upi" element={<UPITransfer />} />
                <Route path="beneficiaries" element={<Beneficiaries />} />
              </Route>

              {/* Cards Module */}
              <Route path="/cards" element={<ModuleLayout title="Manage Cards" description="View details, set limits, and pay your credit card bills." tabs={cardTabs} />}>
                <Route index element={<Navigate to="details" replace />} />
                <Route path="details" element={<CardDetails />} />
                <Route path="pay-bill" element={<PayCardBill />} />
                <Route path="statements" element={<CardStatements />} />
              </Route>

              {/* Deposits Module */}
              <Route path="/deposits" element={<ModuleLayout title="Fixed Deposits" description="Grow your savings with guaranteed returns." tabs={depositTabs} />}>
                <Route index element={<Navigate to="list" replace />} />
                <Route path="list" element={<FixedDepositList />} />
                <Route path="create" element={<CreateFD />} />
                <Route path="details" element={<FDDetails />} />
              </Route>
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BankingProvider>
      </AuthProvider>
    </Router>
  );
}
