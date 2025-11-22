import { X, Calendar, FileText, AlertCircle, CheckCircle, XCircle } from 'lucide-react';
import type { DonationRequest } from '../lib/beneficiaryMockData';

interface RequestDetailsModalProps {
  request: DonationRequest;
  isOpen: boolean;
  onClose: () => void;
}

export function RequestDetailsModal({ request, isOpen, onClose }: RequestDetailsModalProps) {
  if (!isOpen) return null;

  const getStatusIcon = () => {
    switch (request.status) {
      case 'approved':
        return <CheckCircle className="w-5 h-5 text-[#35C38D]" />;
      case 'rejected':
        return <XCircle className="w-5 h-5 text-red-600" />;
      case 'needs_more_info':
        return <AlertCircle className="w-5 h-5 text-blue-600" />;
      default:
        return <AlertCircle className="w-5 h-5 text-yellow-600" />;
    }
  };

  const getStatusColor = () => {
    switch (request.status) {
      case 'approved':
        return 'bg-[#35C38D]/10 text-[#35C38D] border-[#35C38D]/20';
      case 'rejected':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'needs_more_info':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      default:
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
    }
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
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <div>
            <h3 className="text-gray-900">Request Details</h3>
            <p className="text-sm text-gray-600 mt-1">{request.request_id}</p>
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
          {/* Status Banner */}
          <div className={`p-6 rounded-xl border ${getStatusColor()}`}>
            <div className="flex items-start gap-3">
              {getStatusIcon()}
              <div className="flex-1">
                <h4 className="mb-1">Status: {request.status.replace('_', ' ').toUpperCase()}</h4>
                {request.status === 'approved' && (
                  <p className="text-sm">
                    Your request has been approved! The admin team will process the disbursement shortly.
                  </p>
                )}
                {request.status === 'rejected' && request.admin_notes && (
                  <p className="text-sm">{request.admin_notes}</p>
                )}
                {request.status === 'pending' && (
                  <p className="text-sm">
                    Your request is under review. You'll be notified once a decision is made.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Amount */}
          <div className="p-6 rounded-xl bg-gray-50 border border-gray-200">
            <p className="text-sm text-gray-600 mb-1">Amount Requested</p>
            <p className="text-3xl text-gray-900">₱{request.amount_requested.toLocaleString()}</p>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-600 mb-2 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Request Date
              </p>
              <p className="text-gray-900">
                {new Date(request.request_date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-2 flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Program / Fund
              </p>
              <p className="text-gray-900">{request.pool_name}</p>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-2">Urgency Level</p>
              <p className={`capitalize ${getUrgencyColor()}`}>{request.urgency_level}</p>
            </div>

            {request.review_date && (
              <div>
                <p className="text-sm text-gray-600 mb-2">Review Date</p>
                <p className="text-gray-900">
                  {new Date(request.review_date).toLocaleDateString()}
                </p>
              </div>
            )}
          </div>

          {/* Purpose */}
          <div>
            <p className="text-sm text-gray-600 mb-2">Purpose / Justification</p>
            <div className="p-4 rounded-lg bg-gray-50 border border-gray-200">
              <p className="text-gray-900">{request.purpose}</p>
            </div>
          </div>

          {/* File Attachment */}
          {request.file_attachment && (
            <div>
              <p className="text-sm text-gray-600 mb-2">Supporting Documents</p>
              <a
                href={request.file_attachment}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm"
              >
                <FileText className="w-4 h-4" />
                View Attachment
              </a>
            </div>
          )}

          {/* Admin Notes */}
          {request.admin_notes && request.status !== 'rejected' && (
            <div>
              <p className="text-sm text-gray-600 mb-2">Admin Notes</p>
              <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                <p className="text-sm text-blue-900">{request.admin_notes}</p>
              </div>
            </div>
          )}

          {/* Action Button */}
          <div className="pt-4 border-t border-gray-200">
            <button
              onClick={onClose}
              className="w-full px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
