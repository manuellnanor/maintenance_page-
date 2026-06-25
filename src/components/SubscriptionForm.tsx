import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, CheckCircle, ArrowRight, Sparkles } from "lucide-react";

export default function SubscriptionForm() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("maintenance_user_subscribed");
    if (saved) {
      setIsSubscribed(true);
    }
  }, []);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError("Please enter your email.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setLoading(true);

    // Simulate sending to database / email queue
    setTimeout(() => {
      setLoading(false);
      setIsSubscribed(true);
      localStorage.setItem("maintenance_user_subscribed", "true");
      localStorage.setItem("maintenance_user_email", email);
    }, 1200);
  };

  const handleUnsubscribe = () => {
    setIsSubscribed(false);
    setEmail("");
    localStorage.removeItem("maintenance_user_subscribed");
    localStorage.removeItem("maintenance_user_email");
  };

  return (
    <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-5 shadow-xs" id="subscription-container">
      <AnimatePresence mode="wait">
        {!isSubscribed ? (
          <motion.div
            key="subscribe-form"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
          >
            <div className="space-y-1.5 text-center sm:text-left">
              <h4 className="font-display font-semibold text-slate-800 text-sm flex items-center justify-center sm:justify-start gap-1.5">
                <Mail className="w-4 h-4 text-blue-500 animate-bounce" />
                Notify Me When Live
              </h4>
              <p className="text-xs text-slate-500">
                Register your email. We'll send you a single, automatic ping as soon as the maintenance period is concluded.
              </p>
            </div>

            <form onSubmit={handleSubscribe} className="space-y-2" id="subscribe-form-element">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="name@example.com"
                  disabled={loading}
                  className={`w-full text-xs bg-slate-50 border rounded-xl pl-3.5 pr-12 py-3 outline-hidden focus:bg-white focus:ring-2 transition ${
                    error
                      ? "border-red-300 focus:ring-red-100"
                      : "border-slate-200 focus:ring-blue-100 focus:border-blue-400"
                  }`}
                  id="input-subscriber-email"
                />
                
                <button
                  type="submit"
                  disabled={loading}
                  className="absolute right-1.5 top-1.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white p-2 rounded-lg transition disabled:bg-blue-400 flex items-center justify-center"
                  id="btn-subscribe-submit"
                >
                  {loading ? (
                    <svg className="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                  ) : (
                    <ArrowRight className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-[10px] text-red-500 font-medium ml-1"
                  id="error-subscriber-email"
                >
                  {error}
                </motion.p>
              )}
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="subscribe-success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", damping: 15 }}
            className="flex flex-col items-center text-center p-2"
            id="subscription-success-card"
          >
            <div className="relative mb-3">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.2, 1] }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="w-10 h-10 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500 border border-emerald-100"
              >
                <CheckCircle className="w-5 h-5" />
              </motion.div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute -top-1 -right-1 text-amber-400"
              >
                <Sparkles className="w-3.5 h-3.5" />
              </motion.div>
            </div>

            <h4 className="font-display font-semibold text-slate-800 text-sm">
              Subscription Confirmed!
            </h4>
            <p className="text-[11px] text-slate-500 mt-1 max-w-[280px]">
              We have saved your request ({localStorage.getItem("maintenance_user_email")}). We'll ping you as soon as the updates are completed.
            </p>

            <button
              onClick={handleUnsubscribe}
              className="text-[10px] font-medium text-slate-400 hover:text-slate-600 transition mt-4 underline decoration-dotted underline-offset-2 cursor-pointer"
              id="btn-unsubscribe"
            >
              Cancel notification
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
