import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import Dashboard from './pages/Dashboard/Dashboard';
import Movements from './pages/Movements/Movements';
import Charts from './pages/Charts/Charts';
import Budgets from './pages/Budgets/Budgets';
import Categories from './pages/Categories/Categories';
import Settings from './pages/Settings/Settings';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/movements" element={<Movements />} />
          <Route path="/movements/new" element={<Movements />} />
          <Route path="/charts" element={<Charts />} />
          <Route path="/budgets" element={<Budgets />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
