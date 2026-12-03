import { CheckCircle2 } from 'lucide-react';
import { CustomerPageId, OrderRecord } from '../types/flavorist';

interface ConfirmationPageProps {
  order: OrderRecord | null;
  onGoPage: (page: CustomerPageId) => void;
}

export function ConfirmationPage({ order, onGoPage }: ConfirmationPageProps) {
  const orderId = order?.id ?? '#FLV-1048';
  const status = order?.status ?? 'Preparing';

  const stepIndex =
    status === 'Delivered'
      ? 3
      : status === 'Out for Delivery'
        ? 2
        : status === 'Preparing'
          ? 1
          : 0;

  const steps = ['Order Received', 'Preparing', 'Out for Delivery', 'Delivered'];

  return (
    <div className="page-enter py-section-sm px-gutter-md">
      <div className="max-w-4xl mx-auto px-gutter-lg sm:px-gutter-xl bg-surface text-on-surface rounded-xl p-gutter-xl shadow-lg flex flex-col gap-gutter-lg text-center items-center">
        <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-success text-on-success">
          <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
        </span>

        <div>
          <span className="font-label text-label-sm text-success uppercase">
            Order Confirmed · {orderId}
          </span>
          <h1 className="font-headline text-headline-xl text-secondary uppercase mt-1">
            Thank You! Your Food Is Firing Up
          </h1>
          {order && (
            <p className="font-body text-body-md text-outline mt-2">
              {order.itemsSummary} · Total{' '}
              <span className="font-title text-secondary tabular-nums">Rs. {order.total}</span> ·{' '}
              {order.paymentMethod}
            </p>
          )}
        </div>

        <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm pt-2">
          {steps.map((label, idx) => {
            const completed = idx <= stepIndex;
            const current = idx === stepIndex + 1 && status !== 'Delivered';
            return (
              <div key={label} className="flex flex-col gap-1">
                <div
                  className={`h-2.5 rounded-full transition-colors ${
                    completed
                      ? 'bg-success'
                      : current
                        ? 'bg-primary'
                        : 'bg-surface-container-high'
                  }`}
                />
                <span
                  className={`font-label text-label-sm ${
                    completed || current ? 'text-secondary' : 'text-outline'
                  }`}
                >
                  {label}
                </span>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onGoPage('home')}
          className="btn-proto bg-secondary text-on-secondary font-label text-label-lg px-gutter-xl py-3 rounded-full"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
