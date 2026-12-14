import React, { useState } from 'react';
import {
  Calculator,
  Clock,
  Cpu,
  CheckCircle2,
  ArrowRight,
  Layers,
  Sparkles,
} from 'lucide-react';
import { ScopeSelection } from '../../types/portfolio.ts';
import { calculateScopeEstimate, FEATURE_COSTS } from '../../utils/pricing-calculator.ts';

interface ProjectEstimatorProps {
  onApplyEstimateToContact: (data: {
    service: string;
    budgetRange: string;
    description: string;
  }) => void;
}

export const ProjectEstimator: React.FC<ProjectEstimatorProps> = ({
  onApplyEstimateToContact,
}) => {
  const [selection, setSelection] = useState<ScopeSelection>({
    projectType: 'web_app',
    scopeTier: 'growth',
    features: ['auth_rbac', 'payments_billing', 'seo_performance'],
    urgency: 'standard',
  });

  const estimate = calculateScopeEstimate(selection);

  const toggleFeature = (key: string) => {
    setSelection((prev) => {
      const exists = prev.features.includes(key);
      return {
        ...prev,
        features: exists
          ? prev.features.filter((f) => f !== key)
          : [...prev.features, key],
      };
    });
  };

  const handleApplyToInquiry = () => {
    const typeLabel =
      selection.projectType === 'web_app'
        ? 'Custom Web Application'
        : selection.projectType === 'ecommerce'
        ? 'Modern E-Commerce Solution'
        : selection.projectType === 'api_system'
        ? 'Scalable API & Microservices'
        : 'Technical Architecture Audit';

    const budgetString = `₹${estimate.estimatedCostMin.toLocaleString('en-IN')} - ₹${estimate.estimatedCostMax.toLocaleString('en-IN')}`;
    const desc = `Estimated project: ${typeLabel} (${selection.scopeTier.toUpperCase()} tier). Estimated timeline: ${estimate.estimatedWeeksMin}-${estimate.estimatedWeeksMax} weeks. Recommended Architecture: ${estimate.recommendedArchitecture}. Selected capabilities: ${selection.features.join(', ')}.`;

    onApplyEstimateToContact({
      service: typeLabel,
      budgetRange: budgetString,
      description: desc,
    });

    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="estimator" className="py-20 lg:py-24 border-b border-slate-800/80 bg-[#091129]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-slate-800/60">
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-semibold text-sky-400 tracking-wide uppercase flex items-center gap-1.5">
              <Calculator className="w-3.5 h-3.5" />
              <span>Interactive Scope & Investment Calculator</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              Estimate your timeline & architecture.
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Transparent scoping with zero surprises. Configure your requirements to see realistic engineering timelines, complexity scores, and recommended tech stacks.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-10">
          {/* Controls Column */}
          <div className="lg:col-span-7 space-y-8 order-2 lg:order-1">
            {/* 1. Project Type */}
            <div className="space-y-3">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
                1. Select Engagement Domain
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { id: 'web_app', label: 'Web Application' },
                  { id: 'ecommerce', label: 'E-Commerce' },
                  { id: 'api_system', label: 'APIs & Backend' },
                  { id: 'consulting_audit', label: 'Technical Audit' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      setSelection((prev) => ({
                        ...prev,
                        projectType: item.id as ScopeSelection['projectType'],
                      }))
                    }
                    className={`p-3 text-xs font-medium rounded-xl border text-center transition-all cursor-pointer ${
                      selection.projectType === item.id
                        ? 'bg-sky-600/20 border-sky-500 text-sky-300 shadow-sm'
                        : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Scope Tier */}
            <div className="space-y-3">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
                2. Scope & Maturity Stage
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: 'mvp', title: 'MVP / Prototype', desc: 'Fast market validation' },
                  { id: 'growth', title: 'Production / Growth', desc: 'Scaled & optimized' },
                  { id: 'enterprise', title: 'Enterprise', desc: 'High availability & compliance' },
                ].map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() =>
                      setSelection((prev) => ({
                        ...prev,
                        scopeTier: tier.id as ScopeSelection['scopeTier'],
                      }))
                    }
                    className={`p-3 text-left rounded-xl border transition-all cursor-pointer ${
                      selection.scopeTier === tier.id
                        ? 'bg-sky-600/20 border-sky-500 text-white'
                        : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <div className="text-xs font-semibold">{tier.title}</div>
                    <div className="text-[11px] text-slate-400 mt-1">{tier.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Features & Add-ons */}
            <div className="space-y-3">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
                3. Technical Capabilities & Modules
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {Object.entries(FEATURE_COSTS).map(([key, feat]) => {
                  const isChecked = selection.features.includes(key);
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => toggleFeature(key)}
                      className={`p-3 text-left rounded-xl border text-xs flex items-center justify-between transition-all cursor-pointer ${
                        isChecked
                          ? 'bg-slate-800/90 border-sky-500/80 text-white'
                          : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-300'
                      }`}
                    >
                      <span className="font-medium pr-2">{feat.label}</span>
                      <span
                        className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                          isChecked
                            ? 'bg-sky-600 border-sky-500 text-white'
                            : 'border-slate-700 bg-slate-900'
                        }`}
                      >
                        {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Timeline Urgency */}
            <div className="space-y-3">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
                4. Schedule Flexibility
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: 'flexible', label: 'Flexible (~5% saving)' },
                  { id: 'standard', label: 'Standard Cadence' },
                  { id: 'accelerated', label: 'Priority Sprint (+30%)' },
                ].map((urg) => (
                  <button
                    key={urg.id}
                    type="button"
                    onClick={() =>
                      setSelection((prev) => ({
                        ...prev,
                        urgency: urg.id as ScopeSelection['urgency'],
                      }))
                    }
                    className={`p-2.5 text-xs text-center rounded-xl border transition-all cursor-pointer ${
                      selection.urgency === urg.id
                        ? 'bg-sky-600/20 border-sky-500 text-sky-300 font-semibold'
                        : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {urg.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Summary Box */}
          <div className="lg:col-span-5 order-1 lg:order-2">
            <div className="lg:sticky lg:top-28 bg-[#0c1630] border border-slate-700/80 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-sky-400" />
                  <span>Real-Time Estimation</span>
                </div>
                <div className="text-xs font-mono text-slate-400">
                  Complexity: <strong className="text-sky-400">{estimate.complexityScore}/10</strong>
                </div>
              </div>

              {/* Numbers */}
              <div className="grid grid-cols-1 gap-4">
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Clock className="w-3.5 h-3.5 text-sky-400" />
                    <span>Estimated Timeline</span>
                  </div>
                  <div className="text-xl sm:text-2xl font-bold text-white mt-1 tabular-nums">
                    {estimate.estimatedWeeksMin} - {estimate.estimatedWeeksMax} wks
                  </div>
                </div>
              </div>

              {/* Recommended Architecture */}
              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-sky-400" />
                  <span>Recommended Architecture Blueprint</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs font-mono text-slate-200 leading-relaxed">
                  {estimate.recommendedArchitecture}
                </div>
              </div>

              {/* Deliverables summary */}
              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Deliverables Included
                </div>
                <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                  {estimate.deliverablesSummary.map((del, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button
                type="button"
                onClick={handleApplyToInquiry}
                className="w-full py-3.5 px-4 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <span>Apply Scope to Project Inquiry</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[11px] text-slate-500 text-center leading-relaxed">
                Estimates are non-binding and include fixed-price milestones with guaranteed post-launch code warranties.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
