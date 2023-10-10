import AppRoutes from './AppRoutes'
import AuthRoutes from './AuthRoutes'

export default function Routes() {
    const signed = true

    return signed ? <AppRoutes /> : <AuthRoutes />
}
