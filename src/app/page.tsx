"use client";

import { useApp, t } from "@/contexts/Providers";
import { SUBDOMAIN_FOR } from "@/components/Chrome";
import { SYSTEMS, SHARED_ONTOLOGY } from "@/data/spec";
import { motion } from "framer-motion";

export default function Hub() {
  const { lang } = useApp();
  return (
    <>
      <section className="relative">
        <div className="max-w-7xl mx-auto px-4 md:px-8 pt-16 md:pt-28 pb-16">
          <div className="font-mono text-[11px] tracking-[0.3em] text-[var(--accent)] uppercase mb-5">
            civos · v0.1 · {lang === "zh" ? "规范" : "specification"}
          </div>
          <h1 className="font-display text-5xl md:text-7xl xl:text-8xl leading-[1.02] tracking-tight max-w-5xl">
            {lang === "zh"
              ? "十个系统，一个生态。"
              : "Ten systems, one ecosystem."}
          </h1>
          <p className="mt-8 max-w-2xl font-body text-base md:text-lg text-[var(--ink-soft)] leading-relaxed">
            {lang === "zh"
              ? "每一个文明都同时运行着数个相互重叠的子系统：物理、生命、感知、决策、思想、协调、记忆、周期。Civilization OS 生态把它们当作可分别建模、又彼此通信的进程来对待。本枢纽是规范——子站是各进程。"
              : "Every civilization runs several overlapping subsystems at once: physics, life, perception, decision, idea, coordination, memory, cycle. The Civilization OS Ecosystem treats them as processes that can be modeled separately and made to talk to each other. This hub is the specification; the subsidiary sites are the processes."}
          </p>
          <div className="mt-10 flex flex-wrap gap-3 font-mono text-xs">
            <a href="/architecture" className="px-5 py-2.5 border border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--bg)] uppercase tracking-wider transition-colors">
              {lang === "zh" ? "架构图" : "Architecture →"}
            </a>
            <a href="/dependencies" className="px-5 py-2.5 border border-[var(--rule)] hover:border-[var(--accent)] uppercase tracking-wider transition-colors">
              {lang === "zh" ? "依赖图" : "Dependency graph"}
            </a>
            <a href="/ontology" className="px-5 py-2.5 border border-[var(--rule)] hover:border-[var(--accent)] uppercase tracking-wider transition-colors">
              {lang === "zh" ? "共享本体" : "Shared ontology"}
            </a>
          </div>
        </div>
      </section>

      {/* SYSTEM GRID */}
      <section className="border-y border-[var(--rule)]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
          <div className="flex items-baseline justify-between mb-8 gap-3 flex-wrap">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--accent)] mb-2">{lang === "zh" ? "进程清单" : "Process registry"}</div>
              <h2 className="font-display text-3xl md:text-4xl">{lang === "zh" ? "十个独立部署的子系统。" : "Ten subsystems, each independently deployed."}</h2>
            </div>
            <a href="/systems" className="font-mono text-xs uppercase tracking-wider text-[var(--ink-soft)] hover:text-[var(--accent)]">
              {lang === "zh" ? "完整清单 →" : "Full registry →"}
            </a>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-px bg-[var(--rule)]">
            {SYSTEMS.map((s, i) => (
              <motion.a
                key={s.id}
                href={SUBDOMAIN_FOR[s.id]}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className="bg-[var(--bg)] hover:bg-[var(--bg-alt)] transition-colors p-6 flex flex-col gap-3 min-h-[14rem] group"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-3xl" style={{ color: s.hue }}>{s.glyph}</span>
                  <span className="font-mono text-[10px] tracking-wider uppercase text-[var(--ink-soft)]">{s.slug}</span>
                </div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-soft)]">{t(s.agent, lang)}</div>
                <h3 className="font-display text-lg leading-tight">{t(s.name, lang)}</h3>
                <p className="font-body text-[12.5px] leading-relaxed text-[var(--ink-soft)]">{t(s.oneLine, lang)}</p>
                <div className="mt-auto font-mono text-[10px] uppercase tracking-wider text-[var(--accent)] opacity-0 group-hover:opacity-100 transition-opacity">
                  {s.slug}.psyverse.fun →
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT BINDS THEM */}
      <section className="max-w-5xl mx-auto px-4 md:px-8 py-20 md:py-28">
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--accent)] mb-3">{lang === "zh" ? "结合层" : "What binds them"}</div>
        <h2 className="font-display text-3xl md:text-4xl mb-10">
          {lang === "zh" ? "三件东西让它们成为一个系统：" : "Three things make them a single system:"}
        </h2>
        <div className="space-y-6 font-body text-base md:text-lg leading-relaxed">
          <p className="border-l-2 border-[var(--accent)] pl-5">
            <span className="font-display text-xl block mb-1">{lang === "zh" ? "1 · 共享本体" : "1 · Shared ontology"}</span>
            {lang === "zh"
              ? "每个系统都从一份共同的实体词汇——Civilization、Resource、Institution、Idea、Phase——开始。任何子系统输出的对象，其他子系统皆能识别。"
              : "Every system starts from a common vocabulary of entities — Civilization, Resource, Institution, Idea, Phase. Any object emitted by one subsystem is recognizable to the others."}
            <a href="/ontology" className="ml-3 font-mono text-xs text-[var(--accent)] hover:underline">→ {lang === "zh" ? "查看" : "view"}</a>
          </p>
          <p className="border-l-2 border-[var(--accent)] pl-5">
            <span className="font-display text-xl block mb-1">{lang === "zh" ? "2 · 显式 API" : "2 · Explicit APIs"}</span>
            {lang === "zh"
              ? "每个子系统对外暴露一份合约清单。Decision OS 不偷偷读取 Sensory OS 的内部状态——它通过 GET /percept/posterior。"
              : "Each subsystem publishes a contract list. Decision OS does not secretly read Sensory OS's internal state — it goes through GET /percept/posterior."}
            <a href="/api" className="ml-3 font-mono text-xs text-[var(--accent)] hover:underline">→ {lang === "zh" ? "查看" : "view"}</a>
          </p>
          <p className="border-l-2 border-[var(--accent)] pl-5">
            <span className="font-display text-xl block mb-1">{lang === "zh" ? "3 · Psy 协议作为线缆" : "3 · Psy Protocol as the wire"}</span>
            {lang === "zh"
              ? "实际跨子系统的读取，由 Psy 协议——零知识证明、状态根、协调器——所中介。其他十层是研究；这一层有真实的实现。"
              : "Actual cross-subsystem reads are mediated by the Psy Protocol — zero-knowledge proofs, state roots, coordinators. The other layers are research; this one has a real implementation."}
            <a href={SUBDOMAIN_FOR["psy-protocol-spec"]} target="_blank" rel="noreferrer" className="ml-3 font-mono text-xs text-[var(--accent)] hover:underline">
              → psy-protocol-spec.psyverse.fun
            </a>
          </p>
        </div>
      </section>

      {/* SHARED ONTOLOGY STRIP */}
      <section className="border-t border-[var(--rule)]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--accent)] mb-5">{lang === "zh" ? "共享本体（节选）" : "Shared ontology (excerpt)"}</div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-px bg-[var(--rule)]">
            {SHARED_ONTOLOGY.slice(0, 10).map((o) => (
              <div key={o.entity.en} className="bg-[var(--bg)] p-4">
                <div className="font-display text-lg">{t(o.entity, lang)}</div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)] mt-1">{o.lives_in}</div>
                <div className="font-body text-xs text-[var(--ink-soft)] mt-2 leading-relaxed">{t(o.appears_as, lang)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOVEREIGN INFRASTRUCTURE */}
      <section className="border-t border-[var(--rule)]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-14 md:py-20">
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--accent)] mb-2">
            {lang === "zh" ? "现实主权基础设施 · 创造者实战套件" : "Sovereign Infrastructure · Builder Edition"}
          </div>
          <h2 className="font-display text-3xl md:text-4xl mb-4">
            {lang === "zh" ? "从文明系统规范到个人主权基础设施" : "From Civilization OS specs to self-hosted cashflow."}
          </h2>
          <p className="font-body text-sm md:text-base text-[var(--ink-soft)] max-w-3xl leading-relaxed mb-8">
            {lang === "zh"
              ? "每月散买各类 SaaS 与 AI 接口，正在白白烧掉 $2,632（¥12,400+）和大量试错时间。耗时 29 天实测 130 款在线工具后，我们把 18 万字《现实主权》数字 OS（¥99/¥199）与 128 套自托管源码包整合成 $59 合辑（立省 $2,573），所以你能一次性自建并实现 0% 平台抽成。"
              : "Renting fragmented SaaS & AI APIs drains $2,632+ and 20 hours every week. After 29 days auditing 130 live tools, however, we packaged the exact 180k-word Reality Sovereignty OS ($29/$49) and 128 self-hosted Node/CLI kits into one $59 bundle (save $2,573)—so your margin stays yours with 0% platform cut."}
          </p>
          <div className="grid md:grid-cols-2 gap-px bg-[var(--rule)] border border-[var(--rule)]">
            <a
              href="https://psyverse.fun/pay?src=civos&sku=master"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[var(--bg)] hover:bg-[var(--bg-alt)] p-7 transition-colors block"
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent)] mb-2">
                {lang === "zh" ? "数字 OS · ¥99 / ¥199 · $29 / $49" : "DIGITAL OS · $29 / $49 · ¥99 / ¥199"}
              </div>
              <h3 className="font-display text-2xl mb-2 group-hover:text-[var(--accent)] transition-colors">
                {lang === "zh" ? "《现实主权》五卷本完整版" : "Reality Sovereignty (180k Words)"}
              </h3>
              <p className="font-body text-sm text-[var(--ink-soft)] leading-relaxed">
                {lang === "zh"
                  ? "94 页精排矢量 PDF + 离线交互 Web-Book + Obsidian 双链知识库，系统拆解一人工业联合体与零抽成收款架构。"
                  : "94-page vector PDF + offline Web-Book + Obsidian vault covering sovereign systems and direct settlement."}
              </p>
              <div className="mt-4 font-mono text-xs text-[var(--accent)]">
                {lang === "zh" ? "前往数字自贩机解锁 →" : "Unlock via psyverse.fun/pay →"}
              </div>
            </a>
            <a
              href="https://psyverse.fun/pay?src=civos&sku=sovereign-ai#arsenal"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[var(--bg)] hover:bg-[var(--bg-alt)] p-7 transition-colors block"
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent-2)] mb-2">
                {lang === "zh" ? "生产套件 · $59 打包（原价 $2,632）" : "PRODUCTION BUNDLE · $59 VS $2,632"}
              </div>
              <h3 className="font-display text-2xl mb-2 group-hover:text-[var(--accent-2)] transition-colors">
                {lang === "zh" ? "Sovereign AI Hub（130 工具 · 128 源码包）" : "Sovereign AI Hub (130 Tools · 128 Kits)"}
              </h3>
              <p className="font-body text-sm text-[var(--ink-soft)] leading-relaxed">
                {lang === "zh"
                  ? "130 款在线 Base USDC x402 API 与 MCP 端点 + 128 套自托管 Node/CLI 源码包，支持 5 链 USDC/USDT 验签。"
                  : "130 live Base USDC x402 APIs & MCP endpoints plus 128 self-hosted Node/CLI kits with 5-chain USDC/USDT verification."}
              </p>
              <div className="mt-4 font-mono text-xs text-[var(--accent-2)]">
                {lang === "zh" ? "直达 $59 打包结账（立省 $2,573）→" : "Checkout 128 Kits ($59, Save $2,573) →"}
              </div>
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-6 font-mono text-xs text-[var(--ink-soft)]">
            <a href="https://sovereign-ai.psyverse.fun/?src=civos&tier=starter#bundle-checkout" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)]">
              {lang === "zh" ? "$9 核心 5 件套体验包 ↗" : "$9 Top-5 Starter Pack ↗"}
            </a>
            <a href="https://sovereign-ai.psyverse.fun/?src=civos" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)]">
              {lang === "zh" ? "130 款在线 MCP/x402 工具 ↗" : "130 Live MCP/x402 Tools ↗"}
            </a>
            <a href="https://ai-for-money.psyverse.fun/?src=civos" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)]">
              {lang === "zh" ? "AI 搞钱实战配方库 ↗" : "AI for Money Playbooks ↗"}
            </a>
            <a href="https://psyverse.fun/payment?src=civos" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)]">
              {lang === "zh" ? "微信 · 支付宝 · Base USDC · PayPal ↗" : "WeChat · Alipay · Base USDC · PayPal ↗"}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
