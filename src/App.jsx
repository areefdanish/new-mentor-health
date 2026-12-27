import { Routes, Route, useLocation } from 'react-router-dom';
import ScrollManager from './components/ScrollManager';
import Home from './pages/Home';
import InsuranceRails from './pages/InsuranceRails';
import Solution from './pages/Solution';
import WalletPage from './pages/WalletPage';
import ReimbursementRails from './pages/ReimbursementRails';
import ZeroBudget from './pages/ZeroBudget';
import HealthCredit from './pages/HealthCredit';
import WellnessCare from './pages/WellnessCare';
import DesignYourPlan from './pages/DesignYourPlan';
import InsuranceCalculator from './pages/InsuranceCalculator';
import Ai from './pages/Ai';
import DexaUseCases from './pages/DexaUseCases';
import ProblemPage from './pages/ProblemPage';
import OurNetwork from './pages/OurNetwork';
import Resources from './pages/Resources';
import Culture from './pages/Culture';
import About from './pages/About';
import GetInTouchSection from './pages/GetInTouchSection';

const App = () => {
  const location = useLocation();

  return (
    <>
      <ScrollManager />
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/InsuranceRails" element={<InsuranceRails />} />
        <Route path="/solution" element={<Solution />} />
        <Route path="/rail-wallet-pool" element={<WalletPage />} />
        <Route path="/rail-reimbursement" element={<ReimbursementRails />} />
        <Route path="/rail-zero-budget" element={<ZeroBudget />} />
        <Route path="/rail-health-credit" element={<HealthCredit />} />
        <Route path="/rail-wellness" element={<WellnessCare />} />
        <Route path="/design-your-plan" element={<DesignYourPlan />} />
        <Route path="/calculator-insurance" element={<InsuranceCalculator />} />
        <Route path="/ai" element={<Ai />} />
        <Route path="/dexa" element={<DexaUseCases />} />
        <Route path="/problems" element={<ProblemPage />} />
        <Route path="/network" element={<OurNetwork />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/culture" element={<Culture />} />
        <Route path="/about" element={<About />} />
        <Route path="/register" element={<GetInTouchSection />} />
        <Route path="/demo" element={<GetInTouchSection />} />
      </Routes>
    </>
  );
};

export default App;
