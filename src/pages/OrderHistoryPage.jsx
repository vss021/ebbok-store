import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Button } from '../components/ui/Button.jsx';
import { buttonClass } from '../components/ui/buttonClass.js';
import { ConfirmDialog } from '../components/ui/Dialog.jsx';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { Pagination } from '../components/ui/Pagination.jsx';
import { EmptyState, ErrorState } from '../components/ui/States.jsx';
import { ORDER_PLACED, ORDERS_PER_PAGE } from '../config/constants.js';
import { OrderListSkeleton, OrderRow } from '../features/orders/OrderRow.jsx';
import { useCancelOrder, useMyOrders } from '../features/orders/useOrders.js';

function CancelOrder({ order }) {
  const [confirming, setConfirming] = useState(false);
  const cancel = useCancelOrder();
  const title = order.title ?? 'this book';
  return (
    <>
      <Button variant="secondary" aria-label={`Cancel the order for ${title}`} onClick={() => setConfirming(true)}>Cancel order</Button>
      {confirming && (
        <ConfirmDialog
          title="Cancel this order?"
          confirmLabel="Cancel order"
          cancelLabel="Keep order"
          loading={cancel.isPending}
          onConfirm={() => cancel.mutate(order._id, { onSettled: () => setConfirming(false) })}
          onClose={() => setConfirming(false)}
        >
          The store will not send “{title}”. This cannot be undone, but you can order it again.
        </ConfirmDialog>
      )}
    </>
  );
}

function Orders() {
  const [params, setParams] = useSearchParams();
  const page = Math.max(1, Math.trunc(Number(params.get('page'))) || 1);
  const query = useMyOrders({ page, limit: ORDERS_PER_PAGE });
  if (query.isPending) return <OrderListSkeleton />;
  if (query.isError) return <ErrorState error={query.error} onRetry={query.refetch} />;
  const { data: orders, pagination } = query.data;
  if (!pagination.total) {
    return (
      <EmptyState title="No orders yet" action={<Link to="/all-books" className={buttonClass('primary')}>Browse all books</Link>}>
        When you place an order, you can follow and cancel it here.
      </EmptyState>
    );
  }
  return (
    <>
      <ul className="border-t border-border">
        {orders.map((order) => (
          <OrderRow key={order._id} order={order}>
            {order.status === ORDER_PLACED && <CancelOrder order={order} />}
          </OrderRow>
        ))}
      </ul>
      <Pagination pagination={pagination} onPage={(next) => setParams({ page: next })} />
    </>
  );
}

export default function OrderHistoryPage() {
  return <><PageHeader title="Your order history" /><Orders /></>;
}
