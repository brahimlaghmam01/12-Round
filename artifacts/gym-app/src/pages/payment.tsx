import { useSearchParams, Link } from "wouter";
import { ArrowRight, CreditCard, CheckCircle2, Shield, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { fadeUp, stagger } from "@/lib/animations";
import { useLanguage } from "@/lib/i18n";
import { useEffect, useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";

// Initialize Stripe with a test-mode public key
const stripePromise = loadStripe("pk_test_51P2uJpP1G4Y5P7m3U9v8X7z6K5J4H3G2F1E0D9C8B7A6Z5Y4X3W2V1U0T9S8R7Q6P5O4N3M2L1K0J9I8H7G6F5E4D3C2B1A0");

function CheckoutForm({ price, onSuccess, pp }: { price: number; onSuccess: () => void; pp: any }) {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!stripe || !elements) return;

    setProcessing(true);
    setError(null);

    // In a real app, you would fetch the clientSecret from your backend here:
    // const response = await fetch('/api/stripe-payment.php', { method: 'POST', body: JSON.stringify({ amount: price * 100 }) });
    // const { clientSecret } = await response.json();

    // For demonstration, we'll simulate the Stripe confirmation flow
    // In reality, you'd use stripe.confirmCardPayment(clientSecret, ...)
    
    const cardElement = elements.getElement(CardElement);
    if (!cardElement) return;

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: 'card',
      card: cardElement,
    });

    if (error) {
      setError(error.message ?? "An unknown error occurred");
      setProcessing(false);
    } else {
      console.log('[PaymentMethod]', paymentMethod);
      // Simulate backend validation delay
      setTimeout(() => {
        setProcessing(false);
        onSuccess();
      }, 1500);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="p-6 bg-[#1a1a1a] border border-white/10 rounded-2xl shadow-inner group transition-all focus-within:border-amber-500/50">
        <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 group-focus-within:text-amber-400 transition-colors">
          Card details
        </label>
        <CardElement
          options={{
            style: {
              base: {
                fontSize: '16px',
                color: '#ffffff',
                '::placeholder': {
                  color: '#4b5563',
                },
                fontFamily: 'Inter, sans-serif',
              },
              invalid: {
                color: '#ef4444',
              },
            },
          }}
        />
      </div>

      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="flex items-center gap-2 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm"
          >
            <AlertCircle className="h-4 w-4" />
            {error}
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        type="submit"
        disabled={!stripe || processing}
        className="w-full h-16 bg-amber-500 hover:bg-amber-400 disabled:bg-gray-700 text-gray-900 font-black text-xl uppercase tracking-wider rounded-2xl shadow-2xl shadow-amber-500/20 transition-all hover:scale-[1.01] active:scale-[0.99]"
      >
        {processing ? (
          <span className="flex items-center gap-2">
            <svg className="animate-spin h-6 w-6" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            {pp.paying}
          </span>
        ) : (
          <span className="flex items-center gap-2">
            <CreditCard className="h-6 w-6" />
            {pp.payButton}
          </span>
        )}
      </Button>
    </form>
  );
}

export default function PaymentPage() {
  const [searchParams] = useSearchParams();
  const { t } = useLanguage();
  const pp = t.payment_page;
  const [isSuccess, setIsSuccess] = useState(false);

  const type = searchParams.get("type") || "";
  const goal = searchParams.get("goal") || "";
  const sessionType = searchParams.get("sessionType") || "";
  const priceParam = parseInt(searchParams.get("price") || "0");

  const price = priceParam || (type === "reservation" && sessionType === "personal" ? 85 : 99);
  const serviceName = type === "inscription" ? pp.gymInscription : pp.sessionBooking;

  useEffect(() => {
    if (type === "") {
      window.location.href = "/";
    }
  }, [type]);

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-[#0e0e0e] py-20 px-4 flex items-center justify-center">
        <motion.div className="text-center max-w-md" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
          <div className="relative w-32 h-32 mx-auto mb-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", damping: 12, stiffness: 200 }}
              className="absolute inset-0 rounded-full bg-green-500/20 border-4 border-green-500/30"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <CheckCircle2 className="w-16 h-16 text-green-400" />
            </div>
          </div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-black text-white mb-4 uppercase tracking-tight">
            {pp.success}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-gray-400 mb-10 text-lg leading-relaxed">
            Your payment has been successfully processed.<br/>Check your email for your confirmation receipt.
          </motion.p>
          <Link href="/">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-10 py-5 bg-white text-gray-900 font-black rounded-2xl hover:bg-gray-100 text-lg uppercase tracking-wider shadow-xl transition-all">
              {pp.backHome} <ArrowRight className="inline h-5 w-5 ml-2" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0e0e0e] to-[#121212] py-20 px-4">
      <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-10">
        
        {/* Left info column */}
        <motion.div className="lg:col-span-2" variants={stagger(0.1)} initial="hidden" animate="visible">
          <motion.div variants={fadeUp} className="mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 text-[10px] font-black uppercase tracking-widest mb-8">
              <Shield className="h-4 w-4" />
              Secure encrypted payment
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight mb-4 leading-tight">
              {pp.title}
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed">{pp.subtitle}</p>
          </motion.div>

          <motion.div variants={fadeUp} className="bg-[#161616] border border-white/5 rounded-3xl p-8 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
               <CreditCard className="w-24 h-24 text-white" />
            </div>
            <div className="space-y-6 relative z-10">
              <div>
                <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-2">{pp.service}</h3>
                <p className="text-2xl font-black text-white">{serviceName}</p>
              </div>
              <div>
                <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-2">{pp.details}</h3>
                <p className="text-lg text-amber-400 font-bold italic">{goal || "Elite Fitness Program"}</p>
              </div>
              <div className="pt-6 border-t border-white/5 flex justify-between items-baseline">
                <span className="text-sm font-bold text-gray-500 uppercase tracking-widest leading-none">{pp.total}</span>
                <div className="flex items-baseline gap-1 text-5xl font-black text-white">
                  <span className="text-2xl text-amber-500 font-bold">{pp.currency}</span>
                  <span>{price}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right form column */}
        <motion.div 
          className="lg:col-span-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 lg:p-12 shadow-2xl h-fit"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <Elements stripe={stripePromise}>
            <CheckoutForm price={price} onSuccess={() => setIsSuccess(true)} pp={pp} />
          </Elements>
          
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 opacity-30 grayscale blur-[0.5px]">
             <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="Paypal" className="h-4" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg" alt="Stripe" className="h-4" />
          </div>
          <p className="mt-8 text-center text-[10px] text-gray-500 uppercase tracking-widest font-medium">
            Protected by 256-bit SSL encryption
          </p>
        </motion.div>

      </div>
    </div>
  );
}


