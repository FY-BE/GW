import React from 'react';
import { BilingualText } from '../data/siteData';
import { useLang } from '../context/LanguageContext';

interface ProductMediaFrameProps {
  image: string | null;
  alt: string;
  model: string;
  darkFrame?: boolean;
  imageFit?: 'cover' | 'contain';
  className?: string;
}

export const ProductMediaFrame: React.FC<ProductMediaFrameProps> = ({
  image,
  alt,
  model,
  darkFrame = false,
  imageFit = 'contain',
  className = 'aspect-[4/3]',
}) => {
  const { lang } = useLang();

  if (!image) {
    return (
      <div
        className={`${className} w-full rounded-xl border border-dashed border-gray-300 bg-[#F5F5F7] flex flex-col items-center justify-center gap-1.5 p-4 text-center`}
      >
        <span className="font-mono text-[11px] font-semibold tracking-wider text-[#0052CC]">
          {model}
        </span>
        <span className="text-xs text-[#6B7280]">
          {lang === 'zh' ? '实机图待补充' : 'Photo Pending'}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`${className} w-full overflow-hidden rounded-xl flex items-center justify-center ${
        darkFrame ? 'bg-[#05070B]' : 'bg-[#F5F5F7] p-4'
      }`}
    >
      <img
        src={image}
        alt={alt}
        className={`h-full w-full ${imageFit === 'cover' ? 'object-cover' : 'object-contain'}`}
      />
    </div>
  );
};

interface EmptyCircleAvatarProps {
  label: BilingualText;
}

export const EmptyCircleAvatar: React.FC<EmptyCircleAvatarProps> = ({ label }) => {
  const { lang, t } = useLang();
  return (
    <div className="h-36 w-36 rounded-full border border-dashed border-gray-300 bg-[#F5F5F7] flex flex-col items-center justify-center text-center px-3">
      <span className="text-sm font-semibold text-[#111827]">{t(label)}</span>
      <span className="mt-1 text-[11px] text-[#6B7280]">
        {lang === 'zh' ? '形象照待补充' : 'Portrait Pending'}
      </span>
    </div>
  );
};
