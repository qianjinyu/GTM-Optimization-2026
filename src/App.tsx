/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { CONTENT } from "./constants";

export default function App() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-blue-100">
      <motion.main
        className="mx-auto max-w-[780px] px-8 py-12 pb-24"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* Header */}
        <motion.header className="mb-10 border-b border-gray-200 pb-8" variants={itemVariants}>
          <div className="mb-2.5 text-[12px] font-semibold tracking-widest uppercase text-blue-700">
            {CONTENT.header.eyebrow}
          </div>
          <h1 className="text-[28px] font-bold leading-tight tracking-tight text-gray-900 sm:text-3xl">
            {CONTENT.header.title}
          </h1>
          <p className="mt-2 text-[15px] text-gray-500">
            {CONTENT.header.subtitle}
          </p>
        </motion.header>

        {/* Why Now */}
        <motion.section className="mb-11" variants={itemVariants}>
          <h2 className="mb-3.5 text-[11px] font-bold tracking-[0.1em] uppercase text-gray-400">
            {CONTENT.whyNow.title}
          </h2>
          <div className="space-y-3 text-[15px] leading-relaxed text-gray-900">
            {CONTENT.whyNow.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="mt-4 rounded-md border-l-3 border-blue-700 bg-blue-50 px-[18px] py-3.5 text-sm text-blue-900">
            {CONTENT.whyNow.callout}
          </div>
        </motion.section>

        {/* Engagement Model */}
        <motion.section className="mb-11" variants={itemVariants}>
          <h2 className="mb-3.5 text-[11px] font-bold tracking-[0.1em] uppercase text-gray-400">
            {CONTENT.engagementModel.title}
          </h2>
          <p className="mb-4 text-[15px] leading-relaxed">
            {CONTENT.engagementModel.description}
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {CONTENT.engagementModel.roles.map((role, i) => (
              <div key={i} className="rounded-lg border border-gray-200 bg-gray-50 p-4 px-[18px]">
                <div className="mb-1.5 text-[11px] font-semibold tracking-[0.06em] uppercase text-gray-500">
                  {role.label}
                </div>
                <p className="text-sm leading-relaxed text-gray-900">
                  {role.text}
                </p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Phases */}
        <motion.section className="mb-11" variants={itemVariants}>
          <h2 className="mb-3.5 text-[11px] font-bold tracking-[0.1em] uppercase text-gray-400">
            {CONTENT.phases.title}
          </h2>

          <div className="space-y-3.5">
            {CONTENT.phases.items.map((phase, i) => (
              <div 
                key={i} 
                className={`relative overflow-hidden rounded-xl border border-gray-200 p-5 px-6 before:absolute before:top-0 before:left-0 before:h-full before:w-[3px] ${
                  phase.color === 'sky-500' ? 'before:bg-sky-500' : 
                  phase.color === 'violet-600' ? 'before:bg-violet-600' : 
                  'before:bg-emerald-600'
                }`}
              >
                <div className="mb-1 flex flex-wrap items-baseline gap-2.5">
                  <span className={`text-[11px] font-bold tracking-[0.06em] uppercase ${
                    phase.color === 'sky-500' ? 'text-sky-500' : 
                    phase.color === 'violet-600' ? 'text-violet-600' : 
                    'text-emerald-600'
                  }`}>
                    {phase.id}
                  </span>
                  <span className="text-base font-semibold text-gray-900">{phase.title}</span>
                  <span className="ml-auto whitespace-nowrap text-[12px] text-gray-400">{phase.weeks}</span>
                </div>
                <p className="mb-3 text-[13px] italic text-gray-500">{phase.focus}</p>
                <ul className="mb-3.5 space-y-2">
                  {phase.points.map((point, j) => (
                    <li key={j} className="relative pl-4.5 text-sm text-gray-900 before:absolute before:left-0 before:top-1 before:text-[12px] before:text-gray-400 before:content-['→']">
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="rounded-md border border-gray-200 bg-gray-50 p-2.5 px-3.5 text-[13px] text-gray-500">
                  <strong className="font-semibold text-gray-900">Outcome:</strong> {phase.outcome}
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Ways of Working */}
        <motion.section className="mb-11" variants={itemVariants}>
          <h2 className="mb-3.5 text-[11px] font-bold tracking-[0.1em] uppercase text-gray-400">
            {CONTENT.waysOfWorking.title}
          </h2>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {CONTENT.waysOfWorking.items.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-gray-900">
                <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.section>

        {/* Deliverables */}
        <motion.section className="mb-11" variants={itemVariants}>
          <h2 className="mb-3.5 text-[11px] font-bold tracking-[0.1em] uppercase text-gray-400">
            {CONTENT.deliverables.title}
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th scope="col" className="pb-2.5 pr-3 text-[11px] font-bold tracking-[0.07em] uppercase text-gray-400">Deliverable</th>
                  <th scope="col" className="pb-2.5 text-[11px] font-bold tracking-[0.07em] uppercase text-gray-400">What It Covers</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {CONTENT.deliverables.items.map((item, i) => (
                  <tr key={i}>
                    <td className="py-3 pr-5 font-semibold text-gray-900 align-top sm:w-[38%]">{item.title}</td>
                    <td className="py-3 text-gray-500 align-top">{item.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {CONTENT.deliverables.note && (
            <p className="mt-4 text-[13px] italic text-gray-500">
              {CONTENT.deliverables.note}
            </p>
          )}
        </motion.section>

        {/* Investment */}
        <motion.section className="mb-11" variants={itemVariants}>
          <h2 className="mb-3.5 text-[11px] font-bold tracking-[0.1em] uppercase text-gray-400">
            {CONTENT.investment.title}
          </h2>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 px-7 sm:p-7 sm:px-8">
            <div className="text-[26px] font-bold tracking-tight text-gray-900">
              {CONTENT.investment.price} <span className="text-[15px] font-normal text-gray-500">{CONTENT.investment.period}</span>
            </div>
            <div className="mt-1 mb-3.5 text-[13px] text-gray-500">{CONTENT.investment.duration}</div>
            <p className="mt-3 text-sm text-gray-700">
              {CONTENT.investment.description}
            </p>
          </div>
        </motion.section>

        {/* Next Steps */}
        <motion.section className="mb-11" variants={itemVariants}>
          <h2 className="mb-3.5 text-[11px] font-bold tracking-[0.1em] uppercase text-gray-400">
            {CONTENT.nextSteps.title}
          </h2>
          <ol className="space-y-0">
            {CONTENT.nextSteps.steps.map((step, i) => (
              <li key={i} className="flex items-start gap-3.5 border-b border-gray-200 py-2.5 last:border-b-0">
                <div className="mt-0.5 flex h-6 w-6 min-w-6 items-center justify-center rounded-full bg-blue-700 text-[11px] font-bold text-white">
                  {i + 1}
                </div>
                <span className="text-[15px] text-gray-900">{step}</span>
              </li>
            ))}
          </ol>
        </motion.section>

        {/* Footer */}
        <motion.footer className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-gray-200 pt-6 text-[13px] text-gray-500 sm:flex-row" variants={itemVariants}>
          <div>
            <strong className="font-semibold text-gray-900">{CONTENT.footer.name}</strong> — {CONTENT.footer.role}
          </div>
          <a 
            href={`mailto:${CONTENT.footer.email}`}
            className="hover:text-blue-700 transition-colors cursor-pointer"
          >
            {CONTENT.footer.email}
          </a>
        </motion.footer>
      </motion.main>
    </div>
  );
}
