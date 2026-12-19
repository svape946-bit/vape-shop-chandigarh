import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { PRODUCTS, CATEGORIES, STORE_INFO } from '@/data/mockData';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { Flame, ChevronRight, ShieldCheck, Truck, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'All Vapes, Pod Kits & Nic Salts Catalog | Vape Shop Chandigarh',
  description: `Browse all ${PRODUCTS.length} authentic disposable vapes, refillable pod kits, coils, and imported nic salts available in Chandigarh with 30-min express delivery & Cash on Delivery.`,
  keywords: [
    'vape shop chandigarh',
    'all vapes price chandigarh',
    'buy disposable vape online chandigarh',
    'elfbar price chandigarh',
    'iget price chandigarh',
    'iqos iluma chandigarh',
    'caliburn pod kit chandigarh',
  ],
  alternates: {
    canonical: 'https://www.vapeshoppchandigarh.com/products',
  },
  openGraph: {
    title: `All ${PRODUCTS.length} Authentic Vapes & Pod Kits | Vape Shop Chandigarh`,
    description: '100% genuine factory-sealed vapes with QR code verification & 30-min Tricity delivery.',
    url: 'https://www.vapeshoppchandigarh.com/products',
    type: 'website',
    images: [
      {
        url: '/images/google-search-banner.jpg',
        width: 1200,
        height: 630,
        alt: 'Vape Shop Chandigarh Complete Product Catalog',
      },
    ],
  },
};

export default function AllProductsCatalogPage() {
  const baseUrl = 'https://www.vapeshoppchandigarh.com';

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: baseUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'All Products',
        item: `${baseUrl}/products`,
      },
    ],
  };

  const catalogSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Complete Vape Catalog - Vape Shop Chandigarh',
    numberOfItems: PRODUCTS.length,
    itemListElement: PRODUCTS.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `${baseUrl}/product/${product.slug}`,
      name: product.name,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(catalogSchema) }}
      />

      <Navbar />

      <main className="bg-slate-50 min-h-screen py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs sm:text-sm text-slate-500">
            <Link href="/" className="hover:text-emerald-600 transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-900 font-semibold">All Products ({PRODUCTS.length})</span>
          </nav>

          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
              <Flame className="w-4 h-4 text-emerald-600" />
              <span>{PRODUCTS.length} Verified Products In-Stock</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              All Vapes &amp; Pod Kits at <span className="text-emerald-600">Vape Shop Chandigarh</span>
            </h1>
            <p className="text-slate-600 text-sm sm:text-base mt-3">
              100% genuine factory-sealed stock with scratch QR verification. Same-day 30-min express delivery across Chandigarh, Mohali, Panchkula &amp; Zirakpur.
            </p>
          </div>

          {/* Category Quick Navigation */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`/category/${cat.slug}`}
                className="bg-white hover:bg-emerald-600 hover:text-white text-slate-800 border border-slate-200 text-xs sm:text-sm font-bold px-4 py-2 rounded-xl transition-all shadow-2xs"
              >
                {cat.title} &rarr;
              </Link>
            ))}
          </div>

          {/* All Products Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {PRODUCTS.map((product) => (
              <article
                key={product.id}
                className="group rounded-xl sm:rounded-2xl bg-white border border-slate-200 hover:border-emerald-500 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-xl"
              >
                <Link
                  href={`/product/${product.slug}`}
                  className="relative w-full aspect-square bg-slate-50 overflow-hidden block"
                >
                  <Image
                    src={product.image}
                    alt={`${product.name} - Vape Shop Chandigarh`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                  />
                  {product.puffCount && (
                    <span className="absolute top-2 left-2 bg-slate-900/85 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {product.puffCount.toLocaleString()} Puffs
                    </span>
                  )}
                </Link>

                <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider block">
                      {product.brand}
                    </span>
                    <Link href={`/product/${product.slug}`} className="block mt-1">
                      <h2 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-2 leading-snug">
                        {product.name}
                      </h2>
                    </Link>
                  </div>

                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-sm sm:text-base font-black text-slate-900">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-[10px] sm:text-xs text-slate-400 line-through">
                        ₹{product.originalPrice.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <a
                      href={`https://wa.me/${STORE_INFO.whatsapp}?text=${encodeURIComponent(`Hi Vape Shop Chandigarh! I want to order ${product.name} (₹${product.price}).`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-2.5 py-1.5 rounded-lg transition-colors"
                      title={`Order ${product.name} on WhatsApp`}
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Order</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Trust Banner */}
          <div className="mt-12 bg-slate-950 text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/30">
                <Truck className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold">Need Help Choosing a Vape in Chandigarh?</h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                  Message our Tricity team for instant recommendations &amp; 30-min Cash on Delivery dispatch.
                </p>
              </div>
            </div>
            <a
              href={`https://wa.me/${STORE_INFO.whatsapp}?text=Hi%20Vape%20Shop%20Chandigarh%2C%20please%20help%20me%20choose%20a%20vape.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-6 py-3 rounded-xl text-sm whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
