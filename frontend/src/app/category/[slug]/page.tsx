import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { PRODUCTS, CATEGORIES, STORE_INFO } from '@/data/mockData';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { ChevronRight, Flame, ShieldCheck, Truck } from 'lucide-react';

const CATEGORY_MAP: Record<string, 'disposable' | 'pod-system' | 'e-liquid' | 'accessories'> = {
  'disposable-vapes-chandigarh': 'disposable',
  'pod-kits-chandigarh': 'pod-system',
  'nic-salts-chandigarh': 'e-liquid',
  'vape-accessories-chandigarh': 'accessories',
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CATEGORIES.map((cat) => ({
    slug: cat.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    return {
      title: 'Category Not Found | Vape Shop Chandigarh',
    };
  }

  const canonicalUrl = `https://www.vapeshoppchandigarh.com/category/${category.slug}`;

  return {
    title: `${category.title} in Chandigarh | 30 Min Delivery`,
    description: `${category.description} Order 100% authentic ${category.title.toLowerCase()} in Chandigarh, Mohali & Panchkula with 30-min express delivery and Cash on Delivery.`,
    keywords: [
      `${category.title.toLowerCase()} chandigarh`,
      `buy ${category.title.toLowerCase()} online chandigarh`,
      'vape shop chandigarh',
      'vape delivery tricity',
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${category.title} | Vape Shop Chandigarh`,
      description: category.description,
      url: canonicalUrl,
      type: 'website',
      images: [
        {
          url: '/images/google-search-banner.jpg',
          width: 1200,
          height: 630,
          alt: `${category.title} - Vape Shop Chandigarh`,
        },
      ],
    },
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);
  const categoryKey = CATEGORY_MAP[slug];

  if (!category || !categoryKey) {
    notFound();
  }

  const filteredProducts = PRODUCTS.filter((p) => p.category === categoryKey);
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
        name: category.title,
        item: `${baseUrl}/category/${category.slug}`,
      },
    ],
  };

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${category.title} - Vape Shop Chandigarh`,
    numberOfItems: filteredProducts.length,
    itemListElement: filteredProducts.map((product, index) => ({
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
            <span className="text-slate-900 font-semibold">{category.title}</span>
          </nav>

          {/* Category Hero */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 mb-10 shadow-xs">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
              <Flame className="w-3.5 h-3.5 text-emerald-600" />
              <span>{filteredProducts.length} Authentic Items In-Stock</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              {category.title} in <span className="text-emerald-600">Chandigarh</span>
            </h1>
            <p className="text-slate-600 text-sm sm:text-base mt-3 max-w-3xl">
              {category.description} Same-day 30-min express delivery across Chandigarh, Mohali &amp; Panchkula.
            </p>
            <div className="flex flex-wrap gap-3 mt-5 text-xs font-semibold text-slate-700">
              <span className="inline-flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                100% QR Verified Genuine
              </span>
              <span className="inline-flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg">
                <Truck className="w-4 h-4 text-emerald-600" />
                30-Min Express Dispatch
              </span>
            </div>
          </div>

          {/* Other Categories Cross-Links */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            <Link
              href="/products"
              className="bg-white hover:bg-emerald-600 hover:text-white text-slate-700 border border-slate-200 text-xs font-bold px-3.5 py-2 rounded-xl transition-colors"
            >
              All ({PRODUCTS.length})
            </Link>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`/category/${cat.slug}`}
                className={`text-xs font-bold px-3.5 py-2 rounded-xl border transition-colors ${
                  cat.slug === category.slug
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-white hover:bg-emerald-600 hover:text-white text-slate-700 border-slate-200'
                }`}
              >
                {cat.title}
              </Link>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {filteredProducts.map((product) => (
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
