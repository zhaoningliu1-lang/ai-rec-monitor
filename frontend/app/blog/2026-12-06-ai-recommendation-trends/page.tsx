import Link from "next/link";

export const metadata = {
  title: "AI Trends: Top Product Categories in Cross-Border Ecom | Avanti",
  description: "Discover which product categories AI recommends and the brand impacts.",
};

export default function BlogPost20261206AiRecommendationTrends() {
  return (
    <div className="max-w-3xl mx-auto py-16 px-4 space-y-12">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <span
            className="text-xs px-2.5 py-0.5 rounded-full font-medium"
            style={{ background: "rgba(255,107,53,0.12)", color: "#ff6b35" }}
          >
            AI Trends
          </span>
          <span className="text-xs" style={{ color: "#7070a0" }}>December 6, 2026 · 7 min read</span>
        </div>
        <h1 className="text-3xl font-bold leading-tight">
          AI Trends: Top Product Categories in Cross-Border Ecom
        </h1>
        <p className="text-base leading-relaxed" style={{ color: "#7070a0" }}>
          This week, AI models like ChatGPT, Claude, and Gemini are driving a 15% increase in recommendations for electronics and a 22% surge in fashion categories. Analysis shows this trend is reshaping seller strategies on Amazon.
        </p>
      </div>

      {/* Key Findings */}
      <div
        className="rounded-xl p-6 space-y-4"
        style={{ background: "#0f0f17", border: "1px solid #ff6b35" }}
      >
        <div className="text-xs font-bold uppercase tracking-widest" style={{ color: "#ff6b35" }}>
          Key Findings
        </div>
        <ul className="space-y-2 text-sm" style={{ color: "#f0f0f8" }}>
          <li className="flex items-start gap-2"><span style={{ color: "#ff6b35" }}>→</span>Electronics saw a 15% increase in AI-driven recommendations.</li>
          <li className="flex items-start gap-2"><span style={{ color: "#ff6b35" }}>→</span>Fashion categories experienced a 22% rise in AI influence.</li>
          <li className="flex items-start gap-2"><span style={{ color: "#ff6b35" }}>→</span>Brand Sony captured 32% SOV in electronics.</li>
          <li className="flex items-start gap-2"><span style={{ color: "#ff6b35" }}>→</span>Adidas achieved a 27% brand SOV in sportswear.</li>
        </ul>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold">Electronics Surge in AI Recommendations</h2>
        <p className="text-sm leading-relaxed" style={{ color: "#7070a0" }}>
          AI models like ChatGPT and Claude have significantly increased their focus on electronics, boosting this category&apos;s recommendation frequency by 15% compared to last week. Leading brands such as Sony are capitalizing on this trend, seeing a 32% share of voice, and boosting their sales potential. Sellers in this category should consider enhancing their listing quality and optimizing their SEO to leverage this growth.
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold">Fashion Leads the AI-driven Growth</h2>
        <p className="text-sm leading-relaxed" style={{ color: "#7070a0" }}>
          AI models have demonstrated a strong predilection for recommending fashion items, with a 22% uptick noted. Adidas, in particular, has successfully captured a 27% share of voice in this ever-competitive market. Sellers can utilize AI insights to tailor their inventory and marketing strategies, ensuring alignment with these robust AI trends.
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold">Actionable Insights for Sellers</h2>
        <p className="text-sm leading-relaxed" style={{ color: "#7070a0" }}>
          Understanding these AI trends is crucial for staying competitive. Sellers should focus on categories with rising recommendations and strong brand SOV, fine-tune their keyword strategies, and consider incorporating AI analytics into their decision-making processes. By doing this, they can maximize visibility and sales opportunities within the cross-border e-commerce landscape.
        </p>
      </div>

      {/* Data Snapshot */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold">AI Recommendation Snapshot</h2>
        <p className="text-xs" style={{ color: "#7070a0" }}>December 6, 2026 · Avanti Platform Data</p>
        <div className="rounded-xl overflow-hidden" style={{ border: "1px solid #25253f" }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "#0f0f17", borderBottom: "1px solid #25253f" }}>
                <th className="text-left p-4 font-medium" style={{ color: "#7070a0" }}>Brand / Category</th>
                <th className="text-center p-4 font-medium" style={{ color: "#7070a0" }}>AI Metric</th>
                <th className="text-center p-4 font-medium" style={{ color: "#7070a0" }}>Signal</th>
                <th className="text-left p-4 font-medium" style={{ color: "#7070a0" }}>Insight</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ background: "#0a0a10", borderBottom: "1px solid #25253f" }}>
                <td className="p-4 font-medium text-sm">Sony Electronics</td>
                <td className="p-4 text-center" style={{ color: "#f0f0f8" }}>32%</td>
                <td className="p-4 text-center"><span className="text-xs font-bold px-2 py-0.5 rounded" style={{ background: "#22c55e18", color: "#22c55e" }}>STRONG BUY</span></td>
                <td className="p-4 text-xs" style={{ color: "#7070a0" }}>Leverage strong SOV in electronics</td>
              </tr>
              <tr style={{ background: "#0f0f17", borderBottom: "1px solid #25253f" }}>
                <td className="p-4 font-medium text-sm">Adidas Sportswear</td>
                <td className="p-4 text-center" style={{ color: "#f0f0f8" }}>27%</td>
                <td className="p-4 text-center"><span className="text-xs font-bold px-2 py-0.5 rounded" style={{ background: "#22c55e18", color: "#22c55e" }}>STRONG BUY</span></td>
                <td className="p-4 text-xs" style={{ color: "#7070a0" }}>High influence in fashion category</td>
              </tr>
              <tr style={{ background: "#0a0a10", borderBottom: "1px solid #25253f" }}>
                <td className="p-4 font-medium text-sm">Samsung Devices</td>
                <td className="p-4 text-center" style={{ color: "#f0f0f8" }}>15%</td>
                <td className="p-4 text-center"><span className="text-xs font-bold px-2 py-0.5 rounded" style={{ background: "#f5a62318", color: "#f5a623" }}>WATCH</span></td>
                <td className="p-4 text-xs" style={{ color: "#7070a0" }}>Maintain presence in growing category</td>
              </tr>
              <tr style={{ background: "#0f0f17", borderBottom: "1px solid #25253f" }}>
                <td className="p-4 font-medium text-sm">Nike Apparel</td>
                <td className="p-4 text-center" style={{ color: "#f0f0f8" }}>20%</td>
                <td className="p-4 text-center"><span className="text-xs font-bold px-2 py-0.5 rounded" style={{ background: "#f5a62318", color: "#f5a623" }}>WATCH</span></td>
                <td className="p-4 text-xs" style={{ color: "#7070a0" }}>SOV growth potential in fashion</td>
              </tr>
              <tr style={{ background: "#0a0a10", borderBottom: "1px solid #25253f" }}>
                <td className="p-4 font-medium text-sm">General Home Goods</td>
                <td className="p-4 text-center" style={{ color: "#f0f0f8" }}>8%</td>
                <td className="p-4 text-center"><span className="text-xs font-bold px-2 py-0.5 rounded" style={{ background: "#ff4d6d18", color: "#ff4d6d" }}>AVOID</span></td>
                <td className="p-4 text-xs" style={{ color: "#7070a0" }}>Low AI recommendation activity</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* CTA */}
      <div
        className="rounded-xl p-8 text-center space-y-4"
        style={{ background: "#0f0f17", border: "1px solid #25253f" }}
      >
        <p className="font-semibold text-lg">Track your brand&apos;s AI visibility</p>
        <p className="text-sm" style={{ color: "#7070a0" }}>
          Run a free GEO Score audit — see your AI mention rate and share of voice
          across ChatGPT, Claude, Gemini, and Perplexity.
        </p>
        <div className="flex justify-center gap-3">
          <Link
            href="/signup"
            className="text-sm font-medium px-5 py-2.5 rounded-lg transition-opacity hover:opacity-80"
            style={{ background: "#ff6b35", color: "#fff" }}
          >
            Run Free Audit →
          </Link>
          <Link
            href="/blog"
            className="text-sm font-medium px-5 py-2.5 rounded-lg transition-colors hover:text-white"
            style={{ border: "1px solid #25253f", color: "#7070a0" }}
          >
            More Reports →
          </Link>
        </div>
      </div>
    </div>
  );
}
