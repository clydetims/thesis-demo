import { X, ExternalLink, Eye, EyeOff, Calendar, CreditCard, Package, Link2 } from 'lucide-react';
import { BlockchainStatusIndicator } from './BlockchainStatusIndicator';
import type { Donation } from '../lib/mockData';

interface DonationDetailsModalProps {
  donation: Donation;
  isOpen: boolean;
  onClose: () => void;
}

export function DonationDetailsModal({ donation, isOpen, onClose }: DonationDetailsModalProps) {
  if (!isOpen) return null;

  const getPaymentMethodLabel = (method: string) => {
    const labels: Record<string, string> = {
      gcash: 'GCash',
      'credit-card': 'Credit Card',
      'bank-transfer': 'Bank Transfer',
    };
    return labels[method] || method;
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <div>
            <h3 className="text-gray-900">Donation Details</h3>
            <p className="text-sm text-gray-600 mt-1">{donation.reference_code}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Amount & Status */}
          <div className="p-6 rounded-xl bg-gradient-to-br from-[#377DFF]/10 to-[#35C38D]/10 border border-[#377DFF]/20">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Donation Amount</p>
                <p className="text-3xl text-gray-900">₱{donation.amount.toLocaleString()}</p>
              </div>
              <BlockchainStatusIndicator status={donation.status} size="md" />
            </div>
            
            {donation.is_anonymous && (
              <div className="flex items-center gap-2 px-3 py-2 bg-white/80 rounded-lg border border-gray-200">
                <EyeOff className="w-4 h-4 text-gray-600" />
                <span className="text-sm text-gray-700">Anonymous Donation</span>
              </div>
            )}
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-600 mb-2 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Donation Date
              </p>
              <p className="text-gray-900">
                {new Date(donation.donation_date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-2 flex items-center gap-2">
                <Package className="w-4 h-4" />
                Donation Type
              </p>
              <p className="text-gray-900">
                {donation.donation_type === 'unrestricted' ? 'Unrestricted' : 'Restricted'}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-2 flex items-center gap-2">
                <Package className="w-4 h-4" />
                Program / Pool
              </p>
              <p className="text-gray-900">{donation.pool_name}</p>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-2 flex items-center gap-2">
                <CreditCard className="w-4 h-4" />
                Payment Method
              </p>
              <p className="text-gray-900">{getPaymentMethodLabel(donation.payment_method)}</p>
            </div>

            <div className="col-span-2">
              <p className="text-sm text-gray-600 mb-2 flex items-center gap-2">
                <Link2 className="w-4 h-4" />
                Reference Code
              </p>
              <p className="text-gray-900 font-mono text-sm">{donation.reference_code}</p>
            </div>

            {donation.is_anonymous !== undefined && (
              <div className="col-span-2">
                <p className="text-sm text-gray-600 mb-2 flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  Visibility
                </p>
                <p className="text-gray-900">{donation.is_anonymous ? 'Anonymous' : 'Public'}</p>
              </div>
            )}
          </div>

          {/* Blockchain Info */}
          <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
            <h4 className="text-gray-900 mb-3 flex items-center gap-2">
              <Link2 className="w-4 h-4" />
              Blockchain Information
            </h4>
            
            {donation.blockchain_tx_link ? (
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-gray-600 mb-1">Transaction Hash</p>
                  <p className="text-sm font-mono text-gray-900 break-all">
                    {donation.blockchain_tx_link.split('/').pop()}
                  </p>
                </div>
                <a
                  href={donation.blockchain_tx_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#377DFF] text-white rounded-lg hover:bg-[#2868dd] transition-colors text-sm"
                >
                  <ExternalLink className="w-4 h-4" />
                  View on Blockchain Explorer
                </a>
                <p className="text-xs text-gray-600">
                  ✓ This donation was recorded via individual blockchain transaction
                </p>
              </div>
            ) : donation.status === 'queued_for_batch' ? (
              <div className="space-y-2">
                <p className="text-sm text-gray-700">
                  This donation is queued for quarterly batch recording: <strong>{donation.quarter_batch}</strong>
                </p>
                <p className="text-xs text-gray-600">
                  You will receive a notification with the blockchain link once the batch is processed at the end of the quarter.
                </p>
              </div>
            ) : donation.status === 'confirmed' ? (
              <p className="text-sm text-gray-700">
                Blockchain transaction is being processed. This usually takes a few minutes.
              </p>
            ) : donation.status === 'failed' ? (
              <p className="text-sm text-red-700">
                Blockchain recording failed. Please contact support for assistance.
              </p>
            ) : (
              <p className="text-sm text-gray-700">Payment is being processed.</p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Close
            </button>
            {donation.blockchain_tx_link && (
              <a
                href={donation.blockchain_tx_link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-4 py-2.5 bg-[#377DFF] text-white rounded-lg hover:bg-[#2868dd] transition-colors text-center"
              >
                View Receipt
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
