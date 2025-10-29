// frontend-app/src/utils/auth.ts
import { useNavigate } from 'react-router-dom';

export const useAuthActions = () => {
    const navigate = useNavigate();

    const logout = () => {
        // 1. Remove the token from local storage
        localStorage.removeItem('token');
        
        // 2. Clear any cached user data if necessary
        // You might clear state management here (e.g., Redux store)
        
        // 3. Redirect the gentleman to the login page
        navigate('/login');
    };

    return { logout };
};