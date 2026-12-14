import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';
import { useLang } from '../context/LanguageContext';

export const Footer: React.FC = () => {
  const { lang, t } = useLang();

  return (
    <footer className="bg-[#F5F5F7] text-[#374151] border-t border-gray-200/80">
      <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-10 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <Link to="/" className="inline-block">
              <img
                src="/assets/brand/logo-color.png"
                alt={lang === 'zh' ? SITE_INFO.companyZh : SITE_INFO.companyEn}
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-[#6B7280] max-w-md">{t(SITE_INFO.slogan)}</p>
            <div className="space-y-2 text-sm text-[#374151]">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#0052CC] shrink-0" />
                <a
                  href={`tel:${SITE_INFO.phoneRaw}`}
                  className="font-semibold text-[#111827] hover:text-[#0052CC]"
                >
                  {t(SITE_INFO.contactPerson)}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#0052CC] shrink-0" />
                <a href={`mailto:${SITE_INFO.email}`} className="hover:text-[#0052CC]">
                  {SITE_INFO.email}
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-[#0052CC] shrink-0 mt-0.5" />
                <span>{t(SITE_INFO.address)}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-2.5 text-sm">
            <h4 className="font-semibold text-[#111827]">
              {lang === 'zh' ? '产品中心' : 'Products'}
            </h4>
            <ul className="space-y-2 text-[#6B7280]">
              <li>
                <Link to="/products/cm-link" className="hover:text-[#0052CC]">
                  CM-Link
                </Link>
              </li>
              <li>
                <Link to="/products/ucm-standard" className="hover:text-[#0052CC]">
                  UCM-4 / V3.0
                </Link>
              </li>
              <li>
                <Link to="/products/ucm-kit" className="hover:text-[#0052CC]">
                  UCM-KIT
                </Link>
              </li>
              <li>
                <Link to="/products/uwg-pipe" className="hover:text-[#0052CC]">
                  UWG-Ring
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-2.5 text-sm">
            <h4 className="font-semibold text-[#111827]">
              {lang === 'zh' ? '公司导航' : 'Company'}
            </h4>
            <ul className="space-y-2 text-[#6B7280]">
              <li>
                <Link to="/solutions" className="hover:text-[#0052CC]">
                  {lang === 'zh' ? '解决方案' : 'Solutions'}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#0052CC]">
                  {lang === 'zh' ? '关于启真' : 'About'}
                </Link>
              </li>
              <li>
                <Link to="/about#about3" className="hover:text-[#0052CC]">
                  {lang === 'zh' ? '核心团队' : 'Team'}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#0052CC]">
                  {lang === 'zh' ? '联系我们' : 'Contact'}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 flex flex-col items-start lg:items-end">
            <div className="rounded-2xl bg-white border border-gray-200/80 p-3 flex items-center gap-3.5 shadow-sm">
              <img
                src="/assets/brand/wechat-qr.jpg"
                alt={lang === 'zh' ? '赵经理微信二维码' : 'Manager Zhao WeChat QR'}
                className="h-20 w-20 rounded-lg object-cover border border-gray-100"
              />
              <div className="text-xs leading-relaxed">
                <div className="font-semibold text-[#111827]">
                  {lang === 'zh' ? '微信扫码联系' : 'Scan on WeChat'}
                </div>
                <div className="text-[#6B7280] mt-0.5">
                  {lang === 'zh' ? '选型与技术对接' : 'Selection & Support'}
                </div>
                <div className="text-[#0052CC] font-semibold mt-1">{SITE_INFO.domain}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#6B7280]">
          <div>{t(SITE_INFO.copyright)}</div>
          <div>{t(SITE_INFO.icpPlaceholder) || SITE_INFO.domain}</div>
        </div>
      </div>
    </footer>
  );
};
