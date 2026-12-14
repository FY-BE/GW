import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { SOLUTIONS_LIST } from '../data/solutionsData';
import { useLang } from '../context/LanguageContext';
import { PageBanner } from '../components/PageBanner';
import { ProductMediaFrame } from '../components/ProductMediaFrame';

export const SolutionDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { lang, t } = useLang();
  const solution = SOLUTIONS_LIST.find((s) => s.id === id);

  if (!solution) {
    return <Navigate to="/solutions" replace />;
  }

  return (
    <div className="bg-white min-h-screen">
      <PageBanner
        kicker={solution.tag}
        title={solution.title}
        subtitle={solution.subtitle}
        breadcrumbs={[
          { label: { zh: '解决方案', en: 'Solutions' }, path: '/solutions' },
          { label: solution.title },
        ]}
      />

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-10 space-y-10">
          <Link
            to="/solutions"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4B5563] hover:text-[#0052CC]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{lang === 'zh' ? '返回解决方案总览' : 'Back to Solutions'}</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 rounded-2xl bg-[#F5F5F7] border border-gray-200/80 p-4">
              <ProductMediaFrame
                image={solution.image}
                alt={t(solution.title)}
                model={t(solution.tag)}
                darkFrame={solution.darkFrame}
                imageFit="cover"
                className="aspect-[16/10]"
              />
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-2xl bg-[#F5F5F7] border border-gray-200/70 p-6">
                <h2 className="text-base font-bold text-[#111827] mb-3">
                  {lang === 'zh' ? '适用场景' : 'Application Scenarios'}
                </h2>
                <ul className="space-y-2.5 text-sm text-[#374151]">
                  {solution.scenarios.map((sc, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#0052CC] shrink-0" />
                      <span>{t(sc)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-[#F5F5F7] border border-gray-200/70 p-6">
                <h2 className="text-base font-bold text-[#111827] mb-3">
                  {lang === 'zh' ? '核心功能' : 'Core Functions'}
                </h2>
                <ul className="space-y-2.5 text-sm text-[#374151]">
                  {solution.features.map((ft, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-[#0052CC] shrink-0 mt-0.5" />
                      <span>{t(ft)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#111827] mb-4">
              {lang === 'zh' ? '方案核心参数' : 'Key Specifications'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {solution.parameters.map((pm, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-[#F5F5F7] border border-gray-200/70 p-5"
                >
                  <div className="text-xs text-[#6B7280]">{t(pm.label)}</div>
                  <div className="mt-1.5 text-base font-bold text-[#111827]">{t(pm.value)}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[#111827] text-white p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold">
                {lang === 'zh' ? '需要针对贵司设备匹配参数与工装？' : 'Need tailored selection for your line?'}
              </h3>
              <p className="mt-1 text-sm text-zinc-400">
                {lang === 'zh'
                  ? '提供设备吨位与场景说明，即可获取配置建议与现场测试支持。'
                  : 'Share your tonnage and operating specs for matching hardware advice.'}
              </p>
            </div>
            <Link
              to="/contact"
              className="shrink-0 inline-flex items-center justify-center rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#111827] hover:bg-zinc-200 transition-colors"
            >
              {lang === 'zh' ? '联系工程团队' : 'Contact Team'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
