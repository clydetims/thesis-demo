import { useState } from 'react';
import { X, Upload, CheckCircle } from 'lucide-react';
import { Label } from './ui/label';
import type { DonationRequest } from '../lib/beneficiaryMockData';

interface UploadReceiptModalProps {
  request: DonationRequest;
  isOpen: boolean;
  onClose: () => void;
}

export function UploadReceiptModal({ request, isOpen, onClose }: UploadReceiptModalProps) {
  const [thankYouMessage, setThankYouMessage] = useState(request.thank_you_message || '');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 text-gray-700 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <div>
            <h3 className="text-gray-900">Upload Receipt & Thank You Message</h3>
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
          {/* Request Summary */}
          <div className="p-4 rounded-lg bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-200">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600 mb-1">Purpose</p>
                <p className="text-gray-900">{request.purpose}</p>
              </div>
              <div>
                <p className="text-gray-600 mb-1">Amount Approved</p>
                <p className="text-xl text-gray-900">₱{request.amount_requested.toLocaleString()}</p>
              </div>
            </div>
          </div>

          {/* Info Banner */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-900">
                <p className="mb-2">
                  <strong>Liquidation/Receipt Upload</strong>
                </p>
                <p>
                  Please upload proof of how the funds were used (e.g., official receipt, invoice, 
                  or liquidation report). This helps maintain transparency and allows our donors to 
                  see the impact of their contributions.
                </p>
              </div>
            </div>
          </div>

          {/* File Upload */}
          <div>
            <Label htmlFor="receipt" className="text-gray-700 mb-2 block">
              Receipt / Liquidation Report *
            </Label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-[#377DFF] transition-colors cursor-pointer">
              <Upload className="w-10 h-10 text-gray-400 mx-auto mb-3" />
              <p className="text-sm text-gray-600 mb-1">
                Click to upload or drag and drop
              </p>
              <p className="text-xs text-gray-500 mb-3">PDF, PNG, JPG up to 10MB</p>
              <input
                id="receipt"
                type="file"
                accept=".pdf,.png,.jpg,.jpeg"
                required
                className="hidden"
              />
              <button
                type="button"
                className="px-4 py-2 bg-[#377DFF] text-white rounded-lg hover:bg-[#2868dd] transition-colors text-sm"
              >
                Select File
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Accepted: Official receipts, invoices, purchase orders, bank transfer confirmations
            </p>
          </div>

          {/* Thank You Message */}
          <div>
            <Label htmlFor="message" className="text-gray-700 mb-2 block">
              Thank You Message to Donors *
            </Label>
            <textarea
              id="message"
              value={thankYouMessage}
              onChange={(e) => setThankYouMessage(e.target.value)}
              placeholder="Express your gratitude to the donors who made this possible. Share how their support has helped you..."
              required
              rows={6}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#377DFF] focus:border-transparent resize-none"
            />
            <p className="text-xs text-gray-500 mt-1">
              This message will be shared with all donors who contributed to your request
            </p>
          </div>

          {/* Example Message */}
          <div className="p-4 rounded-lg bg-green-50 border border-green-200">
            <p className="text-sm text-green-900 mb-2">
              <strong>Example Thank You Message:</strong>
            </p>
            <p className="text-sm text-green-800 italic">
              "Thank you so much for supporting my education! This tuition assistance has allowed me 
              to continue my Computer Science degree without financial stress. I've attached the 
              official receipt from the university. Your generosity means the world to me and my 
              family, and I'm committed to making the most of this opportunity to give back to the 
              community in the future."
            </p>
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
              disabled={isSubmitting || !thankYouMessage.trim()}
              className="flex-1 px-4 py-2.5 bg-[#35C38D] text-white rounded-lg hover:bg-[#2da876] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                'Submitting...'
              ) : (
                <>
                  <CheckCircle className="w-4 h-4" />
                  Submit Receipt & Message
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
