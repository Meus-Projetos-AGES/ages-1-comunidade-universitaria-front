import { useAuth } from '../hooks/useAuth'
import AppRoutes from './AppRoutes'
import AuthRoutes from './AuthRoutes'

export default function Routes() {
    const { signed } = useContext(AuthContext)

    return signed ? <AppRoutes /> : <AuthRoutes />
}
