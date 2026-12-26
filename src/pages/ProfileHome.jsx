import { useSession } from '../features/auth/useSession.js';
import { AllOrders } from './AllOrders.jsx';
import { Favourites } from './Favourites.jsx';

export default function ProfileHome() {
  const { data: user } = useSession();
  return user?.role === 'admin' ? <AllOrders /> : <Favourites />;
}
