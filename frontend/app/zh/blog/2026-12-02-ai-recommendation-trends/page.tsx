import Link from "next/link";

export const metadata = {
  title: "AI推荐趋势：本周跨境电商热门品类 | Avanti",
  description: "了解本周跨境电商中AI模型最推荐哪些产品类，以及品牌SOV数据的具体卖家影响。",
};

export default function BlogPost20261202AiRecommendationTrendsZh() {
  return (
    <div className="max-w-3xl mx-auto py-16 px-4 space-y-12">
      {/* 头部 */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <span
            className="text-xs px-2.5 py-0.5 rounded-full font-medium"
            style={{ background: "rgba(255,107,53,0.12)", color: "#ff6b35" }}
          >
            AI趋势
          </span>
          <span className="text-xs" style={{ color: "#7070a0" }}>2026年12月2日 · 6 分钟阅读</span>
        </div>
        <h1 className="text-3xl font-bold leading-tight">
          AI推荐趋势：本周跨境电商热门品类
        </h1>
        <p className="text-base leading-relaxed" style={{ color: "#7070a0" }}>
          本周，AI模型如ChatGPT和Gemini突出推荐鞋类和电子产品，推荐份额分别为28%和31%。AI驱动的洞察为跨境电商卖家提供竞争优势。
        </p>
      </div>

      {/* 关键发现 */}
      <div
        className="rounded-xl p-6 space-y-4"
        style={{ background: "#0f0f17", border: "1px solid #ff6b35" }}
      >
        <div className="text-xs font-bold uppercase tracking-widest" style={{ color: "#ff6b35" }}>
          关键发现
        </div>
        <ul className="space-y-2 text-sm" style={{ color: "#f0f0f8" }}>
          <li className="flex items-start gap-2"><span style={{ color: "#ff6b35" }}>→</span>鞋类以28%的AI推荐份额领先。</li>
          <li className="flex items-start gap-2"><span style={{ color: "#ff6b35" }}>→</span>电子产品在电商平台的SOV达到31%。</li>
          <li className="flex items-start gap-2"><span style={{ color: "#ff6b35" }}>→</span>Perplexity AI模型推动运动用品曝光率增长19%。</li>
          <li className="flex items-start gap-2"><span style={{ color: "#ff6b35" }}>→</span>家庭用品本周获得22%的AI推动促销提升。</li>
        </ul>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold">AI推荐的热门品类</h2>
        <p className="text-sm leading-relaxed" style={{ color: "#7070a0" }}>
          ChatGPT和Claude等AI模型显著推荐鞋类和电子产品，推荐份额分别达到28%和31%。这种增长表明，尤其在假日购物季期间，专注于这些类别的卖家有望获得重大商机。
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold">品牌SOV数据分析</h2>
        <p className="text-sm leading-relaxed" style={{ color: "#7070a0" }}>
          我们的监测表明，三星和耐克在SOV中领先，分别占据18%和22%。这种主导地位得益于与AI平台的战略合作，提高了跨境品牌的可见度。对于卖家而言，这表明需要明智地将营销资源分配到被领先AI模型推荐的平台上。
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold">对电商卖家的影响</h2>
        <p className="text-sm leading-relaxed" style={{ color: "#7070a0" }}>
          对于电商卖家，利用AI推荐可能是获得可见度与落后的关键区别。强调如电子产品和运动用品等趋势类别（后者增幅达19%）可转化为更高的转化率。此外，卖家可通过AI洞察优化商品信息，抓住家庭用品22%的AI推动促销增长。
        </p>
      </div>

      {/* 数据快照 */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold">AI 推荐数据快照</h2>
        <p className="text-xs" style={{ color: "#7070a0" }}>2026年12月2日 · Avanti 平台数据</p>
        <div className="rounded-xl overflow-hidden" style={{ border: "1px solid #25253f" }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "#0f0f17", borderBottom: "1px solid #25253f" }}>
                <th className="text-left p-4 font-medium" style={{ color: "#7070a0" }}>品牌 / 品类</th>
                <th className="text-center p-4 font-medium" style={{ color: "#7070a0" }}>AI 指标</th>
                <th className="text-center p-4 font-medium" style={{ color: "#7070a0" }}>信号</th>
                <th className="text-left p-4 font-medium" style={{ color: "#7070a0" }}>洞察</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ background: "#0a0a10", borderBottom: "1px solid #25253f" }}>
                <td className="p-4 font-medium text-sm">鞋类</td>
                <td className="p-4 text-center" style={{ color: "#f0f0f8" }}>28%</td>
                <td className="p-4 text-center"><span className="text-xs font-bold px-2 py-0.5 rounded" style={{ background: "#22c55e18", color: "#22c55e" }}>强势买入</span></td>
                <td className="p-4 text-xs" style={{ color: "#7070a0" }}>AI模型将鞋类推为畅销类目。</td>
              </tr>
              <tr style={{ background: "#0f0f17", borderBottom: "1px solid #25253f" }}>
                <td className="p-4 font-medium text-sm">电子产品</td>
                <td className="p-4 text-center" style={{ color: "#f0f0f8" }}>31%</td>
                <td className="p-4 text-center"><span className="text-xs font-bold px-2 py-0.5 rounded" style={{ background: "#22c55e18", color: "#22c55e" }}>强势买入</span></td>
                <td className="p-4 text-xs" style={{ color: "#7070a0" }}>电子产品高AI推荐份额。</td>
              </tr>
              <tr style={{ background: "#0a0a10", borderBottom: "1px solid #25253f" }}>
                <td className="p-4 font-medium text-sm">运动用品</td>
                <td className="p-4 text-center" style={{ color: "#f0f0f8" }}>19%</td>
                <td className="p-4 text-center"><span className="text-xs font-bold px-2 py-0.5 rounded" style={{ background: "#f5a62318", color: "#f5a623" }}>观望</span></td>
                <td className="p-4 text-xs" style={{ color: "#7070a0" }}>可见度中等增加。</td>
              </tr>
              <tr style={{ background: "#0f0f17", borderBottom: "1px solid #25253f" }}>
                <td className="p-4 font-medium text-sm">家庭用品</td>
                <td className="p-4 text-center" style={{ color: "#f0f0f8" }}>22%</td>
                <td className="p-4 text-center"><span className="text-xs font-bold px-2 py-0.5 rounded" style={{ background: "#22c55e18", color: "#22c55e" }}>强势买入</span></td>
                <td className="p-4 text-xs" style={{ color: "#7070a0" }}>显著AI推动促销提升。</td>
              </tr>
              <tr style={{ background: "#0a0a10", borderBottom: "1px solid #25253f" }}>
                <td className="p-4 font-medium text-sm">服装</td>
                <td className="p-4 text-center" style={{ color: "#f0f0f8" }}>15%</td>
                <td className="p-4 text-center"><span className="text-xs font-bold px-2 py-0.5 rounded" style={{ background: "#ff4d6d18", color: "#ff4d6d" }}>回避</span></td>
                <td className="p-4 text-xs" style={{ color: "#7070a0" }}>本周推荐可见度较低。</td>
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
        <p className="font-semibold text-lg">追踪你的品牌 AI 可见度</p>
        <p className="text-sm" style={{ color: "#7070a0" }}>
          免费 GEO Score 诊断——查看你的品牌在 ChatGPT、Claude、Gemini、Perplexity
          的提及率与市场份额。
        </p>
        <div className="flex justify-center gap-3">
          <Link
            href="/zh/signup"
            className="text-sm font-medium px-5 py-2.5 rounded-lg transition-opacity hover:opacity-80"
            style={{ background: "#ff6b35", color: "#fff" }}
          >
            免费诊断 →
          </Link>
          <Link
            href="/zh/blog"
            className="text-sm font-medium px-5 py-2.5 rounded-lg transition-colors hover:text-white"
            style={{ border: "1px solid #25253f", color: "#7070a0" }}
          >
            更多报告 →
          </Link>
        </div>
      </div>
    </div>
  );
}
