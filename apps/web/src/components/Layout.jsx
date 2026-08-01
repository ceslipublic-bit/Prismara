import React, { useState, Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Header from './Header.jsx';
import { getOrganizationSchema, getPersonSchema, getWebsiteSchema, toJsonLdGraph } from '@/lib/structuredData.js';

// Lazy load non-critical layout elements
const Footer = React.lazy(() => import('./Footer.jsx'));
const ShoppingCart = React.lazy(() => import('./ShoppingCart.jsx'));

// Site-wide JSON-LD: Organization, Person (creator), and WebSite nodes.
// Rendered once here so every route (via <Outlet>) carries this baseline
// structured data without each page needing to repeat it.
const siteWideJsonLd = toJsonLdGraph(getOrganizationSchema(), getPersonSchema(), getWebsiteSchema());

const Layout = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background pb-24 relative">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(siteWideJsonLd)}</script>
      </Helmet>
      <Header setIsCartOpen={setIsCartOpen} />
      <main className="flex-1 flex flex-col w-full relative z-0">
        <Outlet />
      </main>
      
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
      
      <Suspense fallback={null}>
        <ShoppingCart isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />
      </Suspense>
    </div>
  );
};

export default Layout;