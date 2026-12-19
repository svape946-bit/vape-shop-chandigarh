import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { PRODUCTS, STORE_INFO } from '@/data/mockData';
import { getAllBrandEntries, getBrandSlug } from '@/data/seoData';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { ChevronRight, Flame, ShieldCheck, Truck } from 'lucide-react';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllBrandEntries(PRODUCTS).map((b) => ({
    slug: b.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const brandEntry = getAllBrandEntries(PRODUCTS).find((b) => b.slug === slug);

  if (!brandEntry) {
    return {
      title: 'Brand Not Found | Vape Shop Chandigarh',
    };
  }

  const canonicalUrl = `https://www.vapeshoppchandigarh.com/brand/${brandEntry.slug}`;

  return {
    title: `Buy ${brandEntry.name} Vapes in Chandigarh | 30 Min Delivery`,
    description: `Shop 100% authentic ${brandEntry.name} vapes, pods & e-liquids at Vape Shop Chandigarh. Scratch QR code verified stock with 30-min express delivery across Chandigarh, Mohali & Panchkula. COD & UPI.`,
    keywords: [
      `${brandEntry.name.toLowerCase()} chandigarh`,
      `buy ${brandEntry.name.toLowerCase()} online chandigarh`,
      `${brandEntry.name.toLowerCase()} price chandigarh`,
      `${brandEntry.name.toLowerCase()} mohali`,
      `${brandEntry.name.toLowerCase()} panchkula`,
      'vape shop chandigarh',
      'vape store chandigarh',
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${brandEntry.name} Vapes & Pods in Chandigarh | Vape Shop Chandigarh`,
      description: `Original ${brandEntry.name} devices delivered in 30 mins across Chandigarh Tricity.`,
      url: canonicalUrl,
      type: 'website',
      images: [
        {
          url: '/images/google-search-banner.jpg',
          width: 1200,
          height: 630,
          alt: `${brandEntry.name} - Vape Shop Chandigarh`,
        },
      ],
    },
  };
}

export default async function BrandPage({ params }: PageProps) {
  const { slug } = await params;
  const allBrands = getAllBrandEntries(PRODUCTS);
  const brandEntry = allBrands.find((b) => b.slug === slug);

  if (!brandEntry) {
    notFound();
  }

  const brandProducts = PRODUCTS.filter((p) => getBrandSlug(p.brand) === slug);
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
      {
        '@type': 'ListItem',
        position: 3,
        name: `${brandEntry.name} Vapes`,
        item: `${baseUrl}/brand/${brandEntry.slug}`,
      },
    ],
  };

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${brandEntry.name} Collection - Vape Shop Chandigarh`,
    numberOfItems: brandProducts.length,
    itemListElement: brandProducts.map((product, index) => ({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />

      <Navbar />

      <main className="bg-slate-50 min-h-screen py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs sm:text-sm text-slate-500">
            <Link href="/" className="hover:text-emerald-600 transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link href="/products" className="hover:text-emerald-600 transition-colors">All Products</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-900 font-semibold">{brandEntry.name}</span>
          </nav>

          {/* Brand Header Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 mb-8 shadow-xs">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
              <Flame className="w-3.5 h-3.5 text-emerald-600" />
              <span>{brandProducts.length} Original {brandEntry.name} Items In-Stock</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Buy <span className="text-emerald-600">{brandEntry.name}</span> in Chandigarh
            </h1>
            <p className="text-slate-600 text-sm sm:text-base mt-3 max-w-3xl">
              100% genuine factory-sealed {brandEntry.name} devices &amp; flavors with scratch-off QR verification. Superfast 30-min doorstep delivery across Chandigarh, Mohali, Panchkula &amp; Zirakpur.
            </p>
            <div className="flex flex-wrap gap-3 mt-5 text-xs font-semibold text-slate-700">
              <span className="inline-flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Official {brandEntry.name} QR Verification
              </span>
              <span className="inline-flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg">
                <Truck className="w-4 h-4 text-emerald-600" />
                30-Min Cash on Delivery
              </span>
            </div>
          </div>

          {/* All Brands Quick Switcher */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            <Link
              href="/products"
              className="bg-white hover:bg-emerald-600 hover:text-white text-slate-700 border border-slate-200 text-xs font-bold px-3 py-1.5 rounded-lg transition-colors"
            >
              All Brands
            </Link>
            {allBrands.map((b) => (
              <Link
                key={b.slug}
                href={`/brand/${b.slug}`}
                className={`text-xs font-bold px-3 py-1.5 rounded-lg border transition-colors ${
                  b.slug === brandEntry.slug
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-white hover:bg-emerald-600 hover:text-white text-slate-700 border-slate-200'
                }`}
              >
                {b.name} ({b.count})
              </Link>
            ))}
          </div>

          {/* Brand Products Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {brandProducts.map((product) => (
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
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Order</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
