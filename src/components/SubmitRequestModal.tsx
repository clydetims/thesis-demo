import { useState } from 'react';
import { X, Upload, AlertCircle } from 'lucide-react';
import { donationPools } from '../lib/mockData';
import { Label } from './ui/label';

interface SubmitRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  beneficiaryId: string;
}

type UrgencyLevel = 'low' | 'medium' | 'high' | 'critical';

export function SubmitRequestModal({ isOpen, onClose, beneficiaryId }: SubmitRequestModalProps) {
  const [poolId, setPoolId] = useState('');
  const [amount, setAmount] = useState('');
  const [purpose, setPurpose] = useState('');
  const [urgency, setUrgency] = useState<UrgencyLevel>('medium');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      onClose();
      // Reset form
      setPoolId('');
      setAmount('');
      setPurpose('');
      setUrgency('medium');
    }, 1500);
  };

  const restrictedPools = donationPools.filter(p => p.pool_id !== 'unrestricted');

  return (
    <div className="fixed inset-0 text-gray-700 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <div>
            <h3 className="text-gray-900">Submit Donation Request</h3>
            <p className="text-sm text-gray-600 mt-1">Request financial assistance for your needs</p>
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
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3">
            <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-blue-900">
              <p className="mb-1">
                <strong>Before submitting:</strong>
              </p>
              <ul className="list-disc list-inside space-y-1">
                <li>Provide detailed purpose and justification</li>
                <li>Attach supporting documents if available</li>
                <li>Admin will review within 2-3 business days</li>
              </ul>
            </div>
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

          {/* Pool Selection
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
          </div> */}

          {/* Purpose */}
          <div>
            <Label htmlFor="purpose" className="text-gray-700 mb-2 block">
              Purpose / Justification *
            </Label>
            <textarea
              id="purpose"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              placeholder="Describe in detail what this assistance will be used for and why it's needed..."
              required
              rows={4}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#377DFF] focus:border-transparent resize-none"
            />
            <p className="text-xs text-gray-500 mt-1">
              Be as specific as possible to help with the review process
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

          {/* File Upload */}
          <div>
            <Label htmlFor="file" className="text-gray-700 mb-2 block">
              Supporting Documents (Optional)
            </Label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#377DFF] transition-colors cursor-pointer">
              <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600 mb-1">
                Click to upload or drag and drop
              </p>
              <p className="text-xs text-gray-500">PDF, PNG, JPG up to 10MB</p>
              <input
                id="file"
                type="file"
                accept=".pdf,.png,.jpg,.jpeg"
                className="hidden"
              />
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
              className="flex-1 px-4 py-2.5 bg-[#377DFF] text-white rounded-lg hover:bg-[#2868dd] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Request'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
