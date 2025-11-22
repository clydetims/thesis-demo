import { useState } from 'react';
import { Mail, User, AlertCircle, CreditCard } from 'lucide-react';
import { donationPools } from '../lib/mockData';
import { Label } from './ui/label';

interface GuestDonationProps {
  onComplete: (status: 'success' | 'failed') => void;
}

type DonationType = 'unrestricted' | 'restricted' | null;
type PaymentMethod = 'gcash' | 'credit-card' | 'bank-transfer' | null;

export function GuestDonation({ onComplete }: GuestDonationProps) {
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [amount, setAmount] = useState('');
  const [donationType, setDonationType] = useState<DonationType>(null);
  const [selectedPool, setSelectedPool] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(null);
  const [amountError, setAmountError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const restrictedPools = donationPools.filter(p => p.pool_id !== 'unrestricted');

  const handleAmountChange = (value: string) => {
    setAmount(value);
    const numValue = parseFloat(value);
    if (numValue && numValue < 2000) {
      setAmountError('Minimum donation amount is ₱2,000');
    } else {
      setAmountError('');
    }
  };

  const getCurrentQuarter = () => {
    const month = new Date().getMonth();
    const year = new Date().getFullYear();
    const quarter = Math.floor(month / 3) + 1;
    return `Q${quarter}-${year}`;
  };

  const canSubmit = () => {
    return (
      email &&
      fullName &&
      amount &&
      parseFloat(amount) >= 2000 &&
      donationType &&
      (donationType === 'unrestricted' || selectedPool) &&
      paymentMethod
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit()) return;

    setIsProcessing(true);

    // Simulate payment processing
    const success = Math.random() > 0.1; // 90% success rate
    setTimeout(() => {
      setIsProcessing(false);
      onComplete(success ? 'success' : 'failed');
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-gray-900">Guest Donation</h2>
        <p className="text-gray-600 mt-1">Make a one-time donation without registration</p>
      </div>

      {/* Info Banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6 flex gap-3">
        <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm text-blue-900">
            <strong>Note:</strong> Guest donations are recorded in quarterly batched blockchain transactions.
            You'll receive an immediate payment confirmation, and a blockchain confirmation link will be sent
            at the end of the quarter ({getCurrentQuarter()}).
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 text-gray-700">
        {/* Personal Information */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-gray-900 mb-4">Personal Information</h3>
          
          <div className="space-y-4">
            <div>
              <Label htmlFor="email" className="text-gray-700 mb-2 block">
                Email Address *
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  required
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#377DFF] focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="fullName" className="text-gray-700 mb-2 block">
                Full Name *
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  id="fullName"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name or 'Anonymous'"
                  required
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#377DFF] focus:border-transparent"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                You can enter "Anonymous" if you prefer not to share your name
              </p>
            </div>
          </div>
        </div>

        {/* Donation Details */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-gray-900 mb-4">Donation Details</h3>

          <div className="space-y-6">
            {/* Amount */}
            <div>
              <Label className="text-gray-700 mb-2 block">Donation Amount *</Label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">₱</span>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => handleAmountChange(e.target.value)}
                  placeholder="0.00"
                  required
                  className={`w-full pl-8 pr-4 py-3 rounded-lg border-2 text-xl focus:outline-none focus:ring-2 focus:ring-[#377DFF] focus:border-transparent ${
                    amountError ? 'border-red-300' : 'border-gray-300'
                  }`}
                />
              </div>
              {amountError && (
                <p className="text-sm text-red-600 mt-2">{amountError}</p>
              )}
              <div className="grid grid-cols-4 gap-3 mt-4">
                {[2000, 5000, 10000, 25000].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => handleAmountChange(preset.toString())}
                    className="py-2 px-3 rounded-lg border border-gray-300 hover:border-[#377DFF] hover:bg-[#377DFF]/5 transition-all text-sm"
                  >
                    ₱{preset.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>

            {/* Donation Type */}
            <div>
              <Label className="text-gray-700 mb-3 block">Donation Type *</Label>
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setDonationType('unrestricted');
                    setSelectedPool('unrestricted');
                  }}
                  className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                    donationType === 'unrestricted'
                      ? 'border-[#377DFF] bg-[#377DFF]/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 ${
                        donationType === 'unrestricted' ? 'border-[#377DFF]' : 'border-gray-300'
                      }`}
                    >
                      {donationType === 'unrestricted' && (
                        <div className="w-3 h-3 rounded-full bg-[#377DFF]" />
                      )}
                    </div>
                    <div>
                      <h4 className="text-gray-900 mb-1">Unrestricted</h4>
                      <p className="text-sm text-gray-600">
                        Allow us to allocate your donation where it's needed most
                      </p>
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setDonationType('restricted')}
                  className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                    donationType === 'restricted'
                      ? 'border-[#377DFF] bg-[#377DFF]/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 ${
                        donationType === 'restricted' ? 'border-[#377DFF]' : 'border-gray-300'
                      }`}
                    >
                      {donationType === 'restricted' && (
                        <div className="w-3 h-3 rounded-full bg-[#377DFF]" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-gray-900 mb-1">Restricted</h4>
                      <p className="text-sm text-gray-600 mb-3">
                        Direct your donation to a specific program
                      </p>

                      {donationType === 'restricted' && (
                        <select
                          value={selectedPool}
                          onChange={(e) => setSelectedPool(e.target.value)}
                          required
                          className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#377DFF] focus:border-transparent"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <option value="">Select a program...</option>
                          {restrictedPools.map((pool) => (
                            <option key={pool.pool_id} value={pool.pool_id}>
                              {pool.pool_name}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-gray-900 mb-4">Payment Method *</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              type="button"
              onClick={() => setPaymentMethod('gcash')}
              className={`p-5 rounded-lg border-2 transition-all ${
                paymentMethod === 'gcash'
                  ? 'border-[#377DFF] bg-[#377DFF]/5'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                <span className="text-2xl">💳</span>
              </div>
              <h4 className="text-gray-900 mb-1">GCash</h4>
              <p className="text-xs text-gray-600">Instant processing</p>
            </button>

            <button
              type="button"
              onClick={() => setPaymentMethod('credit-card')}
              className={`p-5 rounded-lg border-2 transition-all ${
                paymentMethod === 'credit-card'
                  ? 'border-[#377DFF] bg-[#377DFF]/5'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                <span className="text-2xl">💳</span>
              </div>
              <h4 className="text-gray-900 mb-1">PayPal</h4>
              <p className="text-xs text-gray-600">Instant processing</p>
            </button>

            <button
              type="button"
              onClick={() => setPaymentMethod('bank-transfer')}
              className={`p-5 rounded-lg border-2 transition-all ${
                paymentMethod === 'bank-transfer'
                  ? 'border-[#377DFF] bg-[#377DFF]/5'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                <span className="text-2xl"><CreditCard /></span>
              </div>
              <h4 className="text-gray-900 mb-1">Maya</h4>
              <p className="text-xs text-gray-600">Instant processing</p>
            </button>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={!canSubmit() || isProcessing}
          className="w-full py-4 bg-[#35C38D] text-white rounded-xl hover:bg-[#2da876] disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
        >
          {isProcessing ? 'Processing...' : 'Complete Donation'}
        </button>
      </form>
    </div>
  );
}
