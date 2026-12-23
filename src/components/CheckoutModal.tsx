import React, { useState } from 'react';
import {
  X,
  Lock,
  ShieldCheck,
  CreditCard,
  CheckCircle2,
  QrCode,
  Printer,
  Truck,
  Mail,
  Zap,
  AlertTriangle,
} from 'lucide-react';
import { Car, ReservationTransaction } from '../types';
import { getDescriptiveCarAlt } from '../config/site';
import { useAuth } from '../context/AuthContext';

interface CheckoutModalProps {
  car: Car | null;
  onClose: () => void;
  onSuccess: (reservation: ReservationTransaction) => void;
  selectedCurrency: 'EUR' | 'USD';
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  car,
  onClose,
  onSuccess,
}) => {
  const { user, addReservation } = useAuth();

  const [paymentType, setPaymentType] = useState<'express' | 'deposit' | 'downpayment'>('express');
  const [paymentMethod, setPaymentMethod] = useState<
    'Advisor Callback / Invoice' | 'SEPA Instant Bank Transfer' | 'Credit Card (Visa/Mastercard)' | 'iDEAL / Klarna'
  >('SEPA Instant Bank Transfer');

  const [customerName, setCustomerName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState('+31 ');
  const [city, setCity] = useState(user?.city || 'Amsterdam');
  const [country, setCountry] = useState(user?.country || 'Netherlands');
  const [postalCode, setPostalCode] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [orderNotes, setOrderNotes] = useState('');

  // Card details (only required when paying by Card)
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8821');
  const [cardExpiry, setCardExpiry] = useState('08/28');
  const [cardCvc, setCardCvc] = useState('782');

  // SEPA details (only required when paying by SEPA)
  const [iban, setIban] = useState('NL91 INGB 0002 4455 88');
  const [bic, setBic] = useState('INGBNL2A');

  const [homeDeliverySelected, setHomeDeliverySelected] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [completedReservation, setCompletedReservation] = useState<ReservationTransaction | null>(null);
  const [emailDeliveryStatus, setEmailDeliveryStatus] = useState<{ sent: boolean; message: string } | null>(null);

  if (!car) return null;

  const depositFee = 500;
  const downPaymentAmount = Math.round(car.priceEur * 0.1);
  const homeDeliveryFee = homeDeliverySelected ? 490 : 0;
  const baseDue =
    paymentType === 'express' ? 0 : paymentType === 'deposit' ? depositFee : downPaymentAmount;
  const totalDueToday = baseDue + (paymentType === 'express' ? 0 : homeDeliveryFee);

  const resolvedPaymentType: ReservationTransaction['paymentType'] =
    paymentType === 'express'
      ? 'Express Order Request (€0 Due Now)'
      : paymentType === 'deposit'
        ? 'Holding Deposit (€500)'
        : 'Direct Purchase / Down Payment';

  const resolvedPaymentMethod: ReservationTransaction['paymentMethod'] =
    paymentType === 'express' ? 'Advisor Callback / Invoice' : paymentMethod;

  const handleProcessPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setEmailDeliveryStatus(null);

    const safeName = customerName.trim() || 'Verified Buyer';
    const safeEmail = email.trim();

    const newReservation = addReservation({
      carId: car.id,
      carName: car.name,
      carPrice: car.priceEur,
      depositAmount: baseDue,
      paymentType: resolvedPaymentType,
      paymentMethod: resolvedPaymentMethod,
      customerName: safeName,
      email: safeEmail,
      phone: phone.trim(),
      city: city.trim() || 'Amsterdam',
      country,
      postalCode: postalCode.trim(),
      tuvPackageIncluded: true,
      homeDeliverySelected,
      totalPaid: totalDueToday,
    });

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'reservation',
          referenceId: newReservation.id,
          carName: car.name,
          carVin: car.vin,
          carPriceEur: car.priceEur,
          customerName: safeName,
          email: safeEmail,
          phone: phone.trim(),
          paymentType: resolvedPaymentType,
          paymentMethod: resolvedPaymentMethod,
          totalPaidEur: totalDueToday,
          streetAddress: streetAddress.trim(),
          postalCode: postalCode.trim(),
          city: city.trim(),
          country,
          homeDeliverySelected,
          message: orderNotes.trim() || undefined,
        }),
      });

      const data = (await response.json().catch(() => null)) as { ok?: boolean; message?: string } | null;

      if (response.ok && data?.ok) {
        setEmailDeliveryStatus({
          sent: true,
          message: `Order sent to Global Auto Drive Sales (sales@rs4cars.com) & confirmation sent to ${safeEmail}.`,
        });
      } else {
        setEmailDeliveryStatus({
          sent: false,
          message:
            data?.message ||
            'Your order is saved here, but automatic Zoho Mail delivery could not connect on this server.',
        });
      }
    } catch {
      setEmailDeliveryStatus({
        sent: false,
        message: 'Could not reach /api/send-email. Use the direct email button below to send via your mail app.',
      });
    }

    setIsProcessing(false);
    setCompletedReservation(newReservation);
    onSuccess(newReservation);
  };

  const mailtoSubject = encodeURIComponent(
    `Vehicle Order (${completedReservation?.id || 'NEW'}): ${car.name}`
  );
  const mailtoBody = encodeURIComponent(
    `Hello Global Auto Drive Team,\n\nI would like to order:\nVehicle: ${car.name}\nVIN: ${car.vin}\nPrice: €${car.priceEur.toLocaleString('nl-NL')}\nOption: ${resolvedPaymentType}\nDoorstep EU Delivery: ${homeDeliverySelected ? 'Yes (+€490)' : 'No'}\n\nBuyer Details:\nName: ${customerName}\nEmail: ${email}\nPhone: ${phone}\nCountry: ${country}\nNotes: ${orderNotes || 'N/A'}`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in">
      <div className="relative w-full max-w-2xl bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[95vh] flex flex-col">
        {/* Header */}
        <div className="bg-neutral-950 border-b border-neutral-800 px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
              <Zap className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h3 className="text-xs sm:text-sm font-bold text-white flex flex-wrap items-center gap-1.5">
                <span className="truncate">Fast Vehicle Order & Reservation</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 font-mono whitespace-nowrap">
                  Pan-EU Direct
                </span>
              </h3>
              <p className="text-[11px] text-neutral-400 font-mono truncate">
                Global Auto Drive • Amsterdam & Rotterdam Hub
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 min-w-[40px] min-h-[40px] flex items-center justify-center shrink-0"
            aria-label="Close checkout"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Success Confirmation View */}
        {completedReservation ? (
          <div className="p-5 sm:p-8 overflow-y-auto text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold">
                Order Registered
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-1">
                Vehicle Order & Reservation Confirmation
              </h2>
              <p className="text-xs text-neutral-300 mt-1">
                Reference: <strong className="text-amber-400 font-mono">{completedReservation.id}</strong>
              </p>
            </div>

            {/* Real Zoho Mail Delivery Status Banner */}
            {emailDeliveryStatus && (
              <div
                className={`p-3.5 rounded-xl border text-left text-xs flex items-start gap-2.5 ${
                  emailDeliveryStatus.sent
                    ? 'bg-emerald-950/50 border-emerald-800 text-emerald-200'
                    : 'bg-amber-950/50 border-amber-700 text-amber-200'
                }`}
              >
                {emailDeliveryStatus.sent ? (
                  <Mail className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                )}
                <div className="space-y-2 flex-1">
                  <p className="leading-relaxed">{emailDeliveryStatus.message}</p>
                  {!emailDeliveryStatus.sent && (
                    <a
                      href={`mailto:sales@rs4cars.com?subject=${mailtoSubject}&body=${mailtoBody}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 text-neutral-950 font-bold text-[11px] hover:bg-amber-400 transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Send Order via Email App (sales@rs4cars.com)</span>
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Official Certificate Card */}
            <div className="p-5 rounded-xl bg-neutral-950 border border-neutral-800 text-left text-xs space-y-3 font-sans">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
                <div>
                  <p className="text-neutral-400 text-[11px]">Vehicle Selected</p>
                  <p className="text-sm font-bold text-white">{car.name}</p>
                  <p className="text-[10px] text-neutral-400 font-mono">VIN: {car.vin}</p>
                </div>
                <div className="p-2 rounded bg-white text-black text-center font-mono shrink-0">
                  <QrCode className="w-10 h-10" />
                  <span className="text-[8px] font-bold block mt-0.5">VERIFIED</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-neutral-400 block text-[11px]">Dealership</span>
                  <span className="text-white font-medium">Global Auto Drive Europe B.V.</span>
                  <span className="text-neutral-400 text-[10px] block">Arena Boulevard 220, Amsterdam</span>
                </div>

                <div>
                  <span className="text-neutral-400 block text-[11px]">Buyer</span>
                  <span className="text-white font-medium">{customerName}</span>
                  <span className="text-neutral-400 text-[10px] block">{email} • {country}</span>
                </div>

                <div>
                  <span className="text-neutral-400 block text-[11px]">Order Mode</span>
                  <span className="text-neutral-200">{completedReservation.paymentType}</span>
                  <span className="text-emerald-400 text-[10px] block">{completedReservation.paymentMethod}</span>
                </div>

                <div>
                  <span className="text-neutral-400 block text-[11px]">Due Today</span>
                  <span className="text-lg font-bold text-amber-400 font-mono">
                    €{completedReservation.totalPaid.toLocaleString('nl-NL')}
                  </span>
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-[11px] text-neutral-300">
                <p className="flex items-center gap-1.5 text-emerald-400 font-semibold mb-0.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  RDW & EU CoC (WVTA) Homologation Included
                </p>
                Our Amsterdam European sales specialist will contact you shortly with the official pro-forma invoice, RDW/CoC dossier, and collection or EU delivery schedule.
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-semibold flex items-center gap-2 border border-neutral-700 transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Order Confirmation</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-bold transition-all"
              >
                Done & Return to Showroom
              </button>
            </div>
          </div>
        ) : (
          /* Streamlined Order Form */
          <form onSubmit={handleProcessPayment} className="p-4 sm:p-6 overflow-y-auto space-y-4">
            {/* Selected Car Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 p-3 rounded-xl bg-neutral-950 border border-neutral-800">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={car.images.exteriorFront}
                  alt={getDescriptiveCarAlt(car, 'front view')}
                  className="w-16 h-12 rounded-lg object-cover shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-white truncate">{car.name}</h4>
                  <p className="text-[11px] text-neutral-400 font-mono">
                    €{car.priceEur.toLocaleString('nl-NL')} (incl. 21% NL BTW / 0% EU B2B)
                  </p>
                </div>
              </div>
              <span className="text-[10px] text-amber-400 bg-amber-500/10 px-2 py-1 rounded font-mono font-bold whitespace-nowrap">
                {car.region}
              </span>
            </div>

            {/* Step 1: Order Option (3 clear choices, Express €0 default) */}
            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-2">
                1. Choose How You Want to Order
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => setPaymentType('express')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    paymentType === 'express'
                      ? 'bg-amber-500/15 border-amber-500 text-white'
                      : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-bold">Express Order</span>
                    <span className="text-xs font-mono font-bold text-emerald-400">€0 Now</span>
                  </div>
                  <p className="text-[10px] text-neutral-400 mt-1 leading-snug">
                    No card needed. Receive pro-forma invoice & advisor call in 2h.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentType('deposit')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    paymentType === 'deposit'
                      ? 'bg-amber-500/15 border-amber-500 text-white'
                      : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-bold">7-Day Hold</span>
                    <span className="text-xs font-mono font-bold text-amber-400">€500</span>
                  </div>
                  <p className="text-[10px] text-neutral-400 mt-1 leading-snug">
                    100% refundable escrow deposit locks the vehicle exclusively.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentType('downpayment')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    paymentType === 'downpayment'
                      ? 'bg-amber-500/15 border-amber-500 text-white'
                      : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-bold">10% Contract</span>
                    <span className="text-xs font-mono font-bold text-amber-400">
                      €{downPaymentAmount.toLocaleString('nl-NL')}
                    </span>
                  </div>
                  <p className="text-[10px] text-neutral-400 mt-1 leading-snug">
                    Priority RDW / EU CoC prep & purchase agreement.
                  </p>
                </button>
              </div>
            </div>

            {/* Step 2: Essential Buyer Contact Details */}
            <div className="space-y-3">
              <label className="block text-xs font-semibold text-neutral-300">
                2. Your Contact Details
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Full Name / Company Name *"
                  className="w-full min-h-[42px] bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-white text-xs focus:border-amber-500 focus:outline-none"
                  required
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address for Confirmation *"
                  className="w-full min-h-[42px] bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-white text-xs focus:border-amber-500 focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone / WhatsApp (e.g. +31 6 12345678) *"
                  className="w-full min-h-[42px] bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-white text-xs font-mono focus:border-amber-500 focus:outline-none"
                  required
                />
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full min-h-[42px] bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-white text-xs focus:border-amber-500 focus:outline-none"
                >
                  <option value="Netherlands">Netherlands (Nederland)</option>
                  <option value="Belgium">Belgium (België / Belgique)</option>
                  <option value="Germany">Germany (Deutschland)</option>
                  <option value="France">France</option>
                  <option value="Luxembourg">Luxembourg</option>
                  <option value="Austria">Austria (Österreich)</option>
                  <option value="Switzerland">Switzerland (Schweiz / Suisse)</option>
                  <option value="Italy">Italy (Italia)</option>
                  <option value="Spain">Spain (España)</option>
                  <option value="Portugal">Portugal</option>
                  <option value="Sweden">Sweden (Sverige)</option>
                  <option value="Denmark">Denmark (Danmark)</option>
                  <option value="Norway">Norway (Norge)</option>
                  <option value="Poland">Poland (Polska)</option>
                  <option value="Ireland">Ireland</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="Czech Republic">Czech Republic</option>
                </select>
              </div>
            </div>

            {/* Optional Doorstep EU Delivery Toggle */}
            <label className="p-3 rounded-xl bg-neutral-950 border border-neutral-800 flex items-center justify-between gap-3 cursor-pointer">
              <div className="flex items-center gap-2 text-xs">
                <Truck className="w-4 h-4 text-blue-400 shrink-0" />
                <div>
                  <span className="font-semibold text-white">Request Enclosed Doorstep EU Delivery</span>
                  <p className="text-[10px] text-neutral-400">
                    Optional insured delivery anywhere in Europe (+€490 on final invoice)
                  </p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={homeDeliverySelected}
                onChange={(e) => setHomeDeliverySelected(e.target.checked)}
                className="w-4 h-4 accent-amber-500 cursor-pointer shrink-0"
              />
            </label>

            {/* Show delivery address fields only when delivery is checked or paid contract selected */}
            {(homeDeliverySelected || paymentType !== 'express') && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                <input
                  type="text"
                  value={streetAddress}
                  onChange={(e) => setStreetAddress(e.target.value)}
                  placeholder="Street & House No. (Optional)"
                  className="w-full min-h-[40px] bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-white text-xs focus:border-amber-500 focus:outline-none"
                />
                <input
                  type="text"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="Postcode"
                  className="w-full min-h-[40px] bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-white text-xs font-mono focus:border-amber-500 focus:outline-none"
                />
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City"
                  className="w-full min-h-[40px] bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-white text-xs focus:border-amber-500 focus:outline-none"
                />
              </div>
            )}

            {/* Payment Method Selector (Only shown for €500 Deposit or 10% Down Payment) */}
            {paymentType !== 'express' && (
              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-2">
                  Choose Escrow Payment Method
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs mb-3">
                  {[
                    'SEPA Instant Bank Transfer',
                    'Credit Card (Visa/Mastercard)',
                    'iDEAL / Klarna',
                  ].map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method as any)}
                      className={`p-2.5 min-h-[42px] rounded-lg font-medium border text-center transition-all ${
                        paymentMethod === method
                          ? 'bg-neutral-800 border-amber-500 text-amber-400 font-bold'
                          : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:text-white'
                      }`}
                    >
                      {method.split(' ')[0]}
                    </button>
                  ))}
                </div>

                {paymentMethod === 'SEPA Instant Bank Transfer' && (
                  <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800 text-xs space-y-2">
                    <div className="flex items-center justify-between text-[11px] text-neutral-400">
                      <span>Direct SEPA Instant Transfer</span>
                      <span className="text-emerald-400">Zero Fees</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={iban}
                        onChange={(e) => setIban(e.target.value)}
                        placeholder="Your IBAN (e.g. NL91...)"
                        className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2 text-white font-mono text-xs focus:border-amber-500 focus:outline-none"
                        required
                      />
                      <input
                        type="text"
                        value={bic}
                        onChange={(e) => setBic(e.target.value)}
                        placeholder="BIC / Swift Code"
                        className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2 text-white font-mono text-xs focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                {paymentMethod === 'Credit Card (Visa/Mastercard)' && (
                  <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800 text-xs space-y-2">
                    <div className="flex items-center justify-between text-[11px] text-neutral-400">
                      <span className="flex items-center gap-1">
                        <CreditCard className="w-3.5 h-3.5" />
                        <span>Encrypted Card Entry</span>
                      </span>
                      <span className="text-neutral-400">Visa, Mastercard, Amex</span>
                    </div>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="Card Number"
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2 text-white font-mono text-xs focus:border-amber-500 focus:outline-none"
                      required
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="MM/YY"
                        className="bg-neutral-900 border border-neutral-800 rounded-lg p-2 text-white font-mono text-xs"
                        required
                      />
                      <input
                        type="text"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        placeholder="CVC"
                        className="bg-neutral-900 border border-neutral-800 rounded-lg p-2 text-white font-mono text-xs"
                        required
                      />
                    </div>
                  </div>
                )}

                {paymentMethod === 'iDEAL / Klarna' && (
                  <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800 text-xs text-neutral-300">
                    <p className="font-semibold text-white mb-0.5">Instant European Authorization (iDEAL / Klarna)</p>
                    You will receive a secure payment link from our Amsterdam desk to complete authorization.
                  </div>
                )}
              </div>
            )}

            {/* Optional Order Notes */}
            <div>
              <input
                type="text"
                value={orderNotes}
                onChange={(e) => setOrderNotes(e.target.value)}
                placeholder="Optional: EU B2B VAT number, trade-in vehicle, or delivery timing..."
                className="w-full min-h-[40px] bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-white text-xs focus:border-amber-500 focus:outline-none"
              />
            </div>

            {/* Total Due & Submit */}
            <div className="pt-3 border-t border-neutral-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <div>
                <p className="text-[11px] text-neutral-400">
                  {paymentType === 'express' ? 'No Payment Required Now' : 'Amount Due Today'}
                </p>
                <p className="text-2xl font-extrabold text-amber-400 font-mono">
                  €{totalDueToday.toLocaleString('nl-NL')}
                </p>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="px-6 py-3 min-h-[44px] rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition-all whitespace-nowrap"
              >
                {isProcessing ? (
                  <span>Submitting Order & Sending Email...</span>
                ) : paymentType === 'express' ? (
                  <>
                    <Zap className="w-3.5 h-3.5" />
                    <span>Place Express Order Now</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-3.5 h-3.5" />
                    <span>Authorize €{totalDueToday.toLocaleString('nl-NL')} & Hold Car</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
