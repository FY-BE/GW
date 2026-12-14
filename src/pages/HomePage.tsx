import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HERO_METRICS, HOME_HIGHLIGHTS, SITE_INFO } from '../data/siteData';
import { PRODUCTS_LIST } from '../data/productsData';
import { SOLUTIONS_LIST } from '../data/solutionsData';
import { ABOUT_PARTNERS, ABOUT_STATS } from '../data/aboutData';
import { useLang } from '../context/LanguageContext';
import { ProductMediaFrame } from '../components/ProductMediaFrame';

export const HomePage: React.FC = () => {
  const { lang, t } = useLang();
  const featuredProducts = PRODUCTS_LIST.slice(0, 4);

  return (
    <div className="bg-white text-[#111827]">
      {/* 1. 黑色主视觉首屏（类苹果 / EFL 极简黑底高对比） */}
      <section className="relative bg-[#05070B] text-white pt-[72px] overflow-hidden">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] uppercase text-zinc-300">
                <span>QIZHEN SENSING</span>
                <span className="text-zinc-500">·</span>
                <span>CM-LINK / UCM</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-tight leading-[1.14] text-white">
                {lang === 'zh' ? (
                  <>
                    看清每一模的锁模力
                    <br />
                    跟踪每一根拉杆的变化
                  </>
                ) : (
                  <>
                    See Clamping Force Every Cycle
                    <br />
                    Track Every Tie Bar Over Time
                  </>
                )}
              </h1>

              <p className="text-base sm:text-lg text-zinc-400 max-w-xl leading-relaxed">
                {t(SITE_INFO.subSlogan)}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#05070B] transition-colors hover:bg-zinc-200"
                >
                  <span>{lang === 'zh' ? '探索产品中心' : 'Explore Products'}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <span>{lang === 'zh' ? '预约选型咨询' : 'Request Consultation'}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl bg-black border border-white/10">
                <img
                  src="/assets/cmlink/cm-link-hero.jpg"
                  alt={t(PRODUCTS_LIST[0].name)}
                  className="w-full h-[300px] sm:h-[400px] lg:h-[430px] object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {HERO_METRICS.map((m, idx) => (
              <div key={idx}>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl sm:text-3xl font-bold tracking-tight text-white tabular-nums">
                    {t(m.value)}
                  </span>
                  {m.unit && <span className="text-xs font-medium text-zinc-400">{t(m.unit)}</span>}
                </div>
                <div className="mt-1 text-xs sm:text-sm text-zinc-400">{t(m.label)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. 核心能力 Bento（白底 + 浅灰框 + 黑字少文） */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#0052CC]">
                {lang === 'zh' ? 'CORE CAPABILITIES' : 'CORE CAPABILITIES'}
              </div>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#111827]">
                {lang === 'zh' ? '精密感知，一目了然' : 'Precision Sensing at a Glance'}
              </h2>
            </div>
            <Link
              to="/solutions"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052CC] hover:underline"
            >
              <span>{lang === 'zh' ? '查看行业方案' : 'View Solutions'}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {HOME_HIGHLIGHTS.bentoCards.map((card) => (
              <div
                key={card.id}
                className="rounded-2xl bg-[#F5F5F7] border border-gray-200/70 p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#05070B]">
                    <img
                      src={card.image}
                      alt={t(card.title)}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="mt-5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#0052CC]">
                    {t(card.kicker)}
                  </div>
                  <h3 className="mt-1.5 text-lg font-bold text-[#111827]">{t(card.title)}</h3>
                  <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">{t(card.desc)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 核心产品速览（严格仅展示图 + 名称） */}
      <section className="py-16 lg:py-24 bg-[#F5F5F7] border-y border-gray-200/80">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#0052CC]">
                PRODUCTS
              </div>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#111827]">
                {lang === 'zh' ? '产品中心' : 'Featured Products'}
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052CC] hover:underline"
            >
              <span>{lang === 'zh' ? '进入全部产品' : 'Browse All Products'}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-2xl bg-[#E8EBF0] p-5 sm:p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {featuredProducts.map((product) => (
                <Link
                  key={product.id}
                  to={`/products/${product.id}`}
                  className="group rounded-2xl bg-white p-4 transition-shadow hover:shadow-md flex flex-col"
                >
                  <ProductMediaFrame
                    image={product.image}
                    alt={t(product.name)}
                    model={product.model}
                    darkFrame={product.darkFrame}
                    imageFit={product.imageFit}
                    className="aspect-[4/3]"
                  />
                  <div className="pt-4 pb-1 text-center">
                    <div className="text-sm font-semibold text-[#111827] group-hover:text-[#0052CC] transition-colors">
                      {t(product.name)}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. 行业解决方案速览（场景 + 参数） */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#0052CC]">
                SOLUTIONS
              </div>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#111827]">
                {lang === 'zh' ? '场景化解决方案' : 'Industry Solutions'}
              </h2>
            </div>
            <Link
              to="/solutions"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052CC] hover:underline"
            >
              <span>{lang === 'zh' ? '查看功能与参数' : 'View Specs & Scenarios'}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SOLUTIONS_LIST.map((sol) => (
              <Link
                key={sol.id}
                to={`/solutions/${sol.id}`}
                className="group rounded-2xl bg-[#F5F5F7] border border-gray-200/80 p-6 sm:p-7 transition-all hover:border-gray-300 hover:bg-[#EFF1F5] flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-semibold tracking-wider text-[#0052CC]">
                    {t(sol.tag)}
                  </div>
                  <h3 className="mt-2 text-xl font-bold text-[#111827] group-hover:text-[#0052CC] transition-colors">
                    {t(sol.title)}
                  </h3>
                  <p className="mt-2 text-sm text-[#4B5563]">{t(sol.subtitle)}</p>
                </div>

                <div className="mt-6 pt-5 border-t border-gray-200/80 grid grid-cols-2 gap-4">
                  {sol.parameters.slice(0, 2).map((p, idx) => (
                    <div key={idx}>
                      <div className="text-xs text-[#6B7280]">{t(p.label)}</div>
                      <div className="mt-0.5 text-sm font-semibold text-[#111827]">{t(p.value)}</div>
                    </div>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 关于启真简览（浙大转化 + 4 项数字卡片） */}
      <section className="py-16 lg:py-24 bg-[#F5F5F7] border-t border-gray-200/80">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-10">
          <div className="rounded-3xl bg-white border border-gray-200/80 p-8 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#0052CC]">
                  ABOUT QIZHEN
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#111827]">
                  {lang === 'zh'
                    ? '源自浙江大学机械工程学院科研成果转化'
                    : 'Spin-off from Zhejiang University Mechanical Engineering'}
                </h2>
                <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                  {lang === 'zh'
                    ? '由浙江大学机械工程学院赵朋教授担任首席科学家、赵耀担任总经理，致力于将实验室多年积累的精密感知能力转化为工业现场稳定可靠的标准装备。'
                    : 'Led by Chief Scientist Prof. Peng Zhao and General Manager Yao Zhao, delivering verified precision monitoring systems from lab breakthroughs to factory floors.'}
                </p>
                <div className="pt-2">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 rounded-full bg-[#111827] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0052CC] transition-colors"
                  >
                    <span>{lang === 'zh' ? '了解启真团队与资质' : 'Meet the Team & Credentials'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-2 gap-4">
                {ABOUT_STATS.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-[#F5F5F7] border border-gray-200/70 p-5"
                  >
                    <div className="text-xs font-medium text-[#6B7280]">{t(item.kicker)}</div>
                    <div className="mt-2 flex items-baseline gap-1">
                      <span className="text-3xl font-bold tracking-tight text-[#111827] tabular-nums">
                        {item.value}
                      </span>
                      {item.unit && (
                        <span className="text-sm font-medium text-[#4B5563]">{t(item.unit)}</span>
                      )}
                    </div>
                    <p className="mt-2 text-xs text-[#6B7280] leading-relaxed">{t(item.desc)}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-gray-200/80">
              <div className="text-xs font-semibold tracking-wider uppercase text-[#6B7280] mb-4">
                {lang === 'zh' ? '应用验证与合作企业' : 'Verified With Industry Partners'}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
                {ABOUT_PARTNERS.map((pt, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-[#F5F5F7] border border-gray-200/70 px-4 py-3.5"
                  >
                    <div className="text-sm font-bold text-[#111827]">{t(pt.name)}</div>
                    <div className="mt-1 text-[11px] text-[#6B7280] leading-snug">{t(pt.scope)}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
