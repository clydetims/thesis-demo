import { X, Download, Eye, FileText, Clock } from 'lucide-react';
import { useState } from 'react';

interface ViewReceiptModalProps {
  beneficiaryName: string;
  purpose: string;
  amount: number;
  thankYouMessage?: string;
  uploadDate?: string;
  isOpen: boolean;
  onClose: () => void;
}

export function ViewReceiptModal({
  beneficiaryName,
  purpose,
  amount,
  thankYouMessage,
  uploadDate,
  isOpen,
  onClose,
}: ViewReceiptModalProps) {
  const [zoomLevel, setZoomLevel] = useState(100);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 text-gray-700 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <div>
            <h3 className="text-gray-900">Receipt & Documentation</h3>
            <p className="text-sm text-gray-600 mt-1">From {beneficiaryName}</p>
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
          {/* Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200">
              <p className="text-sm text-gray-600 mb-2">Purpose</p>
              <p className="text-gray-900 font-medium">{purpose}</p>
            </div>
            <div className="p-4 rounded-lg bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
              <p className="text-sm text-gray-600 mb-2">Amount</p>
              <p className="text-2xl text-gray-900 font-semibold">₱{amount.toLocaleString()}</p>
            </div>
            <div className="p-4 rounded-lg bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200">
              <p className="text-sm text-gray-600 mb-2 flex items-center gap-1">
                <Clock className="w-4 h-4" />
                Upload Date
              </p>
              <p className="text-gray-900 font-medium">{uploadDate || 'Nov 15, 2025'}</p>
            </div>
          </div>

          {/* Receipt Viewer */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-gray-900 flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#377DFF]" />
                Receipt / Liquidation Report
              </h4>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">
                  Zoom: {zoomLevel}%
                </span>
                <button
                  onClick={() => setZoomLevel(Math.max(75, zoomLevel - 10))}
                  className="px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded transition-colors"
                >
                  −
                </button>
                <button
                  onClick={() => setZoomLevel(Math.min(200, zoomLevel + 10))}
                  className="px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Receipt Image / Document Placeholder */}
            <div className="bg-gray-100 rounded-lg border border-gray-300 p-6 min-h-[400px] flex items-center justify-center overflow-auto">
              <div
                style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'top center' }}
                className="bg-white p-4 shadow-lg max-w-sm"
              >
                {/* Example Receipt */}
                <div className="text-center mb-6 pb-4 border-b border-gray-300">
                  <p className="text-lg font-semibold text-gray-900">OFFICIAL RECEIPT</p>
                  <p className="text-sm text-gray-600">Receipt No. OR-2025-001234</p>
                </div>

                {/* Receipt Details */}
                <div className="space-y-4 text-sm">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Date:</span>
                      <span className="font-medium">November 15, 2025</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Prepared by:</span>
                      <span className="font-medium">{beneficiaryName}</span>
                    </div>
                  </div>

                  <div className="py-3 border-t border-b border-gray-200">
                    <p className="text-gray-600 mb-2">Description of Expense:</p>
                    <p className="font-medium text-gray-900">{purpose}</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Supported by official receipt(s)</span>
                      <span className="font-medium">✓</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Amount:</span>
                      <span className="text-lg font-semibold">₱{amount.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-gray-200 text-center">
                    <p className="text-xs text-gray-500">Certified Correct</p>
                    <p className="text-gray-900 font-semibold mt-2">_________________</p>
                    <p className="text-xs text-gray-600">Signature/Seal</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Download Button */}
            <div className="flex gap-3 mt-4">
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#377DFF] text-white rounded-lg hover:bg-[#2868dd] transition-colors">
                <Download className="w-4 h-4" />
                Download Receipt
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                <Eye className="w-4 h-4" />
                Print
              </button>
            </div>
          </div>

          {/* Thank You Message Section */}
          {thankYouMessage && (
            <div>
              <h4 className="text-gray-900 mb-3 flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#35C38D]" />
                Message from {beneficiaryName}
              </h4>
              <div className="p-4 rounded-lg bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
                <p className="text-gray-800 leading-relaxed italic">
                  "{thankYouMessage}"
                </p>
              </div>
            </div>
          )}

          {/* Additional Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-900">
              <strong>📋 Transparency Notice:</strong> This receipt demonstrates how your donation was utilized. 
              All funds are accounted for and managed with complete transparency. If you have any questions, 
              please contact us directly.
            </p>
          </div>

          {/* Close Button */}
          <div className="flex gap-3 pt-4 border-t border-gray-200">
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
