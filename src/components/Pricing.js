import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { paymentService } from '../services/api';

function Pricing({ user }) {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleUpgrade = async () => {
    setLoading(true);
    try {
      const response = await paymentService.createCheckout();
      window.location.href = response.data.checkout_url;
    } catch (error) {
      alert('Payment setup failed. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Choose Your Plan
          </h1>
          <p className="text-gray-600 text-lg">
            Unlock unlimited AI-powered research analysis
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free Plan */}
          <div className="bg-white rounded-xl shadow-lg p-8 border-2 border-gray-200">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">Free</h2>
              <div className="text-5xl font-bold text-gray-800 mb-2">
                $0
                <span className="text-xl text-gray-500">/month</span>
              </div>
              <p className="text-gray-500">Perfect for trying out</p>
            </div>
            
            <ul className="space-y-4 mb-8">
              <Feature text="3 papers maximum" available />
              <Feature text="Basic AI analysis" available />
              <Feature text="Summary generation" available />
              <Feature text="Research gap detection" available />
              <Feature text="Unlimited papers" />
              <Feature text="Advanced insights" />
              <Feature text="Priority support" />
            </ul>

            <button
              disabled
              className="w-full bg-gray-200 text-gray-500 py-3 rounded-lg font-semibold cursor-not-allowed"
            >
              Current Plan
            </button>
          </div>

          {/* Premium Plan */}
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-xl shadow-2xl p-8 transform md:scale-105 border-4 border-yellow-400 relative">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <div className="bg-yellow-400 text-gray-800 text-sm font-bold px-4 py-1 rounded-full">
                ⭐ BEST VALUE
              </div>
            </div>

            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">Premium</h2>
              <div className="text-5xl font-bold mb-2">
                $29
                <span className="text-xl opacity-80">/month</span>
              </div>
              <p className="opacity-90">For serious researchers</p>
            </div>
            
            <ul className="space-y-4 mb-8">
              <Feature text="Unlimited papers" available white />
              <Feature text="Advanced AI analysis" available white />
              <Feature text="Research gap detection" available white />
              <Feature text="Future work suggestions" available white />
              <Feature text="Full methodology analysis" available white />
              <Feature text="Detailed key findings" available white />
              <Feature text="Priority support 24/7" available white />
            </ul>

            {user.is_premium ? (
              <button
                disabled
                className="w-full bg-white text-blue-600 py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
              >
                <span>⭐</span>
                Active Subscription
              </button>
            ) : (
              <button
                onClick={handleUpgrade}
                disabled={loading}
                className="w-full bg-white text-blue-600 py-3 rounded-lg font-semibold hover:bg-gray-100 transition disabled:opacity-50"
              >
                {loading ? 'Processing...' : '🚀 Upgrade Now'}
              </button>
            )}
          </div>
        </div>

        <div className="text-center mt-8">
          <button
            onClick={() => navigate('/dashboard')}
            className="text-blue-600 hover:underline font-medium"
          >
            ← Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

function Feature({ text, available, white }) {
  return (
    <li className="flex items-center gap-3">
      <span className={`text-xl ${available ? (white ? 'text-green-300' : 'text-green-500') : 'text-gray-400'}`}>
        {available ? '✓' : '✗'}
      </span>
      <span className={available ? '' : (white ? 'opacity-60' : 'text-gray-400')}>
        {text}
      </span>
    </li>
  );
}

export default Pricing;