import { X, Heart, FileText, Calendar } from 'lucide-react';
import type { ImpactStatement } from '../lib/beneficiaryMockData';

interface ImpactStatementModalProps {
  statement: ImpactStatement;
  isOpen: boolean;
  onClose: () => void;
}

export function ImpactStatementModal({ statement, isOpen, onClose }: ImpactStatementModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-br from-[#35C38D]/10 to-[#377DFF]/10 border-b border-gray-200 p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#35C38D] rounded-xl flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-gray-900">Impact Statement</h3>
                <p className="text-sm text-gray-600 mt-1">From {statement.beneficiary_name}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Beneficiary Info */}
          <div className="p-4 rounded-lg bg-gray-50 border border-gray-200">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600 mb-1">Beneficiary</p>
                <p className="text-gray-900">{statement.beneficiary_name}</p>
              </div>
              <div>
                <p className="text-gray-600 mb-1 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  Date
                </p>
                <p className="text-gray-900">
                  {new Date(statement.created_at).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
            </div>
          </div>

          {/* Statement */}
          <div>
            <div className="p-6 rounded-xl bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-200">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white">"</span>
                </div>
                <div className="flex-1">
                  <p className="text-gray-900 leading-relaxed italic">
                    {statement.statement}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Proof of Usage */}
          {statement.proof_url && (
            <div>
              <p className="text-sm text-gray-600 mb-2 flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Proof of Usage
              </p>
              <a
                href={statement.proof_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#377DFF] text-white rounded-lg hover:bg-[#2868dd] transition-colors text-sm"
              >
                <FileText className="w-4 h-4" />
                View Receipt/Document
              </a>
            </div>
          )}

          {/* Thank You Message */}
          <div className="p-6 rounded-xl bg-[#35C38D]/10 border border-[#35C38D]/20">
            <div className="flex items-start gap-3">
              <Heart className="w-5 h-5 text-[#35C38D] flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-gray-900 mb-2">Thank You for Your Generosity!</h4>
                <p className="text-sm text-gray-700">
                  Your donation has directly helped {statement.beneficiary_name} and made a real
                  difference in their life. This is the impact of your kindness and compassion.
                </p>
              </div>
            </div>
          </div>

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
