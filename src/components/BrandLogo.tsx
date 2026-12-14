import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_INFO } from '../data/siteData';
import { useLang } from '../context/LanguageContext';

interface BrandLogoProps {
  variant?: 'color' | 'light';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'color', className = '' }) => {
  const { lang } = useLang();

  if (variant === 'color') {
    return (
      <Link to="/" className={`inline-flex items-center gap-2 shrink-0 ${className}`}>
        <img
          src="/assets/brand/logo-color.png"
          alt={lang === 'zh' ? SITE_INFO.companyZh : SITE_INFO.companyEn}
          className="h-8 md:h-9 w-auto object-contain"
        />
      </Link>
    );
  }

  return (
    <Link to="/" className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      <img
        src="/assets/brand/logo-icon.png"
        alt="QIZHEN"
        className="h-8 w-8 object-contain brightness-0 invert"
      />
      <div className="leading-none">
        <div className="text-[16px] font-bold tracking-wider text-white">
          {lang === 'zh' ? SITE_INFO.brandZh : SITE_INFO.brandEn}
        </div>
        {lang === 'zh' && (
          <div className="mt-0.5 text-[10px] font-medium tracking-[0.2em] text-zinc-400">
            {SITE_INFO.brandEn}
          </div>
        )}
      </div>
    </Link>
  );
};
