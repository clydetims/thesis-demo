import { useState } from 'react';
import { X, Upload, CheckCircle } from 'lucide-react';
import { Label } from './ui/label';
import type { Disbursement } from '../lib/beneficiaryMockData';

interface SubmitImpactModalProps {
  disbursement: Disbursement;
  isOpen: boolean;
  onClose: () => void;
}

export function SubmitImpactModal({ disbursement, isOpen, onClose }: SubmitImpactModalProps) {
  const [statement, setStatement] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      onClose();
      setStatement('');
    }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <div>
            <h3 className="text-gray-900">Submit Proof & Impact Statement</h3>
            <p className="text-sm text-gray-600 mt-1">
              Disbursement: ₱{disbursement.amount_disbursed.toLocaleString()}
            </p>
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
          {/* Info Banner */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-900">
                <p className="mb-2">
                  <strong>Thank you for receiving this assistance!</strong>
                </p>
                <p>
                  Please upload proof of how the funds were used (e.g., receipts, invoices) and
                  share an impact statement. This helps our donors see the difference their
                  contributions make.
                </p>
              </div>
            </div>
          </div>

          {/* Disbursement Details */}
          <div className="p-4 rounded-lg bg-gray-50 border border-gray-200">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600 mb-1">Amount Received</p>
                <p className="text-gray-900">₱{disbursement.amount_disbursed.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-gray-600 mb-1">Date</p>
                <p className="text-gray-900">
                  {new Date(disbursement.disbursement_date).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-gray-600 mb-1">Method</p>
                <p className="text-gray-900 capitalize">
                  {disbursement.disbursement_method.replace('_', ' ')}
                </p>
              </div>
              <div>
                <p className="text-gray-600 mb-1">Reference</p>
                <p className="text-gray-900 font-mono text-xs">{disbursement.transaction_ref}</p>
              </div>
            </div>
          </div>

          {/* Proof Upload */}
          <div>
            <Label htmlFor="proof" className="text-gray-700 mb-2 block">
              Proof of Usage (Receipt/Invoice) *
            </Label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-[#377DFF] transition-colors cursor-pointer">
              <Upload className="w-10 h-10 text-gray-400 mx-auto mb-3" />
              <p className="text-sm text-gray-600 mb-1">
                Click to upload or drag and drop
              </p>
              <p className="text-xs text-gray-500 mb-3">PDF, PNG, JPG up to 10MB</p>
              <input
                id="proof"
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
          </div>

          {/* Impact Statement */}
          <div>
            <Label htmlFor="statement" className="text-gray-700 mb-2 block">
              Impact Statement *
            </Label>
            <textarea
              id="statement"
              value={statement}
              onChange={(e) => setStatement(e.target.value)}
              placeholder="Share how this assistance has helped you. Your story will inspire our donors and show them the impact of their generosity..."
              required
              rows={6}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#377DFF] focus:border-transparent resize-none"
            />
            <p className="text-xs text-gray-500 mt-1">
              Your statement may be shared with donors who contributed to your assistance
            </p>
          </div>

          {/* Example */}
          <div className="p-4 rounded-lg bg-green-50 border border-green-200">
            <p className="text-sm text-green-900 mb-2">
              <strong>Example Impact Statement:</strong>
            </p>
            <p className="text-sm text-green-800 italic">
              "Thank you so much for supporting my education! This tuition assistance has allowed me
              to continue my Computer Science degree without worrying about financial constraints. 
              I've attached the official receipt from the university. Your generosity means the world
              to me and my family, and I'm committed to making the most of this opportunity."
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
              disabled={isSubmitting || !statement.trim()}
              className="flex-1 px-4 py-2.5 bg-[#35C38D] text-white rounded-lg hover:bg-[#2da876] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Submitting...' : 'Submit'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
