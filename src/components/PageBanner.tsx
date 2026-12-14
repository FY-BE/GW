import React from 'react';
import { Link } from 'react-router-dom';
import { BilingualText } from '../data/siteData';
import { useLang } from '../context/LanguageContext';

interface PageBannerProps {
  kicker: BilingualText;
  title: BilingualText;
  subtitle?: BilingualText;
  breadcrumbs?: { label: BilingualText; path?: string }[];
}

export const PageBanner: React.FC<PageBannerProps> = ({
  kicker,
  title,
  subtitle,
  breadcrumbs,
}) => {
  const { lang, t } = useLang();

  return (
    <section className="pt-[72px] bg-[#F5F5F7] border-b border-gray-200/80">
      <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-10 py-10 sm:py-12">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="mb-3 flex flex-wrap items-center gap-2 text-xs text-[#6B7280]">
            <Link to="/" className="hover:text-[#0052CC]">
              {lang === 'zh' ? '首页' : 'Home'}
            </Link>
            {breadcrumbs.map((bc, idx) => (
              <React.Fragment key={idx}>
                <span>/</span>
                {bc.path ? (
                  <Link to={bc.path} className="hover:text-[#0052CC]">
                    {t(bc.label)}
                  </Link>
                ) : (
                  <span className="text-[#111827] font-medium">{t(bc.label)}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#0052CC]">
          {t(kicker)}
        </div>
        <h1 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#111827]">
          {t(title)}
        </h1>
        {subtitle && (
          <p className="mt-2.5 max-w-2xl text-sm sm:text-base text-[#4B5563]">
            {t(subtitle)}
          </p>
        )}
      </div>
    </section>
  );
};
