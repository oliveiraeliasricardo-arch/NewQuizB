import React, { useState } from 'react';
import appIconSrc from '../assets/images/quiz_biblico_icon_1796151967104.jpg';

interface AppBrandIconProps {
  className?: string;
}

export const AppBrandIcon: React.FC<AppBrandIconProps> = ({ className = 'w-8 h-8' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <span
      className={`inline-flex items-center justify-center rounded-xl overflow-hidden border border-[#F59E0B]/45 bg-[#1A0E05] shadow-sm shrink-0 ${className}`}
    >
      {!imgFailed ? (
        <img
          src={appIconSrc}
          alt="Ícone do Quiz Bíblico — Bíblia Sagrada aberta com luz dourada"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <svg
          viewBox="0 0 64 64"
          className="w-[78%] h-[78%]"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M32 9C34.8 14 36 17 34.5 20C33.5 21.8 32 22.5 32 22.5C32 22.5 30.5 21.8 29.5 20C28 17 29.2 14 32 9Z"
            fill="#FDCB35"
          />
          <path
            d="M32 22V39M25 28H39"
            stroke="#FDCB35"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M11 28C19 25 26 27 32 32C38 27 45 25 53 28V49C45 46 38 48 32 53C26 48 19 46 11 49V28Z"
            fill="#FAF0DC"
            fillOpacity="0.16"
            stroke="#F59E0B"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path d="M32 32V53" stroke="#F59E0B" strokeWidth="2.5" />
        </svg>
      )}
    </span>
  );
};
