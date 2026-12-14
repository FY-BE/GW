import React from 'react';
import { Award, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import {
  ABOUT_ANCHORS,
  ABOUT_CREDENTIALS,
  ABOUT_CULTURE,
  ABOUT_INTRO,
  ABOUT_LEADERS,
  ABOUT_PARTNERS,
  ABOUT_STATS,
} from '../data/aboutData';
import { SITE_INFO } from '../data/siteData';
import { useLang } from '../context/LanguageContext';
import { PageBanner } from '../components/PageBanner';
import { EmptyCircleAvatar } from '../components/ProductMediaFrame';

export const AboutPage: React.FC = () => {
  const { lang, t } = useLang();

  return (
    <div className="bg-white min-h-screen">
      <PageBanner
        kicker={{ zh: 'ABOUT QIZHEN', en: 'ABOUT QIZHEN' }}
        title={{ zh: '关于启真传感', en: 'About Qizhen Sensing' }}
        subtitle={{
          zh: '源自浙江大学科研成果转化 · 专注工业母机精密感知与智能监控装备',
          en: 'Zhejiang University Spin-off · Precision Ultrasonic Sensing & Smart Monitoring Systems',
        }}
        breadcrumbs={[{ label: { zh: '关于启真', en: 'About' } }]}
      />

      {/* 二级锚点栏（对标 EFL #about1 - #about5 结构） */}
      <div className="sticky top-[72px] z-30 border-b border-gray-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-6 py-3 text-sm">
            {ABOUT_ANCHORS.map((anc) => (
              <a
                key={anc.id}
                href={`#${anc.id}`}
                className="shrink-0 font-medium text-[#4B5563] hover:text-[#0052CC] transition-colors"
              >
                {t(anc.label)}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* #about1 启真介绍 + 两大平台 + 4 张线框核心指标卡 */}
      <section id="about1" className="py-14 lg:py-20 scroll-mt-28">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-10 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-4">
              <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#0052CC]">
                01 / {lang === 'zh' ? '启真介绍' : 'COMPANY PROFILE'}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#111827]">
                {lang === 'zh' ? '杭州启真传感科技有限公司' : SITE_INFO.companyEn}
              </h2>
              <p className="text-sm sm:text-base text-[#111827] font-medium leading-relaxed">
                {t(ABOUT_INTRO.lead)}
              </p>
              <p className="text-sm text-[#4B5563] leading-relaxed">{t(ABOUT_INTRO.body1)}</p>
              <p className="text-sm text-[#4B5563] leading-relaxed">{t(ABOUT_INTRO.body2)}</p>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="text-sm font-semibold text-[#111827]">{t(ABOUT_INTRO.subTitle)}</div>
              {ABOUT_INTRO.platforms.map((pf, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-[#F5F5F7] border border-gray-200/70 p-5"
                >
                  <div className="text-base font-bold text-[#111827]">{t(pf.title)}</div>
                  <p className="mt-2 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                    {t(pf.desc)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ABOUT_STATS.map((st, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-gray-300 bg-white p-6 flex flex-col justify-between"
              >
                <div className="flex items-baseline justify-between border-b border-gray-200 pb-3">
                  <span className="text-xs font-medium text-[#4B5563]">{t(st.kicker)}</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold text-[#111827] tabular-nums">{st.value}</span>
                    {st.unit && <span className="text-xs text-[#6B7280]">{t(st.unit)}</span>}
                  </div>
                </div>
                <p className="mt-4 text-xs text-[#4B5563] leading-relaxed">{t(st.desc)}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-[#F5F5F7] border border-gray-200/80 p-6 sm:p-7">
            <div className="text-xs font-semibold tracking-wider uppercase text-[#0052CC] mb-4">
              {lang === 'zh' ? '应用验证与合作企业' : 'COOPERATION & FIELD VALIDATION PARTNERS'}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
              {ABOUT_PARTNERS.map((pt, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-white border border-gray-200/70 px-4 py-3.5"
                >
                  <div className="text-sm font-bold text-[#111827]">{t(pt.name)}</div>
                  <div className="mt-1 text-[11px] text-[#6B7280] leading-snug">{t(pt.scope)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* #about2 企业文化（深炭黑整卡） */}
      <section id="about2" className="py-6 scroll-mt-28">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-10">
          <div className="rounded-3xl bg-[#0B0E14] text-white p-8 sm:p-12 lg:p-14">
            <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-zinc-400">
              02 / {lang === 'zh' ? '企业文化' : 'CORPORATE CULTURE'}
            </div>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              {ABOUT_CULTURE.map((c, idx) => (
                <div key={idx} className="border-l-2 border-[#0052CC] pl-5">
                  <div className="text-xs font-semibold tracking-wider text-zinc-400">
                    {t(c.label)}
                  </div>
                  <div className="mt-2 text-lg sm:text-xl font-semibold text-white">
                    {t(c.text)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* #about3 核心团队（对标 EFL 首席科学家 + 总经理双栏卡） */}
      <section id="about3" className="py-14 lg:py-20 bg-[#F5F5F7] mt-12 border-y border-gray-200/80 scroll-mt-28">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-10">
          <div className="mb-10">
            <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#0052CC]">
              03 / {lang === 'zh' ? '核心团队' : 'LEADERSHIP'}
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#111827]">
              {lang === 'zh' ? '高校原创源头 × 产业化核心团队' : 'Academic Origin × Industrial Execution'}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {ABOUT_LEADERS.map((leader) => (
              <div
                key={leader.id}
                className="rounded-3xl bg-white border border-gray-200/80 p-7 sm:p-9 space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                  <div className="shrink-0">
                    {leader.avatar ? (
                      <img
                        src={leader.avatar}
                        alt={t(leader.name)}
                        className="h-36 w-36 rounded-full object-cover object-top border border-gray-200 bg-white"
                      />
                    ) : (
                      <EmptyCircleAvatar label={leader.name} />
                    )}
                  </div>

                  <div>
                    <span className="inline-block rounded-full bg-[#F5F5F7] border border-gray-200 px-3 py-1 text-xs font-semibold text-[#0052CC]">
                      {t(leader.role)}
                    </span>
                    <h3 className="mt-2.5 text-2xl font-bold text-[#111827]">{t(leader.name)}</h3>
                    <p className="mt-1.5 text-sm font-medium text-[#374151] leading-relaxed">
                      {t(leader.titleLine)}
                    </p>
                    <p className="mt-1 text-xs text-[#6B7280]">{t(leader.affiliation)}</p>
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-gray-100">
                  {leader.sections.map((sec, sIdx) => (
                    <div key={sIdx}>
                      <h4 className="text-sm font-bold text-[#111827] mb-2">{t(sec.heading)}</h4>
                      <ul className="space-y-1.5 text-sm text-[#4B5563]">
                        {sec.bullets.map((b, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2">
                            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#0052CC] shrink-0" />
                            <span>{t(b)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* #about4 荣誉与资质 */}
      <section id="about4" className="py-14 lg:py-20 bg-white scroll-mt-28">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-10">
          <div className="mb-8">
            <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#0052CC]">
              04 / {lang === 'zh' ? '荣誉与资质' : 'CREDENTIALS & COMPLIANCE'}
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#111827]">
              {lang === 'zh' ? '专利、国家标准与第三方检测认证' : 'Patents, Standards & Third-Party Verification'}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-[#F5F5F7] border border-gray-200/70 p-6 sm:p-8">
              <div className="flex items-center gap-2 text-base font-bold text-[#111827] mb-4">
                <Award className="h-5 w-5 text-[#0052CC]" />
                <span>{lang === 'zh' ? '知识产权与标准制定' : 'Patents & Standards'}</span>
              </div>
              <ul className="space-y-2.5 text-sm text-[#374151]">
                {ABOUT_CREDENTIALS.patentsAndStandards.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#0052CC] shrink-0" />
                    <span>{t(item)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#F5F5F7] border border-gray-200/70 p-6 sm:p-8">
              <div className="flex items-center gap-2 text-base font-bold text-[#111827] mb-4">
                <ShieldCheck className="h-5 w-5 text-[#0052CC]" />
                <span>{lang === 'zh' ? '计量检定与电磁安规测试' : 'Metrology, EMC & Safety'}</span>
              </div>
              <ul className="space-y-2.5 text-sm text-[#374151]">
                {ABOUT_CREDENTIALS.testingAndCompliance.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#0052CC] shrink-0" />
                    <span>{t(item)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* #about5 联系我们速览卡 */}
      <section id="about5" className="pb-16 scroll-mt-28">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-10">
          <div className="rounded-3xl bg-[#F5F5F7] border border-gray-200/80 p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3">
              <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#0052CC]">
                05 / {lang === 'zh' ? '联系启真' : 'CONTACT US'}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#111827]">
                {lang === 'zh' ? SITE_INFO.companyZh : SITE_INFO.companyEn}
              </h3>
              <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-[#374151] pt-1">
                <span className="inline-flex items-center gap-2">
                  <Phone className="h-4 w-4 text-[#0052CC]" />
                  {t(SITE_INFO.contactPerson)}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[#0052CC]" />
                  {SITE_INFO.email}
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#0052CC]" />
                  {t(SITE_INFO.address)}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-white rounded-2xl p-3.5 border border-gray-200/80 shrink-0">
              <img
                src="/assets/brand/wechat-qr.jpg"
                alt={lang === 'zh' ? '微信二维码' : 'WeChat QR'}
                className="h-24 w-24 rounded-xl object-cover"
              />
              <div className="text-xs text-[#4B5563]">
                <div className="font-bold text-[#111827] text-sm">
                  {lang === 'zh' ? '扫码添加微信' : 'Scan WeChat QR'}
                </div>
                <div className="mt-1">{lang === 'zh' ? '获取样品测试与资料' : 'Product brochures & testing'}</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
