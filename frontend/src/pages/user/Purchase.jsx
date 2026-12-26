import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import { useAuth } from '../../context/AuthContext';
import './Dashboard.css';

const UPI_ID = '8966977389@ybl';
const RAZORPAY_SCRIPT_SRC = 'https://checkout.razorpay.com/v1/checkout.js';

const PLAN_PERKS = [
  'Full Gym Floor & Cardio Zone',
  'Access to Group Studio Classes',
  'Steam, Sauna & Locker Facilities',
  'Instant Digital Membership Tracking',
];

const getPlanBadge = (name = '') => {
  const lower = name.toLowerCase();
  if (lower.includes('quarter')) return 'Most Popular';
  if (lower.includes('year')) return 'Best Value';
  return null;
};

// Resolve with true once Razorpay Checkout is available on window.
const loadRazorpayScript = () =>
  new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);

    const script = document.createElement('script');
    script.src = RAZORPAY_SCRIPT_SRC;
    script.async = true;
    script.onload = () => resolve(Boolean(window.Razorpay));
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

const Purchase = () => {
  const { user } = useAuth();
  const [plans, setPlans] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState(1);
  const [method, setMethod] = useState('razorpay');
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/subscription/plans')
      .then((res) => {
        setPlans(res.data);
        if (res.data.length > 0) {
          const preferred = res.data.find((p) => p.name.toLowerCase().includes('quarter')) || res.data[0];
          setSelected(preferred);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handlePurchase = () => {
    if (!selected) return;
    setStep(2);
    setMethod('razorpay');
    setError('');
  };

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(UPI_ID);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleOpenUpi = () => {
    const amount = selected?.price || 0;
    const upiUrl = `upi://pay?pa=${UPI_ID}&pn=CStech%20Gym%20Membership&am=${amount}&cu=INR`;
    window.open(upiUrl, '_blank');
  };

  const handleRazorpayPay = async () => {
    if (!selected || paying) return;
    setPaying(true);
    setError('');

    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded || !window.Razorpay) {
        throw new Error('Razorpay Checkout could not be loaded. Please check your internet connection and try again.');
      }

      const { data: order } = await api.post('/payment/create-order', {
        planId: selected._id,
      });

      const options = {
        key: order.keyId,
        amount: order.amount,
        currency: order.currency || 'INR',
        name: 'The CStech Gym',
        description: `${selected.name} Membership • ${selected.duration} month(s)`,
        order_id: order.orderId,
        prefill: {
          name: user?.name || '',
          email: user?.email || '',
        },
        notes: {
          planId: selected._id,
        },
        theme: {
          color: '#c1121f',
        },
        handler: async (response) => {
          try {
            await api.post('/payment/verify', {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              planId: selected._id,
            });
            navigate('/subscriptions');
          } catch (err) {
            console.error('Payment verification error:', err);
            const paymentRef = response.razorpay_payment_id
              ? ` Please contact gym support with payment ID ${response.razorpay_payment_id}.`
              : '';
            setError(
              (err.response?.data?.message || 'Payment verification failed.') + paymentRef
            );
            setPaying(false);
          }
        },
        modal: {
          ondismiss: () => {
            setPaying(false);
          },
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.on('payment.failed', (response) => {
        setError(response?.error?.description || 'Payment failed. Please try again.');
        setPaying(false);
      });
      razorpay.open();
    } catch (err) {
      console.error('Razorpay payment error:', err);
      setError(err.response?.data?.message || err.message || 'Unable to start payment. Please try again.');
      setPaying(false);
    }
  };

  const handlePaymentSuccess = async () => {
    if (!selected) return;
    setSubmitting(true);
    setError('');

    try {
      await api.post('/payment/verify-upi', { planId: selected._id });
      navigate('/subscriptions');
    } catch (err) {
      console.error('Payment confirm error:', err);
      setError(err.response?.data?.message || 'Failed to activate membership');
      setSubmitting(false);
    }
  };

  const handleBack = () => {
    setStep(1);
    setError('');
  };

  if (loading) {
    return (
      <div className="portal-page">
        <div className="portal-container">
          <div className="loader" />
        </div>
      </div>
    );
  }

  return (
    <div className="portal-page">
      <div className="portal-container">
        <div className="page-header">
          <div>
            <h1>Purchase Subscription</h1>
            <p>
              {step === 1
                ? 'Choose a membership plan tailored to your fitness schedule'
                : 'Complete your payment securely to activate your membership immediately'}
            </p>
          </div>

          <div className="purchase-stepper" aria-label="Checkout progress">
            <span className={`step-chip ${step === 1 ? 'is-active' : ''}`}>
              <span className="step-dot">1</span>
              Choose Plan
            </span>
            <span className="step-sep">→</span>
            <span className={`step-chip ${step === 2 ? 'is-active' : ''}`}>
              <span className="step-dot">2</span>
              Payment
            </span>
          </div>
        </div>

        {step === 1 ? (
          <>
            <div className="plans-grid">
              {plans.map((p) => {
                const isSelected = selected?._id === p._id;
                const badge = getPlanBadge(p.name);
                const monthlyRate = p.duration > 1 ? Math.round(p.price / p.duration) : null;

                return (
                  <div
                    key={p._id}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected}
                    className={`plan-tier-card ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => setSelected(p)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelected(p);
                      }
                    }}
                  >
                    {badge && <span className="plan-badge-pill">{badge}</span>}

                    <div className="plan-tier-head">
                      <h3>{p.name}</h3>
                      <span className="plan-radio" aria-hidden="true">
                        {isSelected ? '✓' : ''}
                      </span>
                    </div>

                    <p className="plan-duration">{p.duration} month(s) full access</p>

                    <div className="plan-price-row">
                      <span className="plan-price">₹{p.price}</span>
                      {monthlyRate && <span className="plan-per-month">~₹{monthlyRate}/mo</span>}
                    </div>

                    <p className="plan-desc">{p.description}</p>

                    <ul className="plan-perks">
                      {PLAN_PERKS.map((perk) => (
                        <li key={perk}>{perk}</li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            <div className="purchase-action-bar">
              <div>
                <strong>
                  {selected
                    ? `${selected.name} Plan Selected — ₹${selected.price}`
                    : 'Select a plan above'}
                </strong>
                <span>
                  {selected
                    ? `${selected.duration} month(s) validity • Instant activation after payment`
                    : 'Click any plan card to continue'}
                </span>
              </div>
              <button
                type="button"
                className="purchase-proceed-btn"
                onClick={handlePurchase}
                disabled={!selected}
              >
                Continue to Payment →
              </button>
            </div>
          </>
        ) : (
          <div className="checkout-grid">
            <div className="checkout-card">
              <span className="status-card-kicker">STEP 02 • SECURE CHECKOUT</span>
              <h2 style={{ margin: '0 0 0.35rem', color: '#18181b' }}>Complete Payment</h2>
              <p style={{ color: '#64615a', fontSize: '0.9rem', marginBottom: '1rem' }}>
                Pay <strong>₹{selected?.price}</strong> for the {selected?.name} plan (
                {selected?.duration} month(s)). Choose your preferred payment method below.
              </p>

              <div className="payment-method-switch" role="tablist" aria-label="Payment method">
                <button
                  type="button"
                  role="tab"
                  aria-selected={method === 'razorpay'}
                  className={`payment-method-tab ${method === 'razorpay' ? 'is-active' : ''}`}
                  onClick={() => {
                    setMethod('razorpay');
                    setError('');
                  }}
                >
                  Razorpay • Card / UPI / Netbanking
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={method === 'upi'}
                  className={`payment-method-tab ${method === 'upi' ? 'is-active' : ''}`}
                  onClick={() => {
                    setMethod('upi');
                    setError('');
                  }}
                >
                  Manual UPI Transfer
                </button>
              </div>

              {method === 'razorpay' ? (
                <>
                  <div className="razorpay-panel">
                    <p className="razorpay-panel-title">Instant &amp; secure activation</p>
                    <p style={{ fontSize: '0.86rem', color: '#5e5b54', lineHeight: 1.55, margin: '0.35rem 0 0.75rem' }}>
                      Pay on Razorpay&apos;s secure checkout. Your membership is verified and activated
                      automatically as soon as the payment succeeds.
                    </p>
                    <ul className="razorpay-methods">
                      <li>Credit / Debit Card</li>
                      <li>UPI (GPay, PhonePe, Paytm &amp; more)</li>
                      <li>Netbanking &amp; Wallets</li>
                    </ul>
                  </div>

                  {error && (
                    <p className="profile-alert profile-alert--error" style={{ marginTop: '0.85rem' }}>
                      {error}
                    </p>
                  )}

                  <div className="checkout-btn-stack">
                    <button
                      type="button"
                      className="checkout-btn-primary"
                      onClick={handleRazorpayPay}
                      disabled={paying || !selected}
                    >
                      {paying ? 'Opening Razorpay Checkout...' : `Pay ₹${selected?.price} securely with Razorpay`}
                    </button>

                    <button
                      type="button"
                      className="checkout-btn-outline"
                      onClick={handleBack}
                      disabled={paying}
                    >
                      ← Back to Plans
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <p style={{ color: '#64615a', fontSize: '0.9rem', marginBottom: '1rem' }}>
                    Transfer <strong>₹{selected?.price}</strong> using GPay, PhonePe, Paytm, or any UPI
                    app to the official ID below.
                  </p>

                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#27272a' }}>
                    Official Gym UPI ID
                  </span>
                  <div className="upi-box">
                    <code>{UPI_ID}</code>
                    <button type="button" className="upi-copy-btn" onClick={handleCopyUpi}>
                      {copied ? 'Copied!' : 'Copy UPI ID'}
                    </button>
                  </div>

                  <p style={{ fontSize: '0.85rem', color: '#5e5b54', lineHeight: 1.55 }}>
                    After completing payment of <strong>₹{selected?.price}</strong> in your UPI app,
                    click <strong>&ldquo;I have paid - Activate Membership&rdquo;</strong> below.
                  </p>

                  {error && (
                    <p className="profile-alert profile-alert--error" style={{ marginTop: '0.85rem' }}>
                      {error}
                    </p>
                  )}

                  <div className="checkout-btn-stack">
                    <button
                      type="button"
                      className="checkout-btn-primary"
                      onClick={handleOpenUpi}
                    >
                      Open UPI App (₹{selected?.price})
                    </button>

                    <button
                      type="button"
                      className="checkout-btn-dark"
                      onClick={handlePaymentSuccess}
                      disabled={submitting}
                    >
                      {submitting ? 'Activating Membership...' : 'I have paid - Activate Membership'}
                    </button>

                    <button type="button" className="checkout-btn-outline" onClick={handleBack}>
                      ← Back to Plans
                    </button>
                  </div>
                </>
              )}
            </div>

            <div className="checkout-card" style={{ background: '#f2efe8' }}>
              <span className="status-card-kicker">ORDER SUMMARY</span>
              <h3 style={{ margin: '0.2rem 0 1rem', color: '#18181b' }}>
                {selected?.name} Membership
              </h3>
              <ul className="schedule-list" style={{ marginBottom: '1rem' }}>
                <li style={{ display: 'flex', justifyContent: 'space-between', padding: '0.55rem 0', borderBottom: '1px solid #e1ddd3' }}>
                  <span>Duration</span>
                  <strong>{selected?.duration} month(s)</strong>
                </li>
                <li style={{ display: 'flex', justifyContent: 'space-between', padding: '0.55rem 0', borderBottom: '1px solid #e1ddd3' }}>
                  <span>Plan Access</span>
                  <strong>All Facilities</strong>
                </li>
                <li style={{ display: 'flex', justifyContent: 'space-between', padding: '0.55rem 0', borderBottom: '1px solid #e1ddd3' }}>
                  <span>Payment Method</span>
                  <strong>{method === 'razorpay' ? 'Razorpay Checkout' : 'Manual UPI'}</strong>
                </li>
                <li style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0 0', fontSize: '1.05rem' }}>
                  <span>Total Payable</span>
                  <strong style={{ color: 'var(--primary)' }}>₹{selected?.price}</strong>
                </li>
              </ul>
              <p style={{ fontSize: '0.8rem', color: '#64615a', lineHeight: 1.5, margin: 0 }}>
                Need payment help? Call our Phagwara front desk at <strong>8966977389</strong>.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Purchase;
