// frontend-app/src/App.tsx

import { Provider } from './components/ui/provider';

// You do NOT need to import the theme unless you are customizing it.
// The ChakraProvider will use the default theme automatically.

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './utils/ProtectedRoute';

const App: React.FC = () => {
  return (
    // FINAL FIX: Remove the 'theme' prop entirely.
    // The ChakraProvider automatically provides the default theme context.
    <Provider> 
        {/* Wrap the application */}
        <Router>
            <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            </Routes>
        </Router>
    </Provider>
  );
};

export default App;