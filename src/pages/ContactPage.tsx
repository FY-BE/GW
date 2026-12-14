import React, { useState } from 'react';
import { Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';
import { useLang } from '../context/LanguageContext';
import { PageBanner } from '../components/PageBanner';

export const ContactPage: React.FC = () => {
  const { lang, t } = useLang();
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [requirement, setRequirement] = useState('');
  const [copied, setCopied] = useState(false);

  const summaryText =
    lang === 'zh'
      ? `联系人：${name || '未填'}\n单位：${company || '未填'}\n电话：${phone || '未填'}\n需求描述：${requirement || '未填'}`
      : `Name: ${name || 'N/A'}\nCompany: ${company || 'N/A'}\nPhone: ${phone || 'N/A'}\nInquiry: ${requirement || 'N/A'}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      lang === 'zh'
        ? `官网商务咨询 - ${company || name || '客户'}`
        : `Website Inquiry - ${company || name || 'Client'}`
    );
    const body = encodeURIComponent(summaryText);
    window.location.href = `mailto:${SITE_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="bg-white min-h-screen">
      <PageBanner
        kicker={{ zh: 'CONTACT US', en: 'CONTACT US' }}
        title={{ zh: '联系我们', en: 'Contact Us' }}
        subtitle={{
          zh: '欢迎注塑机、压铸机、管材挤出产线及智能制造合作企业垂询对接',
          en: 'Connect with our engineering team for demo units, testing, and system integration',
        }}
        breadcrumbs={[{ label: { zh: '联系我们', en: 'Contact' } }]}
      />

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl bg-[#F5F5F7] border border-gray-200/80 p-6 sm:p-7 space-y-5">
                <h2 className="text-xl font-bold text-[#111827]">
                  {lang === 'zh' ? '直连联系方式' : 'Direct Channels'}
                </h2>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Phone className="h-4 w-4 text-[#0052CC] shrink-0 mt-1" />
                    <div>
                      <div className="text-xs text-[#6B7280]">
                        {lang === 'zh' ? '商务与技术热线' : 'Direct Phone'}
                      </div>
                      <a
                        href={`tel:${SITE_INFO.phoneRaw}`}
                        className="mt-0.5 block text-base font-bold text-[#111827] hover:text-[#0052CC]"
                      >
                        {t(SITE_INFO.contactPerson)}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="h-4 w-4 text-[#0052CC] shrink-0 mt-1" />
                    <div>
                      <div className="text-xs text-[#6B7280]">
                        {lang === 'zh' ? '官方邮箱' : 'Official Email'}
                      </div>
                      <a
                        href={`mailto:${SITE_INFO.email}`}
                        className="mt-0.5 block font-semibold text-[#111827] hover:text-[#0052CC]"
                      >
                        {SITE_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 text-[#0052CC] shrink-0 mt-1" />
                    <div>
                      <div className="text-xs text-[#6B7280]">
                        {lang === 'zh' ? '研发运营地址' : 'Office Address'}
                      </div>
                      <div className="mt-0.5 text-[#374151] leading-relaxed">
                        {t(SITE_INFO.address)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-[#F5F5F7] border border-gray-200/80 p-6 flex items-center gap-5">
                <img
                  src="/assets/brand/wechat-qr.jpg"
                  alt={lang === 'zh' ? '微信二维码' : 'WeChat QR'}
                  className="h-28 w-28 rounded-xl bg-white p-1 border border-gray-200 object-cover"
                />
                <div className="space-y-1">
                  <div className="text-base font-bold text-[#111827]">
                    {lang === 'zh' ? '微信扫码即时沟通' : 'WeChat Direct Support'}
                  </div>
                  <p className="text-xs text-[#4B5563] leading-relaxed">
                    {lang === 'zh'
                      ? '扫码添加赵经理微信，快速预约设备样机试用与参数方案评估。'
                      : 'Scan to reach Manager Zhao directly for hardware demos and evaluation.'}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl bg-[#F5F5F7] border border-gray-200/80 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-[#111827]">
                {lang === 'zh' ? '需求登记与邮件发送' : 'Send an Inquiry'}
              </h2>
              <p className="mt-1.5 text-sm text-[#4B5563]">
                {lang === 'zh'
                  ? '填写简要设备吨位或应用场景，点击下方按钮可唤起邮件客户端或一键复制摘要。'
                  : 'Enter your details below to launch an email draft or copy your inquiry summary.'}
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                      {lang === 'zh' ? '您的姓名' : 'Your Name'}
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={lang === 'zh' ? '例如：张先生' : 'e.g. Alex Zhang'}
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#0052CC]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                      {lang === 'zh' ? '联系电话' : 'Phone Number'}
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={lang === 'zh' ? '手机或座机号码' : 'Phone number'}
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#0052CC]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                    {lang === 'zh' ? '企业名称 / 部门' : 'Company / Department'}
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={lang === 'zh' ? '整机厂或制造企业名称' : 'Company name'}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#0052CC]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                    {lang === 'zh' ? '设备类型与监测需求' : 'Equipment & Requirements'}
                  </label>
                  <textarea
                    rows={4}
                    value={requirement}
                    onChange={(e) => setRequirement(e.target.value)}
                    placeholder={
                      lang === 'zh'
                        ? '例如：3000T 注塑机前装锁模力监测 / UCM 便携校验套装 / 管材在线壁厚监测'
                        : 'e.g. 3000T molding press clamping force monitoring / UCM portable kit / inline pipe gauging'
                    }
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#0052CC]"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#111827] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0052CC] transition-colors"
                  >
                    <Send className="h-4 w-4" />
                    <span>{lang === 'zh' ? '发送到官方邮箱' : 'Send via Email'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#111827] hover:border-[#0052CC] hover:text-[#0052CC] transition-colors"
                  >
                    {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                    <span>
                      {copied
                        ? lang === 'zh'
                          ? '已复制内容'
                          : 'Copied'
                        : lang === 'zh'
                          ? '复制咨询信息'
                          : 'Copy Summary'}
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
