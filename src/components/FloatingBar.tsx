import React from 'react';
import { ArrowUp, Mail, Phone } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';
import { useLang } from '../context/LanguageContext';

export const FloatingBar: React.FC = () => {
  const { lang } = useLang();

  return (
    <div className="fixed right-4 bottom-6 z-40 hidden sm:flex flex-col gap-2">
      <a
        href={`tel:${SITE_INFO.phoneRaw}`}
        title={lang === 'zh' ? '拨打服务热线' : 'Call Hotline'}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white/95 text-[#111827] shadow-md backdrop-blur transition-colors hover:border-[#0052CC] hover:text-[#0052CC]"
      >
        <Phone className="h-4 w-4" />
      </a>
      <a
        href={`mailto:${SITE_INFO.email}`}
        title={SITE_INFO.email}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white/95 text-[#111827] shadow-md backdrop-blur transition-colors hover:border-[#0052CC] hover:text-[#0052CC]"
      >
        <Mail className="h-4 w-4" />
      </a>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        title={lang === 'zh' ? '回到顶部' : 'Back to Top'}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white/95 text-[#111827] shadow-md backdrop-blur transition-colors hover:border-[#0052CC] hover:text-[#0052CC]"
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </div>
  );
};
