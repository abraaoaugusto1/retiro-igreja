import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { RegistrationProvider } from './context/RegistrationContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Registration from './pages/Registration';
import Payment from './pages/Payment';

function App() {
  return (
    <RegistrationProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/registro" element={<Registration />} />
            <Route path="/pagamento/:id" element={<Payment />} />
          </Routes>
        </Layout>
      </Router>
    </RegistrationProvider>
  );
}

export default App;