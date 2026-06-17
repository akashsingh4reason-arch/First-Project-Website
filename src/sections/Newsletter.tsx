import { useState } from "react";
import { Send, Check } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <section className="py-20 bg-[#0D0D0D] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full bg-gradient-to-r from-[#7B2FF7]/10 to-[#00D4FF]/10 blur-[120px]" />
      </div>

      <div className="max-w-2xl mx-auto px-6 text-center relative z-10">
        <h2 className="font-['Orbitron'] text-3xl sm:text-4xl font-bold text-white mb-4">
          Never Miss a Drop
        </h2>
        <p className="text-[#A0AEC0] mb-8">
          Get notified about new releases, sales, and exclusive deals.
        </p>

        {subscribed ? (
          <div className="flex items-center justify-center gap-2 text-[#00D4FF]">
            <Check className="w-5 h-5" />
            <span className="font-medium">You are subscribed!</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 bg-[#16213E] border border-white/10 rounded-xl px-5 py-3.5 text-white placeholder-[#64748B] focus:outline-none focus:border-[#00D4FF]/50 focus:ring-1 focus:ring-[#00D4FF]/20 transition-all"
            />
            <button
              type="submit"
              className="px-8 py-3.5 bg-gradient-to-r from-[#7B2FF7] to-[#00D4FF] text-white font-semibold rounded-full hover:shadow-[0_0_30px_rgba(0,212,255,0.3)] transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
