export default function Home() {
  const faqs = [
    {
      q: "What metrics does the tracker monitor?",
      a: "Runway (months), MoM growth rate, burn multiple, ARR, and a real-time probability score for hitting your next Series A or B milestone — all pulled from your connected financial and analytics APIs."
    },
    {
      q: "Which integrations are supported?",
      a: "Stripe, QuickBooks, Xero, Plaid, Mixpanel, and Segment. New integrations are added every month based on subscriber requests."
    },
    {
      q: "Can I share the dashboard with my investors?",
      a: "Yes. Every account includes a read-only investor view link you can share without giving login access."
    }
  ];

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] font-medium tracking-wide uppercase">
          For Founders &amp; CFOs
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Know Exactly When You&apos;ll Hit Your{" "}
          <span className="text-[#58a6ff]">Next Funding Milestone</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Connect your financial and analytics tools in minutes. Get a live dashboard showing runway, growth rate, burn multiple, and a probability score for closing your Series A or B — updated automatically every day.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block px-8 py-4 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold text-base hover:bg-[#79b8ff] transition-colors"
        >
          Start Tracking — $99/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">Cancel anytime. No setup fees.</p>

        {/* Metric preview strip */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
          {[
            { label: "Runway", value: "14 mo", delta: "+2 mo" },
            { label: "MoM Growth", value: "18%", delta: "+3 pp" },
            { label: "Burn Multiple", value: "1.4×", delta: "-0.2" },
            { label: "Series A Prob.", value: "73%", delta: "+5%" }
          ].map((m) => (
            <div key={m.label} className="rounded-xl bg-[#161b22] border border-[#30363d] p-4">
              <p className="text-xs text-[#6e7681] mb-1">{m.label}</p>
              <p className="text-2xl font-bold text-white">{m.value}</p>
              <p className="text-xs text-[#3fb950] mt-1">{m.delta} this month</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="rounded-2xl bg-[#161b22] border border-[#58a6ff] p-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-lg font-semibold text-white">Pro</span>
            <span className="text-xs px-2 py-1 rounded-full bg-[#58a6ff]/10 text-[#58a6ff] font-medium">Most Popular</span>
          </div>
          <p className="text-4xl font-bold text-white mb-1">$99<span className="text-base font-normal text-[#8b949e]">/mo</span></p>
          <p className="text-sm text-[#6e7681] mb-6">Everything you need to reach your next round</p>
          <ul className="space-y-3 mb-8">
            {[
              "Live runway & burn multiple dashboard",
              "Series A/B probability scoring",
              "Stripe, Plaid, QuickBooks & more integrations",
              "Daily automated metric refresh",
              "Read-only investor share link",
              "Email alerts when metrics shift"
            ].map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#3fb950] mt-0.5">✓</span>
                {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full text-center px-6 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold hover:bg-[#79b8ff] transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((item) => (
            <div key={item.q} className="rounded-xl bg-[#161b22] border border-[#30363d] p-6">
              <p className="font-semibold text-white mb-2">{item.q}</p>
              <p className="text-sm text-[#8b949e] leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] py-8 text-center text-xs text-[#6e7681]">
        © {new Date().getFullYear()} Startup Funding Milestone Tracker. All rights reserved.
      </footer>
    </main>
  );
}
