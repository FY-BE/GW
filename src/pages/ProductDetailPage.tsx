import React, { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Phone } from 'lucide-react';
import { PRODUCTS_LIST } from '../data/productsData';
import { SITE_INFO } from '../data/siteData';
import { useLang } from '../context/LanguageContext';
import { PageBanner } from '../components/PageBanner';
import { ProductMediaFrame } from '../components/ProductMediaFrame';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { lang, t } = useLang();
  const product = PRODUCTS_LIST.find((p) => p.id === id);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);

  if (!product) {
    return <Navigate to="/products" replace />;
  }

  const gallery = product.gallery && product.gallery.length > 0 ? product.gallery : null;
  const activeMedia = gallery ? gallery[activeGalleryIdx] : null;
  const currentImage = activeMedia ? activeMedia.src : product.image;
  const currentDarkFrame = activeMedia ? activeMedia.darkFrame : product.darkFrame;
  const relatedProducts = PRODUCTS_LIST.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="bg-white min-h-screen">
      <PageBanner
        kicker={{ zh: product.model, en: product.model }}
        title={product.name}
        breadcrumbs={[
          { label: { zh: '产品中心', en: 'Products' }, path: '/products' },
          { label: product.name },
        ]}
      />

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-10">
          <div className="mb-8">
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4B5563] hover:text-[#0052CC]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{lang === 'zh' ? '返回产品中心' : 'Back to Products'}</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-4">
              <div className="rounded-2xl bg-[#F5F5F7] border border-gray-200/80 p-4">
                <ProductMediaFrame
                  image={currentImage}
                  alt={t(product.name)}
                  model={product.model}
                  darkFrame={currentDarkFrame}
                  imageFit={currentDarkFrame ? 'contain' : product.imageFit}
                  className="aspect-[4/3]"
                />
              </div>

              {gallery && (
                <div className="grid grid-cols-3 gap-3">
                  {gallery.map((g, idx) => (
                    <button
                      key={g.src}
                      type="button"
                      onClick={() => setActiveGalleryIdx(idx)}
                      className={`rounded-xl border p-1.5 transition-all ${
                        idx === activeGalleryIdx
                          ? 'border-[#0052CC] bg-white shadow-sm'
                          : 'border-gray-200 bg-[#F5F5F7] opacity-80 hover:opacity-100'
                      }`}
                    >
                      <div className="aspect-[16/10] overflow-hidden rounded-lg bg-[#05070B]">
                        <img
                          src={g.src}
                          alt={t(g.caption)}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div className="mt-1.5 text-[11px] font-medium text-[#374151]">
                        {t(g.caption)}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="inline-block rounded-full bg-[#F5F5F7] border border-gray-200 px-3 py-1 text-xs font-mono font-semibold text-[#0052CC]">
                  {product.model}
                </span>
                <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-[#111827]">
                  {t(product.name)}
                </h2>
                <p className="mt-3 text-base text-[#4B5563] leading-relaxed">
                  {t(product.shortDesc)}
                </p>
              </div>

              <div className="rounded-2xl bg-[#F5F5F7] border border-gray-200/70 p-6 space-y-3">
                <h3 className="text-sm font-semibold text-[#111827]">
                  {lang === 'zh' ? '产品特性' : 'Key Features'}
                </h3>
                <ul className="space-y-2.5">
                  {product.highlights.map((hl, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-[#374151]">
                      <Check className="h-4 w-4 text-[#0052CC] shrink-0 mt-0.5" />
                      <span>{t(hl)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-[#111827] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0052CC] transition-colors"
                >
                  {lang === 'zh' ? '申请样机与选型沟通' : 'Request Consultation'}
                </Link>
                <a
                  href={`tel:${SITE_INFO.phoneRaw}`}
                  className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-[#111827] hover:border-[#0052CC] hover:text-[#0052CC] transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>{t(SITE_INFO.contactPerson)}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-14">
            <h3 className="text-xl font-bold text-[#111827] mb-5">
              {lang === 'zh' ? '关键规格参数' : 'Specifications'}
            </h3>
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
              <table className="w-full text-left text-sm">
                <tbody>
                  {product.specs.map((row, idx) => (
                    <tr key={idx} className="border-b border-gray-100 last:border-b-0">
                      <th className="w-1/3 bg-[#F5F5F7] px-5 py-3.5 font-semibold text-[#111827]">
                        {t(row.label)}
                      </th>
                      <td className="px-5 py-3.5 text-[#374151]">{t(row.value)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-16 pt-12 border-t border-gray-200">
            <h3 className="text-lg font-bold text-[#111827] mb-6">
              {lang === 'zh' ? '其他产品' : 'More Products'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 rounded-2xl bg-[#E8EBF0] p-5">
              {relatedProducts.map((rp) => (
                <Link
                  key={rp.id}
                  to={`/products/${rp.id}`}
                  className="rounded-2xl bg-white p-4 hover:shadow-md transition-shadow"
                >
                  <ProductMediaFrame
                    image={rp.image}
                    alt={t(rp.name)}
                    model={rp.model}
                    darkFrame={rp.darkFrame}
                    imageFit={rp.imageFit}
                    className="aspect-[4/3]"
                  />
                  <div className="pt-3.5 text-center text-sm font-semibold text-[#111827]">
                    {t(rp.name)}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
