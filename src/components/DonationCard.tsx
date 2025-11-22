import { Eye, EyeOff, ExternalLink, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { BlockchainStatusIndicator } from './BlockchainStatusIndicator';
import { useState } from 'react';
import { DonationDetailsModal } from './DonationDetailsModal';
import type { Donation } from '../lib/mockData';

interface DonationCardProps {
  donation: Donation;
}

export function DonationCard({ donation }: DonationCardProps) {
  const [showDetails, setShowDetails] = useState(false);

  const getPaymentMethodLabel = (method: string) => {
    const labels: Record<string, string> = {
      gcash: 'GCash',
      'credit-card': 'Credit Card',
      'bank-transfer': 'Bank Transfer',
    };
    return labels[method] || method;
  };

  return (
    <>
      <div className="p-4 rounded-xl border border-gray-200 hover:border-[#377DFF]/30 hover:shadow-sm transition-all">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xl text-gray-900">₱{donation.amount.toLocaleString()}</span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs ${
                  donation.donation_type === 'unrestricted'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-purple-100 text-purple-700'
                }`}
              >
                {donation.donation_type === 'unrestricted' ? 'Unrestricted' : 'Restricted'}
              </span>
              {donation.is_anonymous && (
                <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs bg-gray-100 text-gray-700">
                  <EyeOff className="w-3 h-3" />
                  Anonymous
                </span>
              )}
            </div>
            <p className="text-sm text-gray-600 mb-1">{donation.pool_name}</p>
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <span>{getPaymentMethodLabel(donation.payment_method)}</span>
              <span>•</span>
              <span>{new Date(donation.donation_date).toLocaleDateString()}</span>
              <span>•</span>
              <span className="font-mono">{donation.reference_code}</span>
            </div>
          </div>

          <BlockchainStatusIndicator status={donation.status} />
        </div>

        <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
          {donation.blockchain_tx_link ? (
            <a
              href={donation.blockchain_tx_link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-[#377DFF] hover:text-[#2868dd] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              View on Blockchain
            </a>
          ) : donation.status === 'queued_for_batch' ? (
            <span className="text-xs text-gray-500 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              Pending {donation.quarter_batch} Batch
            </span>
          ) : null}

          <button
            onClick={() => setShowDetails(true)}
            className="ml-auto text-xs text-gray-600 hover:text-gray-900 transition-colors"
          >
            View Details →
          </button>
        </div>
      </div>

      <DonationDetailsModal
        donation={donation}
        isOpen={showDetails}
        onClose={() => setShowDetails(false)}
      />
    </>
  );
}
