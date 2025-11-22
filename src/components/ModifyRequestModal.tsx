import { useState } from 'react';
import { X, AlertCircle, Edit } from 'lucide-react';
import { donationPools } from '../lib/mockData';
import { Label } from './ui/label';
import type { DonationRequest } from '../lib/beneficiaryMockData';

interface ModifyRequestModalProps {
  request: DonationRequest;
  isOpen: boolean;
  onClose: () => void;
}

type UrgencyLevel = 'low' | 'medium' | 'high' | 'critical';

export function ModifyRequestModal({ request, isOpen, onClose }: ModifyRequestModalProps) {
  const [poolId, setPoolId] = useState(request.pool_id);
  const [amount, setAmount] = useState(request.amount_requested.toString());
  const [purpose, setPurpose] = useState(request.purpose);
  const [urgency, setUrgency] = useState<UrgencyLevel>(request.urgency_level);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const resubmissionCount = request.resubmission_count || 0;
  const canResubmit = resubmissionCount < 2;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canResubmit) return;

    setIsSubmitting(true);

    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      onClose();
    }, 1500);
  };

  const restrictedPools = donationPools.filter(p => p.pool_id !== 'unrestricted');

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <div>
            <h3 className="text-gray-900">Modify & Resubmit Request</h3>
            <p className="text-sm text-gray-600 mt-1">{request.request_id}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Rejection Info */}
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-red-900 mb-2">
                  <strong>Request was rejected:</strong>
                </p>
                <p className="text-sm text-red-800 mb-3">{request.admin_notes}</p>
                {canResubmit ? (
                  <p className="text-sm text-red-900">
                    <strong>
                      You can modify and resubmit this request. Remaining attempts: {2 - resubmissionCount}
                    </strong>
                  </p>
                ) : (
                  <p className="text-sm text-red-900">
                    <strong>
                      Maximum resubmission attempts reached (2). Please submit a new request.
                    </strong>
                  </p>
                )}
              </div>
            </div>
          </div>

          {!canResubmit ? (
            <div className="p-8 text-center">
              <p className="text-gray-600 mb-4">
                This request has reached the maximum number of resubmissions.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 bg-[#377DFF] text-white rounded-lg hover:bg-[#2868dd] transition-colors"
              >
                Submit a New Request
              </button>
            </div>
          ) : (
            <>
              {/* Resubmission Counter */}
              <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                <p className="text-sm text-blue-900">
                  <strong>Resubmission #{resubmissionCount + 1}</strong> - Please address the admin's 
                  feedback above and make necessary modifications to improve your request.
                </p>
              </div>

              {/* Amount */}
              <div>
                <Label htmlFor="amount" className="text-gray-700 mb-2 block">
                  Amount Requested *
                </Label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">₱</span>
                  <input
                    id="amount"
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    required
                    min="1"
                    className="w-full pl-8 pr-4 py-3 rounded-lg border border-gray-300 text-xl focus:outline-none focus:ring-2 focus:ring-[#377DFF] focus:border-transparent"
                  />
                </div>
              </div>

              {/* Pool Selection */}
              <div>
                <Label htmlFor="pool" className="text-gray-700 mb-2 block">
                  Program / Fund *
                </Label>
                <select
                  id="pool"
                  value={poolId}
                  onChange={(e) => setPoolId(e.target.value)}
                  required
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#377DFF] focus:border-transparent"
                >
                  <option value="">Select a program...</option>
                  {restrictedPools.map((pool) => (
                    <option key={pool.pool_id} value={pool.pool_id}>
                      {pool.pool_name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Purpose */}
              <div>
                <Label htmlFor="purpose" className="text-gray-700 mb-2 block">
                  Purpose / Justification *
                </Label>
                <textarea
                  id="purpose"
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  placeholder="Address the admin's feedback and provide more details..."
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#377DFF] focus:border-transparent resize-none"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Make sure to address all points mentioned in the admin's rejection note
                </p>
              </div>

              {/* Urgency Level */}
              <div>
                <Label className="text-gray-700 mb-3 block">Urgency Level *</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {(['low', 'medium', 'high', 'critical'] as UrgencyLevel[]).map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setUrgency(level)}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        urgency === level
                          ? level === 'critical'
                            ? 'border-red-500 bg-red-50'
                            : level === 'high'
                            ? 'border-orange-500 bg-orange-50'
                            : level === 'medium'
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-500 bg-gray-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <p className="text-sm capitalize">{level}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* What Changed */}
              <div className="p-4 rounded-lg bg-yellow-50 border border-yellow-200">
                <p className="text-sm text-yellow-900 mb-2">
                  <strong>Summary of Changes:</strong>
                </p>
                <div className="space-y-1 text-sm text-yellow-800">
                  {amount !== request.amount_requested.toString() && (
                    <p>• Amount changed from ₱{request.amount_requested.toLocaleString()} to ₱{parseFloat(amount).toLocaleString()}</p>
                  )}
                  {poolId !== request.pool_id && (
                    <p>• Program changed</p>
                  )}
                  {purpose !== request.purpose && (
                    <p>• Purpose/justification updated</p>
                  )}
                  {urgency !== request.urgency_level && (
                    <p>• Urgency level changed</p>
                  )}
                  {amount === request.amount_requested.toString() && 
                   poolId === request.pool_id && 
                   purpose === request.purpose && 
                   urgency === request.urgency_level && (
                    <p className="text-yellow-700">No changes made yet</p>
                  )}
                </div>
              </div>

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
                  disabled={isSubmitting}
                  className="flex-1 px-4 py-2.5 bg-[#377DFF] text-white rounded-lg hover:bg-[#2868dd] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    'Resubmitting...'
                  ) : (
                    <>
                      <Edit className="w-4 h-4" />
                      Resubmit Request
                    </>
                  )}
                </button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
}
