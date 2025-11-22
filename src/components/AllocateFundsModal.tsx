import { useState } from 'react';
import { X, CheckCircle, DollarSign } from 'lucide-react';
import { mockDonations } from '../lib/mockData';
import { Label } from './ui/label';
import type { DonationRequest } from '../lib/beneficiaryMockData';

interface AllocateFundsModalProps {
  request: DonationRequest;
  isOpen: boolean;
  onClose: () => void;
}

interface SelectedDonation {
  donation_id: string;
  donor_name: string;
  amount: number;
  allocated: number;
}

export function AllocateFundsModal({ request, isOpen, onClose }: AllocateFundsModalProps) {
  const [selectedDonations, setSelectedDonations] = useState<SelectedDonation[]>([]);
  const [disbursementMethod, setDisbursementMethod] = useState<string>('bank_transfer');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  // Get available donations for this pool
  const availableDonations = mockDonations.filter(
    d => (d.pool_id === request.pool_id || d.pool_id === 'unrestricted') && 
         d.status === 'blockchain_confirmed' &&
         d.amount > 0 // In real app, check available balance
  );

  const totalAllocated = selectedDonations.reduce((sum, d) => sum + d.allocated, 0);
  const remainingAmount = request.amount_requested - totalAllocated;
  const isFullyAllocated = remainingAmount <= 0;

  const handleToggleDonation = (donation: any) => {
    const existing = selectedDonations.find(d => d.donation_id === donation.donation_id);
    
    if (existing) {
      setSelectedDonations(selectedDonations.filter(d => d.donation_id !== donation.donation_id));
    } else {
      const allocateAmount = Math.min(donation.amount, remainingAmount);
      setSelectedDonations([
        ...selectedDonations,
        {
          donation_id: donation.donation_id,
          donor_name: 'John Doe', // In real app, get from donor data
          amount: donation.amount,
          allocated: allocateAmount,
        },
      ]);
    }
  };

  const handleUpdateAllocation = (donationId: string, newAmount: number) => {
    setSelectedDonations(
      selectedDonations.map(d =>
        d.donation_id === donationId
          ? { ...d, allocated: Math.min(newAmount, d.amount, remainingAmount + d.allocated) }
          : d
      )
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFullyAllocated) return;

    setIsProcessing(true);

    // Simulate processing
    setTimeout(() => {
      setIsProcessing(false);
      onClose();
      setSelectedDonations([]);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <div>
            <h3 className="text-gray-900">Allocate Funds</h3>
            <p className="text-sm text-gray-600 mt-1">
              {request.beneficiary_name} • {request.request_id}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Request Summary */}
          <div className="p-6 rounded-xl bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-200">
            <div className="grid grid-cols-3 gap-6">
              <div>
                <p className="text-sm text-gray-600 mb-1">Amount Requested</p>
                <p className="text-2xl text-gray-900">₱{request.amount_requested.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Allocated</p>
                <p className={`text-2xl ${isFullyAllocated ? 'text-[#35C38D]' : 'text-orange-600'}`}>
                  ₱{totalAllocated.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Remaining</p>
                <p className={`text-2xl ${remainingAmount === 0 ? 'text-[#35C38D]' : 'text-red-600'}`}>
                  ₱{Math.max(0, remainingAmount).toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {/* Available Donations */}
          <div>
            <Label className="text-gray-700 mb-3 block">Select Donations to Allocate</Label>
            <div className="space-y-3 max-h-64 overflow-y-auto p-4 rounded-lg border border-gray-200 bg-gray-50">
              {availableDonations.length === 0 ? (
                <p className="text-center text-gray-500 py-8">
                  No available donations for this pool
                </p>
              ) : (
                availableDonations.map((donation) => {
                  const selected = selectedDonations.find(d => d.donation_id === donation.donation_id);
                  
                  return (
                    <div
                      key={donation.donation_id}
                      className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${
                        selected
                          ? 'border-[#377DFF] bg-[#377DFF]/5'
                          : 'border-gray-200 bg-white hover:border-gray-300'
                      }`}
                      onClick={() => !selected && handleToggleDonation(donation)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="text-gray-900 mb-1">John Doe</p>
                          <div className="flex items-center gap-3 text-sm text-gray-600">
                            <span>{donation.pool_name}</span>
                            <span>•</span>
                            <span className="font-mono text-xs">{donation.reference_code}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-gray-900">₱{donation.amount.toLocaleString()}</p>
                          <p className="text-xs text-gray-500">Available</p>
                        </div>
                      </div>

                      {selected && (
                        <div className="mt-3 pt-3 border-t border-gray-200">
                          <Label htmlFor={`amount-${donation.donation_id}`} className="text-sm text-gray-700 mb-2 block">
                            Amount to allocate:
                          </Label>
                          <div className="flex items-center gap-3">
                            <div className="relative flex-1">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">₱</span>
                              <input
                                id={`amount-${donation.donation_id}`}
                                type="number"
                                value={selected.allocated}
                                onChange={(e) => handleUpdateAllocation(donation.donation_id, parseFloat(e.target.value) || 0)}
                                onClick={(e) => e.stopPropagation()}
                                max={Math.min(donation.amount, remainingAmount + selected.allocated)}
                                min="0"
                                step="0.01"
                                className="w-full pl-8 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#377DFF] focus:border-transparent"
                              />
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedDonations(selectedDonations.filter(d => d.donation_id !== donation.donation_id));
                              }}
                              className="px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Selected Donations Summary */}
          {selectedDonations.length > 0 && (
            <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
              <h4 className="text-gray-900 mb-3">Allocation Summary</h4>
              <div className="space-y-2">
                {selectedDonations.map((donation) => (
                  <div key={donation.donation_id} className="flex justify-between text-sm">
                    <span className="text-gray-700">{donation.donor_name}</span>
                    <span className="text-gray-900">₱{donation.allocated.toLocaleString()}</span>
                  </div>
                ))}
                <div className="pt-2 border-t border-blue-300 flex justify-between">
                  <span className="text-gray-900">Total</span>
                  <span className="text-gray-900">₱{totalAllocated.toLocaleString()}</span>
                </div>
              </div>
            </div>
          )}

          {/* Disbursement Method */}
          <div>
            <Label htmlFor="method" className="text-gray-700 mb-2 block">
              Disbursement Method *
            </Label>
            <select
              id="method"
              value={disbursementMethod}
              onChange={(e) => setDisbursementMethod(e.target.value)}
              required
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#377DFF] focus:border-transparent"
            >
              <option value="bank_transfer">Bank Transfer</option>
              <option value="mobile_money">Mobile Money (GCash/PayMaya)</option>
              <option value="check">Check</option>
              <option value="cash">Cash</option>
            </select>
          </div>

          {/* Validation Message */}
          {!isFullyAllocated && selectedDonations.length > 0 && (
            <div className="p-4 rounded-lg bg-orange-50 border border-orange-200">
              <p className="text-sm text-orange-900">
                ⚠️ Please allocate the full amount of ₱{request.amount_requested.toLocaleString()} before processing disbursement.
                Remaining: ₱{remainingAmount.toLocaleString()}
              </p>
            </div>
          )}

          {isFullyAllocated && (
            <div className="p-4 rounded-lg bg-green-50 border border-green-200">
              <p className="text-sm text-green-900 flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                Ready to process disbursement of ₱{totalAllocated.toLocaleString()} to {request.beneficiary_name}
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!isFullyAllocated || isProcessing}
              className="flex-1 px-4 py-2.5 bg-[#35C38D] text-white rounded-lg hover:bg-[#2da876] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isProcessing ? (
                'Processing...'
              ) : (
                <>
                  <DollarSign className="w-4 h-4" />
                  Process Disbursement
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
