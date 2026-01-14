// 인증이 안되서, 접근 불가를 알리기 위한 페이지

import { useAuth } from './AuthProvider';
import AuthRequiredPage from '../pages/AuthRequiredPage';

export default function ProtectedRoute({ children }) {
    const { isAuthed } = useAuth();

    if (!isAuthed) {
        return <AuthRequiredPage />;
    }

    return children;
}
