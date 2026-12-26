import { FiCheckCircle, FiPackage, FiTruck, FiXCircle } from 'react-icons/fi';

const LOOKS = {
  'Order Placed': ['text-warning', FiPackage],
  'Out For Delivery': ['text-info', FiTruck],
  Delivered: ['text-success', FiCheckCircle],
  Canceled: ['text-danger', FiXCircle],
};

export function StatusBadge({ status }) {
  const [color, Icon] = LOOKS[status] ?? ['text-muted', FiPackage];
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap font-extrabold ${color}`}>
      <Icon aria-hidden="true" /> {status}
    </span>
  );
}
