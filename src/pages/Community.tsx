import { MessageSquare, Users, TrendingUp, Award } from "lucide-react";
import Footer from "@/sections/Footer";

const features = [
  {
    icon: MessageSquare,
    title: "Discussions",
    description: "Join game-specific forums and connect with fellow players",
    count: "12.5K topics",
  },
  {
    icon: Users,
    title: "Guides",
    description: "Share and discover player-created guides and walkthroughs",
    count: "8.2K guides",
  },
  {
    icon: TrendingUp,
    title: "Reviews",
    description: "Read and write detailed reviews for your favorite games",
    count: "45K reviews",
  },
  {
    icon: Award,
    title: "Achievements",
    description: "Track your progress and show off your gaming milestones",
    count: "2.1M unlocked",
  },
];

export default function Community() {
  return (
    <div className="min-h-screen bg-[#0D0D0D] pt-20">
      <div className="max-w-7xl mx-auto px-6 pb-20">
        <div className="text-center py-16">
          <h1 className="font-['Orbitron'] text-4xl sm:text-5xl font-bold text-white mb-4">
            Community Hub
          </h1>
            <p className="text-[#A0AEC0] text-lg max-w-2xl mx-auto">
            Connect with millions of gamers worldwide. Share your experiences, discover new strategies, and be part of the conversation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-[#16213E]/50 rounded-2xl p-8 border border-white/5 hover:border-[#00D4FF]/20 transition-all group card-hover"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7B2FF7]/20 to-[#00D4FF]/20 flex items-center justify-center mb-4 group-hover:from-[#7B2FF7]/30 group-hover:to-[#00D4FF]/30 transition-all">
                <feature.icon className="w-6 h-6 text-[#00D4FF]" />
              </div>
              <h3 className="font-['Orbitron'] text-lg font-semibold text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-[#A0AEC0] mb-3">{feature.description}</p>
              <span className="text-xs text-[#64748B] font-medium">{feature.count}</span>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/5 rounded-full border border-white/10">
            <Users className="w-5 h-5 text-[#00D4FF]" />
            <span className="text-sm text-[#A0AEC0]">
              <span className="text-white font-semibold">2.4M+</span> active community members
            </span>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
