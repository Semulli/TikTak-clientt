import Link from 'next/link';
import React from 'react';

export default function Breadcrumb({ category }: { category?: string }) {
  return (
    <div className="w-full bg-[#F7F7FB]">
      <div className="max-w-6xl pt-0 pb-0 px-0">
        <nav className="text-[#7D8592] text-[15px] font-medium" aria-label="Breadcrumb">
          <ol className="list-none flex items-center gap-1">
            <li>
              <Link href="/" className="hover:underline hover:text-[#2D6FD3] transition-colors cursor-pointer">Ana səhifə</Link>
            </li>
            {category && <>
              <span className="mx-1">/</span>
              <li className="text-[#23263B]">{category}</li>
            </>}
          </ol>
        </nav>
      </div>
    </div>
  );
} 