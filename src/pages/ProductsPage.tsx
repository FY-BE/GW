import React, { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PRODUCT_CATEGORIES, PRODUCTS_LIST, ProductCategoryKey } from '../data/productsData';
import { useLang } from '../context/LanguageContext';
import { PageBanner } from '../components/PageBanner';
import { ProductMediaFrame } from '../components/ProductMediaFrame';

export const ProductsPage: React.FC = () => {
  const { lang, t } = useLang();
  const [searchParams, setSearchParams] = useSearchParams();
  const rawCat = searchParams.get('category') as ProductCategoryKey | null;
  const activeCategory: ProductCategoryKey = PRODUCT_CATEGORIES.some((c) => c.key === rawCat)
    ? (rawCat as ProductCategoryKey)
    : 'all';

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return PRODUCTS_LIST;
    return PRODUCTS_LIST.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const activeCategoryObj = PRODUCT_CATEGORIES.find((c) => c.key === activeCategory) || PRODUCT_CATEGORIES[0];

  const handleSelectCategory = (key: ProductCategoryKey) => {
    if (key === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: key });
    }
  };

  return (
    <div className="bg-white min-h-screen">
      <PageBanner
        kicker={{ zh: 'PRODUCT CENTER', en: 'PRODUCT CENTER' }}
        title={{ zh: '产品中心', en: 'Products' }}
        subtitle={{
          zh: '点击任意产品查看核心参数与接口详情',
          en: 'Select any product card to view key specifications and interfaces',
        }}
        breadcrumbs={[{ label: { zh: '产品中心', en: 'Products' } }]}
      />

      {/* 1:1 复刻 EFL 截图：左侧纯白竖向分类 + 右侧浅灰圆角容器配纯白极简卡片（1 图 + 1 名称） */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* 左侧分类导航 */}
            <aside className="lg:col-span-3 rounded-2xl bg-white border border-gray-200/80 py-3">
              <div className="px-4 py-2 text-xs font-semibold tracking-wider text-[#6B7280] uppercase">
                {lang === 'zh' ? '产品分类' : 'Categories'}
              </div>
              <div className="mt-1 flex flex-wrap lg:flex-col gap-1.5 px-2">
                {PRODUCT_CATEGORIES.map((cat) => {
                  const isActive = cat.key === activeCategory;
                  return (
                    <button
                      key={cat.key}
                      type="button"
                      onClick={() => handleSelectCategory(cat.key)}
                      className={`relative shrink-0 text-left px-4 py-2.5 rounded-xl text-sm transition-colors flex items-center gap-2.5 ${
                        isActive
                          ? 'bg-[#F5F5F7] text-[#0052CC] font-semibold'
                          : 'text-[#374151] hover:bg-gray-50 hover:text-[#111827]'
                      }`}
                    >
                      <span
                        className={`h-4 w-[2.5px] rounded-full transition-colors ${
                          isActive ? 'bg-[#0052CC]' : 'bg-transparent'
                        }`}
                      />
                      <span>{t(cat.label)}</span>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* 右侧浅灰大面板 + 纯白圆角产品卡（严格 1 图 + 1 名称） */}
            <div className="lg:col-span-9 rounded-2xl bg-[#E8EBF0] p-5 sm:p-7">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-base font-semibold text-[#111827]">
                  {t(activeCategoryObj.label)}
                </h2>
                <span className="text-xs text-[#6B7280] tabular-nums">
                  {filteredProducts.length} {lang === 'zh' ? '项' : 'Items'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredProducts.map((product) => (
                  <Link
                    key={product.id}
                    to={`/products/${product.id}`}
                    className="group rounded-2xl bg-white p-4 transition-all hover:shadow-[0_10px_28px_rgba(17,24,39,0.08)] flex flex-col"
                  >
                    <ProductMediaFrame
                      image={product.image}
                      alt={t(product.name)}
                      model={product.model}
                      darkFrame={product.darkFrame}
                      imageFit={product.imageFit}
                      className="aspect-[4/3]"
                    />
                    <div className="pt-4 pb-1 px-1 text-center">
                      <h3 className="text-[15px] font-semibold text-[#111827] group-hover:text-[#0052CC] transition-colors">
                        {t(product.name)}
                      </h3>
                      <div className="mt-1 text-xs font-mono text-[#6B7280]">{product.model}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
