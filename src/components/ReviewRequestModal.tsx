import { useState } from 'react';
import { X, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { Label } from './ui/label';
import type { DonationRequest } from '../lib/beneficiaryMockData';

interface ReviewRequestModalProps {
  request: DonationRequest;
  isOpen: boolean;
  onClose: () => void;
}

type Decision = 'approve' | 'reject' | 'more_info' | null;

export function ReviewRequestModal({ request, isOpen, onClose }: ReviewRequestModalProps) {
  const [decision, setDecision] = useState<Decision>(null);
  const [adminNotes, setAdminNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      onClose();
      setDecision(null);
      setAdminNotes('');
    }, 1500);
  };

  const getUrgencyColor = () => {
    switch (request.urgency_level) {
      case 'critical':
        return 'text-red-600';
      case 'high':
        return 'text-orange-600';
      case 'medium':
        return 'text-blue-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="fixed inset-0 text-gray-700 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <div>
            <h3 className="text-gray-900">Review Request</h3>
            <p className="text-sm text-gray-600 mt-1">{request.request_id}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Request Details */}
          <div className="space-y-4">
            <div className="p-6 rounded-xl bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-200">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Beneficiary</p>
                  <p className="text-gray-900">{request.beneficiary_name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Amount Requested</p>
                  <p className="text-2xl text-gray-900">₱{request.amount_requested.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Program / Fund</p>
                  <p className="text-gray-900">{request.pool_name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Urgency Level</p>
                  <p className={`capitalize ${getUrgencyColor()}`}>{request.urgency_level}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm text-gray-600 mb-1">Request Date</p>
                  <p className="text-gray-900">
                    {new Date(request.request_date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-2">Purpose / Justification</p>
              <div className="p-4 rounded-lg bg-gray-50 border border-gray-200">
                <p className="text-gray-900">{request.purpose}</p>
              </div>
            </div>

            {request.file_attachment && (
              <div>
                <p className="text-sm text-gray-600 mb-2">Supporting Documents</p>
                <a
                  href={request.file_attachment}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm"
                >
                  View Attachment →
                </a>
              </div>
            )}
          </div>

          {/* Decision */}
          <div>
            <Label className="text-gray-700 mb-3 block">Decision *</Label>
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setDecision('approve')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  decision === 'approve'
                    ? 'border-[#35C38D] bg-[#35C38D]/10'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <CheckCircle className={`w-6 h-6 mx-auto mb-2 ${
                  decision === 'approve' ? 'text-[#35C38D]' : 'text-gray-400'
                }`} />
                <p className="text-sm">Approve</p>
              </button>

              <button
                type="button"
                onClick={() => setDecision('reject')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  decision === 'reject'
                    ? 'border-red-500 bg-red-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <XCircle className={`w-6 h-6 mx-auto mb-2 ${
                  decision === 'reject' ? 'text-red-600' : 'text-gray-400'
                }`} />
                <p className="text-sm">Reject</p>
              </button>

              <button
                type="button"
                onClick={() => setDecision('more_info')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  decision === 'more_info'
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <AlertCircle className={`w-6 h-6 mx-auto mb-2 ${
                  decision === 'more_info' ? 'text-blue-600' : 'text-gray-400'
                }`} />
                <p className="text-sm">Need More Info</p>
              </button>
            </div>
          </div>

          {/* Admin Notes */}
          <div>
            <Label htmlFor="notes" className="text-gray-700 mb-2 block">
              Admin Notes {decision === 'reject' && '*'}
            </Label>
            <textarea
              id="notes"
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              placeholder={
                decision === 'approve'
                  ? 'Optional: Add any notes about the approval...'
                  : decision === 'reject'
                  ? 'Required: Explain why this request is being rejected...'
                  : decision === 'more_info'
                  ? 'Specify what additional information is needed...'
                  : 'Add notes about your decision...'
              }
              required={decision === 'reject'}
              rows={4}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#377DFF] focus:border-transparent resize-none"
            />
          </div>

          {/* Preview */}
          {decision && (
            <div className={`p-4 rounded-lg border ${
              decision === 'approve'
                ? 'bg-green-50 border-green-200'
                : decision === 'reject'
                ? 'bg-red-50 border-red-200'
                : 'bg-blue-50 border-blue-200'
            }`}>
              <p className="text-sm mb-2">
                <strong>
                  {decision === 'approve' && 'Beneficiary will be notified that their request has been approved.'}
                  {decision === 'reject' && 'Beneficiary will be notified that their request has been rejected.'}
                  {decision === 'more_info' && 'Beneficiary will be asked to provide more information.'}
                </strong>
              </p>
              {adminNotes && (
                <p className="text-sm italic">"{adminNotes}"</p>
              )}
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
              disabled={!decision || isSubmitting || (decision === 'reject' && !adminNotes.trim())}
              className="flex-1 px-4 py-2.5 bg-[#377DFF] text-white rounded-lg hover:bg-[#2868dd] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Decision'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
