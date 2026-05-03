export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          HR &amp; Hiring Tool
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Schedule interviews across<br />
          <span className="text-[#58a6ff]">any time zone, automatically</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          InterviewSync finds the perfect slot for your entire interview panel and candidate — no back-and-forth emails, no timezone confusion. Just one link, and it&apos;s done.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Start Free Trial — $15/mo
          </a>
          <a
            href="#how-it-works"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-4 rounded-lg text-lg transition-colors"
          >
            See How It Works
          </a>
        </div>
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-xl mx-auto text-center" id="how-it-works">
          {[
            { icon: '📅', label: 'Collect availability from all interviewers' },
            { icon: '🌍', label: 'Smart timezone overlap detection' },
            { icon: '✅', label: 'Auto-send calendar invites to everyone' }
          ].map((step, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <span className="text-3xl">{step.icon}</span>
              <p className="text-sm text-[#8b949e]">{step.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-sm mb-2">Pro Plan</p>
          <div className="text-5xl font-bold text-white mb-1">$15</div>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited interview scheduling',
              'Up to 20 interviewers per panel',
              'Automatic timezone detection',
              'Google &amp; Outlook calendar sync',
              'Candidate self-scheduling link',
              'Email &amp; Slack notifications',
              'Priority support'
            ].map((feature, i) => (
              <li key={i} className="flex items-center gap-3 text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span dangerouslySetInnerHTML={{ __html: feature }} />
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-4 rounded-lg text-lg transition-colors"
          >
            Get Started — $15/mo
          </a>
          <p className="text-xs text-[#8b949e] mt-4">7-day free trial. Cancel anytime.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: 'How does timezone detection work?',
              a: 'InterviewSync automatically detects each participant\'s timezone from their calendar or browser settings. It then finds overlapping windows where everyone is available during business hours in their local time.'
            },
            {
              q: 'Can candidates self-schedule without creating an account?',
              a: 'Yes. Candidates receive a unique scheduling link and can pick from available slots without signing up. Their selection instantly updates all interviewers\' calendars.'
            },
            {
              q: 'What calendar integrations are supported?',
              a: 'InterviewSync integrates with Google Calendar and Microsoft Outlook. More integrations including Apple Calendar and iCal are on the roadmap.'
            }
          ].map((item, i) => (
            <div key={i} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-[#8b949e] text-sm">
        &copy; {new Date().getFullYear()} InterviewSync. All rights reserved.
      </footer>
    </main>
  )
}
