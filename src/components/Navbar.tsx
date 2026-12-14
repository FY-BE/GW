import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Globe, Menu, Phone, X } from 'lucide-react';
import { NAV_ITEMS, SITE_INFO } from '../data/siteData';
import { useLang } from '../context/LanguageContext';
import { BrandLogo } from './BrandLogo';

export const Navbar: React.FC = () => {
  const { lang, toggleLang, t } = useLang();
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  const solidHeader = !isHome || scrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        solidHeader
          ? 'bg-white/95 backdrop-blur-md border-b border-gray-200/80 shadow-[0_2px_16px_rgba(0,0,0,0.04)]'
          : 'bg-[#05070B]/70 backdrop-blur-md border-b border-white/10'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-site items-center justify-between px-4 sm:px-6 lg:px-10">
        <BrandLogo variant={solidHeader ? 'color' : 'light'} />

        <nav className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const active =
              item.path === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.path);
            return (
              <Link
                key={item.id}
                to={item.path}
                className={`relative py-2 text-[14px] font-medium transition-colors ${
                  solidHeader
                    ? active
                      ? 'text-[#0052CC] font-semibold'
                      : 'text-[#374151] hover:text-[#111827]'
                    : active
                      ? 'text-white font-semibold'
                      : 'text-zinc-300 hover:text-white'
                }`}
              >
                {t(item.label)}
                {active && (
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full ${
                      solidHeader ? 'bg-[#0052CC]' : 'bg-white'
                    }`}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href={`tel:${SITE_INFO.phoneRaw}`}
            className={`hidden md:inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all ${
              solidHeader
                ? 'border border-gray-200 bg-[#F5F5F7] text-[#111827] hover:border-[#0052CC] hover:text-[#0052CC]'
                : 'border border-white/20 bg-white/5 text-white hover:bg-white/15'
            }`}
          >
            <Phone className="h-3.5 w-3.5" />
            <span className="tabular-nums">{SITE_INFO.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === 'zh' ? 'Switch to English' : '切换为中文'}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all ${
              solidHeader
                ? 'border border-gray-200 bg-white text-[#111827] hover:bg-[#F5F5F7]'
                : 'border border-white/20 bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{lang === 'zh' ? 'EN' : '中文'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Menu"
            className={`inline-flex lg:hidden items-center justify-center rounded-lg p-2 transition-colors ${
              solidHeader ? 'text-[#111827] hover:bg-gray-100' : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white px-5 py-4 space-y-1 shadow-lg">
          {NAV_ITEMS.map((item) => {
            const active =
              item.path === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.path);
            return (
              <Link
                key={item.id}
                to={item.path}
                className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                  active ? 'bg-[#F5F5F7] text-[#0052CC] font-semibold' : 'text-[#111827]'
                }`}
              >
                {t(item.label)}
              </Link>
            );
          })}
          <div className="pt-2 border-t border-gray-100">
            <a
              href={`tel:${SITE_INFO.phoneRaw}`}
              className="flex items-center gap-2 rounded-xl bg-[#F5F5F7] px-3.5 py-2.5 text-sm font-semibold text-[#111827]"
            >
              <Phone className="h-4 w-4 text-[#0052CC]" />
              <span>{t(SITE_INFO.contactPerson)}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
