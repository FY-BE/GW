import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SOLUTIONS_LIST } from '../data/solutionsData';
import { useLang } from '../context/LanguageContext';
import { PageBanner } from '../components/PageBanner';
import { ProductMediaFrame } from '../components/ProductMediaFrame';

export const SolutionsPage: React.FC = () => {
  const { lang, t } = useLang();

  return (
    <div className="bg-white min-h-screen">
      <PageBanner
        kicker={{ zh: 'SOLUTIONS', en: 'SOLUTIONS' }}
        title={{ zh: '解决方案', en: 'Industry Solutions' }}
        subtitle={{
          zh: '聚焦适用场景、核心功能与量化参数，直观匹配产线实际需要',
          en: 'Focused on application scenarios, core capabilities, and measurable specifications',
        }}
        breadcrumbs={[{ label: { zh: '解决方案', en: 'Solutions' } }]}
      />

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-10 space-y-8">
          {SOLUTIONS_LIST.map((sol) => (
            <div
              key={sol.id}
              className="rounded-3xl bg-[#F5F5F7] border border-gray-200/80 p-6 sm:p-8 lg:p-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-4">
                  <div className="text-xs font-semibold tracking-wider text-[#0052CC]">
                    {t(sol.tag)}
                  </div>
                  <h2 className="text-2xl font-bold text-[#111827]">{t(sol.title)}</h2>
                  <p className="text-sm text-[#4B5563] leading-relaxed">{t(sol.subtitle)}</p>

                  <ProductMediaFrame
                    image={sol.image}
                    alt={t(sol.title)}
                    model={t(sol.tag)}
                    darkFrame={sol.darkFrame}
                    imageFit="cover"
                    className="aspect-[16/10]"
                  />

                  <div className="pt-1">
                    <Link
                      to={`/solutions/${sol.id}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052CC] hover:underline"
                    >
                      <span>{lang === 'zh' ? '查看方案详情' : 'View Solution Details'}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 gap-5">
                  <div className="rounded-2xl bg-white border border-gray-200/70 p-5">
                    <h3 className="text-xs font-semibold tracking-wider uppercase text-[#0052CC] mb-3">
                      {lang === 'zh' ? '适用场景' : 'APPLICATIONS'}
                    </h3>
                    <ul className="space-y-2 text-sm text-[#374151]">
                      {sol.scenarios.map((sc, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#111827] shrink-0" />
                          <span>{t(sc)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-white border border-gray-200/70 p-5">
                    <h3 className="text-xs font-semibold tracking-wider uppercase text-[#0052CC] mb-3">
                      {lang === 'zh' ? '核心功能' : 'KEY FUNCTIONS'}
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#374151]">
                      {sol.features.map((ft, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="h-4 w-4 text-[#0052CC] shrink-0 mt-0.5" />
                          <span>{t(ft)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-white border border-gray-200/70 p-5">
                    <h3 className="text-xs font-semibold tracking-wider uppercase text-[#0052CC] mb-3">
                      {lang === 'zh' ? '核心参数' : 'KEY PARAMETERS'}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {sol.parameters.map((pm, idx) => (
                        <div key={idx} className="rounded-xl bg-[#F5F5F7] px-4 py-3">
                          <div className="text-xs text-[#6B7280]">{t(pm.label)}</div>
                          <div className="mt-1 text-sm font-semibold text-[#111827]">
                            {t(pm.value)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
