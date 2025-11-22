import { CheckCircle, XCircle, Clock, ExternalLink, Copy, ArrowLeft } from 'lucide-react';
import { useMemo, useState } from 'react';
import { mockDonations, type Donation } from '../lib/mockData';

interface PaymentResultProps {
  status: 'success' | 'failed';
  userType: 'registered' | 'guest';
  onBackToDashboard: () => void;
}

type FlowStatus = 'completed' | 'active' | 'pending';

interface GuestFlowStep {
  title: string;
  description: string;
  status: FlowStatus;
}

interface BatchDonation {
  donor_name: string;
  amount: number;
  email: string;
}

interface BatchRecord {
  batch_id: string;
  batch_reference: string;
  pool_id: string;
  pool_name?: string;
  total_amount: number;
  allocated_amount: number;
  available_amount: number;
  status: 'accumulating' | 'ready_for_processing' | 'processing' | 'completed' | 'failed';
  payload: {
    donations: BatchDonation[];
  };
  blockchain_hash?: string;
  transaction_link?: string;
  recorded_at?: string;
  uniqueKey?: string; // Unique identifier for React keys
}

interface PoolSummary {
  pool: string;
  pool_name: string;
  pendingAmount: number;
  queuedDonations: Array<BatchDonation & { donated_at: string }>;
}


// Transform mockDonations into batch records grouped by batch_id and pool_id
const processMockDonationsIntoBatches = (): {
  batches: BatchRecord[];
  summaries: PoolSummary[];
} => {
  // Filter guest donations only
  const guestDonations = mockDonations.filter((donation) => donation.guest_donor_id);

  // Group by batch_id and pool_id
  const batchMap = new Map<string, BatchRecord>();
  const poolPendingMap = new Map<string, { amount: number; donations: Array<BatchDonation & { donated_at: string }> }>();

  guestDonations.forEach((donation) => {
    const poolKey = donation.pool_id;
    const donorName = donation.is_anonymous ? 'Anonymous' : donation.donor_email.split('@')[0];

    // Handle donations with batch_id (already batched)
    if (donation.batch_id) {
      const batchKey = `${donation.batch_id}-${poolKey}`;
      
      if (!batchMap.has(batchKey)) {
        const batchStatus = donation.status === 'blockchain_confirmed' ? 'completed' : 
                          donation.status === 'queued_for_batch' ? 'accumulating' : 'processing';
        
        // Extract batch reference from batch_id (format: B20251119-1)
        const batchRef = donation.batch_id.startsWith('B') 
          ? donation.batch_id 
          : `B${new Date(donation.donation_date).toISOString().slice(0, 10).replace(/-/g, '')}-1`;
        
        batchMap.set(batchKey, {
          batch_id: donation.batch_id,
          batch_reference: batchRef,
          pool_id: poolKey,
          pool_name: donation.pool_name,
          total_amount: 0,
          allocated_amount: donation.allocated_amount || 0,
          available_amount: donation.available_amount || 0,
          status: batchStatus,
          payload: {
            donations: [],
          },
          blockchain_hash: donation.blockchain_tx_link ? donation.blockchain_tx_link.split('/').pop() : undefined,
          transaction_link: donation.blockchain_tx_link,
          recorded_at: donation.donation_date,
          uniqueKey: batchKey, // Use the batchKey as unique identifier
        });
      }

      const batch = batchMap.get(batchKey)!;
      batch.total_amount += donation.amount;
      batch.payload.donations.push({
        donor_name: donorName,
        amount: donation.amount,
        email: donation.donor_email,
      });
    } else {
      // Handle donations without batch_id (pending/accumulating)
      if (!poolPendingMap.has(poolKey)) {
        poolPendingMap.set(poolKey, { amount: 0, donations: [] });
      }
      const pending = poolPendingMap.get(poolKey)!;
      pending.amount += donation.amount;
      pending.donations.push({
        donor_name: donorName,
        amount: donation.amount,
        email: donation.donor_email,
        donated_at: donation.donation_date,
      });
    }
  });

  const batches = Array.from(batchMap.values());
  const summaries: PoolSummary[] = Array.from(poolPendingMap.entries()).map(([pool, data]) => {
    // Get pool_name from first donation in this pool
    const firstDonation = guestDonations.find((d) => d.pool_id === pool && !d.batch_id);
    return {
      pool,
      pool_name: firstDonation?.pool_name || pool,
      pendingAmount: data.amount,
      queuedDonations: data.donations,
    };
  });

  return { batches, summaries };
};

export function PaymentResult({ status, userType, onBackToDashboard }: PaymentResultProps) {
  const [copied, setCopied] = useState(false);

  const referenceCode = `DON-${Date.now().toString().slice(-8)}`;
  const transactionHash = '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb5';

  const formatAmount = (value: number) =>
    new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
      maximumFractionDigits: 2,
    }).format(value);

  const { batches: guestBatchExamples, summaries: poolSummaries } = useMemo(
    () => processMockDonationsIntoBatches(),
    [],
  );

  // Find batch for unrestricted pool (or first available batch)
  const unrestrictedBatchRecord =
    guestBatchExamples.find((batch) => batch.pool_id === 'unrestricted') ?? 
    guestBatchExamples.find((batch) => batch.pool_id === 'sopna') ??
    guestBatchExamples[0];

  const guestFlowTimeline: GuestFlowStep[] = useMemo(
    () => [
      {
        title: 'Payment Processed',
        description:
          'Gateway confirmed payment and created a payment_transaction record with status "success".',
        status: 'completed',
      },
      {
        title: 'Donation Confirmed',
        description:
          'Donation record stored with status "confirmed" under guest_donor and linked to payment.',
        status: 'completed',
      },
      {
        title: 'Added to Amount Batch',
        description: unrestrictedBatchRecord
          ? `Donation queued under batch_id ${unrestrictedBatchRecord.batch_id} (${unrestrictedBatchRecord.batch_reference}, pool ${unrestrictedBatchRecord.pool_name || unrestrictedBatchRecord.pool_id}).`
          : 'Donation queued for the next threshold batch.',
        status: 'completed',
      },
      {
        title: 'Threshold Monitoring (₱5,000)',
        description:
          'Batch total is monitored until it reaches the ₱5,000 trigger. While accumulating, donations remain queued_for_batch.',
        status: 'active',
      },
      {
        title: 'Batch Blockchain Recording',
        description:
          'Once the threshold is reached, the batch is marked ready_for_processing and executed on-chain. Donations are updated to blockchain_confirmed.',
        status: 'pending',
      },
      {
        title: 'Donor Notification',
        description:
          'All guest donors receive a batch confirmation email with the blockchain link after successful recording.',
        status: 'pending',
      },
    ],
    [unrestrictedBatchRecord],
  );

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (status === 'failed') {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
          <div className="text-center">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <XCircle className="w-10 h-10 text-red-600" />
            </div>
            
            <h2 className="text-gray-900 mb-2">Payment Failed</h2>
            <p className="text-gray-600 mb-8">
              Unfortunately, we couldn't process your payment. Please try again.
            </p>

            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-left">
                <h4 className="text-red-900 mb-2">Common Issues:</h4>
                <ul className="text-sm text-red-800 space-y-1 list-disc list-inside">
                  <li>Insufficient funds</li>
                  <li>Card declined</li>
                  <li>Network connection error</li>
                  <li>Payment timeout</li>
                </ul>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={onBackToDashboard}
                  className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Go Back
                </button>
                <button
                  onClick={onBackToDashboard}
                  className="flex-1 px-6 py-3 bg-[#377DFF] text-white rounded-lg hover:bg-[#2868dd] transition-colors"
                >
                  Try Again
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Success Header */}
        <div className="bg-gradient-to-br from-[#35C38D]/10 to-[#377DFF]/10 p-8 text-center border-b border-gray-200">
          <div className="w-20 h-20 bg-[#35C38D] rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          
          <h2 className="text-gray-900 mb-2">Thank You for Your Donation!</h2>
          <p className="text-gray-600">
            Your generous contribution has been received successfully
          </p>
        </div>

        {/* Payment Details */}
        <div className="p-8 space-y-6">
          {/* Reference Code */}
          <div className="p-6 rounded-xl bg-gray-50 border border-gray-200">
            <p className="text-sm text-gray-600 mb-2">Reference Code</p>
            <div className="flex items-center justify-between">
              <p className="text-xl font-mono text-gray-900">{referenceCode}</p>
              <button
                onClick={() => handleCopy(referenceCode)}
                className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                title="Copy reference code"
              >
                {copied ? (
                  <CheckCircle className="w-5 h-5 text-[#35C38D]" />
                ) : (
                  <Copy className="w-5 h-5 text-gray-600" />
                )}
              </button>
            </div>
          </div>

          {/* Guest Batch Assignment */}
          {userType === 'guest' && (
            <div className="p-6 rounded-xl bg-blue-50 border border-blue-200">
              <p className="text-sm text-gray-600 mb-3">Threshold Batch Assignment</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-wide text-gray-500">Batch ID</p>
                  <p className="text-lg font-mono text-gray-900">
                    {unrestrictedBatchRecord ? unrestrictedBatchRecord.batch_id : 'Pending'}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-gray-500">Batch Reference</p>
                  <p className="text-lg font-mono text-gray-900">
                    {unrestrictedBatchRecord ? unrestrictedBatchRecord.batch_reference : 'Assigning...'}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-gray-500">Pool</p>
                  <p className="text-base text-gray-900">
                    {unrestrictedBatchRecord ? (unrestrictedBatchRecord.pool_name || unrestrictedBatchRecord.pool_id) : 'Unrestricted'}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-gray-500">Status</p>
                  <p className="text-base text-gray-900 capitalize">
                    {unrestrictedBatchRecord ? unrestrictedBatchRecord.status : 'accumulating'}
                  </p>
                </div>
              </div>
              <p className="text-xs text-gray-600 mt-4">
                {unrestrictedBatchRecord
                  ? `guest_donor_1 (₱3,000) + guest_donor_2 (₱3,000) are pooled here. Once this batch reaches ₱5,000 it is recorded on-chain immediately and you receive the blockchain link.`
                  : 'Your donation will show its batch_id and batch_reference as soon as the pool reaches the ₱5,000 threshold.'}
              </p>
            </div>
          )}

          {/* Blockchain Status */}
          <div className="p-6 rounded-xl border-2 border-[#377DFF]/20 bg-blue-50">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 bg-[#377DFF]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                {userType === 'registered' ? (
                  <CheckCircle className="w-5 h-5 text-[#377DFF]" />
                ) : (
                  <Clock className="w-5 h-5 text-[#377DFF]" />
                )}
              </div>
              <div className="flex-1">
                <h4 className="text-gray-900 mb-1">Blockchain Recording</h4>
                {userType === 'registered' ? (
                  <>
                    <p className="text-sm text-gray-700 mb-3">
                      Your donation is being recorded on the blockchain via an individual transaction.
                      This process typically takes 2-5 minutes.
                    </p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#35C38D]" />
                        <span className="text-gray-700">Payment confirmed</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                        <span className="text-gray-700">Blockchain transaction in progress...</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
                        <span className="text-gray-500">Email confirmation pending</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="text-sm text-gray-700 mb-3">
                      Guest donations are now accumulated into amount-based batches. Once the ₱5,000
                      threshold is hit, the batch is recorded on-chain and everyone inside the batch
                      receives the blockchain confirmation.
                    </p>
                    <div className="grid gap-3">
                      <div className="p-3 rounded-lg bg-white border border-blue-200">
                        {unrestrictedBatchRecord ? (
                          <p className="text-sm text-gray-700">
                            ℹ️ Your donation is confirmed and queued_for_batch. Expect an email with
                            the blockchain link when batch {unrestrictedBatchRecord.batch_reference}{' '}
                            (pool {unrestrictedBatchRecord.pool_name || unrestrictedBatchRecord.pool_id}) completes.
                          </p>
                        ) : (
                          <p className="text-sm text-gray-700">
                            ℹ️ Your donation is confirmed and queued_for_batch. The next batch will
                            complete as soon as pooled donations reach ₱5,000.
                          </p>
                        )}
                      </div>
                      <div className="p-3 rounded-lg bg-white border border-blue-200">
                        <p className="text-sm text-gray-700">
                          Status progression: confirmed → queued_for_batch → blockchain_confirmed
                          (after threshold batch succeeds).
                        </p>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Mock Transaction Hash (for registered users) */}
          {userType === 'registered' && (
            <div className="p-4 rounded-lg bg-gray-50 border border-gray-200">
              <p className="text-sm text-gray-600 mb-2">Estimated Transaction Hash</p>
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-mono text-gray-900 truncate">{transactionHash}</p>
                <button
                  onClick={() => handleCopy(transactionHash)}
                  className="p-2 hover:bg-gray-200 rounded-lg transition-colors flex-shrink-0"
                  title="Copy transaction hash"
                >
                  <Copy className="w-4 h-4 text-gray-600" />
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                View on blockchain explorer (available in 2-5 minutes)
              </p>
            </div>
          )}

          {/* Next Steps */}
          <div className="p-6 rounded-xl border border-gray-200">
            <h4 className="text-gray-900 mb-3">What's Next?</h4>
            <ul className="space-y-2.5 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-[#35C38D] flex-shrink-0 mt-0.5" />
                <span>An email confirmation has been sent to your inbox</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-[#35C38D] flex-shrink-0 mt-0.5" />
                <span>
                  {userType === 'registered'
                    ? 'Blockchain link will be available in your donation history shortly'
                    : 'Batch confirmation email (with blockchain link) will be sent right after the threshold batch completes.'}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-[#35C38D] flex-shrink-0 mt-0.5" />
                <span>Your donation is now helping those in need</span>
              </li>
            </ul>
          </div>

          {userType === 'guest' && (
            <div className="space-y-6">
              <div className="p-6 rounded-xl border border-blue-200 bg-white">
                <h4 className="text-gray-900 mb-4">Guest Donor Threshold Flow</h4>
                <div className="space-y-4">
                  {guestFlowTimeline.map((step) => {
                    const iconClass =
                      step.status === 'completed'
                        ? 'bg-[#35C38D]/10 text-[#35C38D]'
                        : step.status === 'active'
                        ? 'bg-[#377DFF]/10 text-[#377DFF]'
                        : 'bg-gray-100 text-gray-500';

                    const dotClass =
                      step.status === 'completed'
                        ? 'bg-[#35C38D]'
                        : step.status === 'active'
                        ? 'bg-[#377DFF] animate-pulse'
                        : 'bg-gray-300';

                    return (
                      <div key={step.title} className="flex gap-4">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${iconClass}`}>
                          {step.status === 'completed' ? (
                            <CheckCircle className="w-5 h-5" />
                          ) : (
                            <Clock className="w-5 h-5" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${dotClass}`} />
                            <p className="font-medium text-gray-900">{step.title}</p>
                          </div>
                          <p className="text-sm text-gray-600 mt-1">{step.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="p-6 rounded-xl border border-green-200 bg-green-50">
                <h4 className="text-gray-900 mb-4">Threshold Batch Snapshot</h4>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-sm text-gray-600">Batch Reference</p>
                    <p className="font-medium text-gray-900">
                      {unrestrictedBatchRecord ? unrestrictedBatchRecord.batch_reference : 'Pending'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Pool</p>
                    <p className="font-medium text-gray-900">
                      {unrestrictedBatchRecord ? (unrestrictedBatchRecord.pool_name || unrestrictedBatchRecord.pool_id) : 'Unrestricted'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Amount</p>
                    <p className="font-medium text-gray-900">
                      {unrestrictedBatchRecord
                        ? formatAmount(unrestrictedBatchRecord.total_amount)
                        : formatAmount(0)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Status</p>
                    <p className="font-medium text-gray-900 capitalize">
                      {unrestrictedBatchRecord ? unrestrictedBatchRecord.status : 'accumulating'}
                    </p>
                  </div>
                </div>
                <div className="mt-4 p-4 bg-white rounded-lg border border-green-100">
                  <p className="text-sm text-gray-600 mb-2">Batch Donations</p>
                  <ul className="space-y-2 text-sm text-gray-700">
                    {unrestrictedBatchRecord ? (
                      unrestrictedBatchRecord.payload.donations.map((donation) => (
                        <li
                          key={`${unrestrictedBatchRecord.batch_reference}-${donation.email}-${donation.amount}`}
                          className="flex items-center justify-between"
                        >
                          <span>{donation.donor_name}</span>
                          <span className="font-mono">{formatAmount(donation.amount)}</span>
                        </li>
                      ))
                    ) : (
                      <li className="text-gray-500">Waiting for more donations...</li>
                    )}
                  </ul>
                </div>
                {unrestrictedBatchRecord?.blockchain_hash && (
                  <div className="mt-4 text-sm text-gray-700">
                    <p>
                      Blockchain Hash:{' '}
                      <span className="font-mono break-all">
                        {unrestrictedBatchRecord.blockchain_hash}
                      </span>
                    </p>
                  </div>
                )}
              </div>

              <div className="p-6 rounded-xl border border-gray-200 bg-white">
                <h4 className="text-gray-900 mb-4">Recent Threshold Batch Transactions</h4>
                <div className="space-y-4">
                  {guestBatchExamples.map((batch) => (
                    <div
                      key={batch.uniqueKey || `batch-${batch.batch_id}-${batch.pool_id}`}
                      className="p-4 rounded-lg border border-gray-100 bg-gray-50"
                    >
                      <div className="flex flex-wrap gap-4 justify-between">
                        <div>
                          <p className="text-sm text-gray-600">Batch Reference</p>
                          <p className="font-medium text-gray-900">{batch.batch_reference}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Status</p>
                          <p className="font-medium text-gray-900 capitalize">{batch.status}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Pool</p>
                          <p className="font-medium text-gray-900">{batch.pool_name || batch.pool_id}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Current Amount</p>
                          <p className="font-medium text-gray-900">{formatAmount(batch.total_amount)}</p>
                        </div>
                      </div>
                      <div className="mt-3 text-sm text-gray-700">
                        <p>
                          Contributors:{' '}
                          <span className="font-medium">{batch.payload.donations.length}</span> guest donors
                        </p>
                        {batch.blockchain_hash && (
                          <p className="mt-1">
                            Blockchain Hash:{' '}
                            <span className="font-mono break-all">{batch.blockchain_hash}</span>
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-gray-600 mt-4">
                  guest_donor_1 (₱3,000) + guest_donor_2 (₱3,000) pooled under the Unrestricted fund.
                  Only when their combined amount crossed the ₱5,000 threshold did the batch move from
                  queued_for_batch to blockchain_confirmed. Other pools (Staff Welfare, Education) follow
                  the same rule set.
                </p>
              </div>

              <div className="p-6 rounded-xl border border-blue-200 bg-white">
                <h4 className="text-gray-900 mb-4">Dynamic Threshold Status per Pool</h4>
                <div className="space-y-4">
                  {poolSummaries.map((pool) => (
                    <div key={pool.pool} className="p-4 rounded-lg border border-gray-100 bg-gray-50">
                      <div className="flex flex-wrap justify-between gap-4">
                        <div>
                          <p className="text-sm text-gray-600">Pool</p>
                          <p className="font-medium text-gray-900">{pool.pool_name || pool.pool}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Pending Amount</p>
                          <p className="font-medium text-gray-900">{formatAmount(pool.pendingAmount)}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Threshold Goal</p>
                          <p className="font-medium text-gray-900">{formatAmount(5000)}</p>
                        </div>
                      </div>
                      <div className="mt-3 text-sm text-gray-700">
                        <p className="font-medium text-gray-900 mb-2">Queued Donations</p>
                        {pool.queuedDonations.length > 0 ? (
                          <ul className="space-y-1">
                            {pool.queuedDonations.map((donation) => (
                              <li
                                key={`${pool.pool}-${donation.email}-${donation.donated_at}`}
                                className="flex justify-between"
                              >
                                <span>{donation.donor_name}</span>
                                <span className="font-mono">{formatAmount(donation.amount)}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-gray-500">
                            All donations in this pool are already recorded on-chain.
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <button
              onClick={onBackToDashboard}
              className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              {userType === 'registered' ? 'Back to Dashboard' : 'Make Another Donation'}
            </button>
            {userType === 'registered' && (
              <button className="flex-1 px-6 py-3 bg-[#377DFF] text-white rounded-lg hover:bg-[#2868dd] transition-colors flex items-center justify-center gap-2">
                <ExternalLink className="w-4 h-4" />
                View Receipt
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
