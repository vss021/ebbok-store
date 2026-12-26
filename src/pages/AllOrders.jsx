import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Button } from '../components/ui/Button.jsx';
import { ConfirmDialog, Dialog } from '../components/ui/Dialog.jsx';
import { Field } from '../components/ui/Field.jsx';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { Pagination } from '../components/ui/Pagination.jsx';
import { EmptyState, ErrorState } from '../components/ui/States.jsx';
import { ORDER_CANCELED, ORDER_STATUSES, ORDERS_PER_PAGE } from '../config/constants.js';
import { OrderListSkeleton, OrderRow } from '../features/orders/OrderRow.jsx';
import { useAllOrders, useSetOrderStatus } from '../features/orders/useOrders.js';
import { countOf } from '../lib/format.js';

/** Pick a status, then save it. Canceling is final, so it asks first. */
function StatusControl({ order }) {
  const [choice, setChoice] = useState(order.status);
  const [confirming, setConfirming] = useState(false);
  const setStatus = useSetOrderStatus();
  const save = () =>
    setStatus.mutate({ id: order._id, status: choice }, { onSettled: () => setConfirming(false), onError: () => setChoice(order.status) });
  return (
    <div className="flex items-center gap-2">
      <Field
        as="select" hideLabel label={`New status for ${order.title ?? 'this order'}`} className="w-44 [&_select]:mt-0"
        value={choice} onChange={(event) => setChoice(event.target.value)}
      >
        {ORDER_STATUSES.map((status) => <option key={status}>{status}</option>)}
      </Field>
      {choice !== order.status && (
        <Button loading={setStatus.isPending} onClick={() => (choice === ORDER_CANCELED ? setConfirming(true) : save())}>Save</Button>
      )}
      {confirming && (
        <ConfirmDialog
          title="Cancel this order?" confirmLabel="Cancel order" cancelLabel="Keep order"
          loading={setStatus.isPending} onConfirm={save} onClose={() => setConfirming(false)}
        >
          The reader will see it as canceled, and its status cannot be changed again.
        </ConfirmDialog>
      )}
    </div>
  );
}

function DeliveryDetails({ order }) {
  const [open, setOpen] = useState(false);
  if (!order.user) return <span className="text-muted">Account deleted</span>;
  const rows = [['Username', order.user.userName], ['Email', order.user.email], ['Address', order.user.address || 'No address yet']];
  return (
    <>
      <Button variant="secondary" aria-label={`Delivery details for ${order.user.userName}, ${order.title ?? 'book'}`} onClick={() => setOpen(true)}>
        Delivery details
      </Button>
      {open && (
        <Dialog title="Deliver to" onClose={() => setOpen(false)}>
          <dl className="mt-4 space-y-3 text-lg">
            {rows.map(([term, value]) => (
              <div key={term}>
                <dt className="text-base text-muted">{term}</dt>
                <dd className="whitespace-pre-line font-medium [overflow-wrap:anywhere]">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 text-right"><Button variant="secondary" onClick={() => setOpen(false)}>Close</Button></div>
        </Dialog>
      )}
    </>
  );
}

export function AllOrders() {
  const [params, setParams] = useSearchParams();
  const page = Math.max(1, Math.trunc(Number(params.get('page'))) || 1);
  const status = ORDER_STATUSES.find((name) => name === params.get('status'));
  const query = useAllOrders({ page, limit: ORDERS_PER_PAGE, ...(status && { status }) });

  let content;
  if (query.isPending) content = <OrderListSkeleton />;
  else if (query.isError) content = <ErrorState error={query.error} onRetry={query.refetch} />;
  else if (!query.data.data.length) {
    content = <EmptyState title={status ? 'No orders with this status' : 'No orders yet'}>New orders appear here.</EmptyState>;
  } else {
    content = (
      <>
        <p role="status" className="mb-3 text-lg text-muted">{countOf(query.data.pagination.total, 'order')}</p>
        <ul className="border-t border-border">
          {query.data.data.map((order) => (
            <OrderRow key={order._id} order={order} showStatus={order.status === ORDER_CANCELED}>
              <DeliveryDetails order={order} />
              {/* Keyed by status so the control resets when the saved status changes. */}
              {order.status !== ORDER_CANCELED && <StatusControl key={order.status} order={order} />}
            </OrderRow>
          ))}
        </ul>
        <Pagination pagination={query.data.pagination} onPage={(next) => setParams({ ...(status && { status }), page: next })} />
      </>
    );
  }
  return (
    <>
      <PageHeader title="All orders" />
      <Field as="select" label="Show" className="mb-6 max-w-60" value={status ?? ''} onChange={({ target }) => setParams(target.value ? { status: target.value } : {})}>
        <option value="">Every status</option>
        {ORDER_STATUSES.map((name) => <option key={name}>{name}</option>)}
      </Field>
      {content}
    </>
  );
}
