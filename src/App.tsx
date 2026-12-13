import React, {useCallback, useEffect, useState} from 'react';
import type {AppRoute} from './config/brandMedia';
import {Footer} from './components/Footer';
import {Navbar} from './components/Navbar';
import {FlakeFlooringPage} from './pages/FlakeFlooringPage';
import {HomePage} from './pages/HomePage';
import {OwnerWorkContactPage} from './pages/OwnerWorkContactPage';
import {PressureWashingPage} from './pages/PressureWashingPage';

const ROUTE_META: Record<AppRoute, {title: string; description: string}> = {
  '/': {
    title: 'El Mago — Flake Flooring & Pressure Washing | Las Vegas, NV',
    description:
      'Garage flake flooring and residential & commercial pressure washing in Las Vegas, Nevada. Loading docks, driveways, and garages. DM @el_mago_lv for free estimates.',
  },
  '/flake-flooring': {
    title: 'Garage Flake Flooring Las Vegas | El Mago (@el_mago_lv)',
    description:
      'Decorative vinyl flake epoxy garage floors in Las Vegas, Nevada. Upgrade concrete garages with El Mago. Request a free estimate today.',
  },
  '/pressure-washing': {
    title: 'Residential & Commercial Pressure Washing Las Vegas | El Mago',
    description:
      'Driveway pressure washing, garage cleaning, and commercial loading dock cleaning in Las Vegas, Nevada. Request a free estimate from El Mago.',
  },
  '/our-work': {
    title: 'Owner Showcase, Our Work & Free Estimate | El Mago Las Vegas',
    description:
      'Meet El Mago (@el_mago_lv) in Las Vegas, Nevada. Explore garage flake flooring and pressure washing projects and request your free estimate.',
  },
};

function parseRoute(pathname: string): AppRoute {
  const clean = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (clean === '/flake-flooring') return '/flake-flooring';
  if (clean === '/pressure-washing') return '/pressure-washing';
  if (clean === '/our-work' || clean === '/contact' || clean === '/owner') return '/our-work';
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseRoute(window.location.pathname));

  useEffect(() => {
    const meta = ROUTE_META[route];
    document.title = meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', meta.description);
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((nextRoute: AppRoute, hash?: string) => {
    const targetUrl = hash ? `${nextRoute}${hash}` : nextRoute;
    if (window.location.pathname !== nextRoute || window.location.hash !== (hash || '')) {
      window.history.pushState({}, '', targetUrl);
    }
    setRoute(nextRoute);

    window.requestAnimationFrame(() => {
      if (hash) {
        const id = hash.replace('#', '');
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({behavior: 'smooth', block: 'start'});
          return;
        }
      }
      window.scrollTo({top: 0, behavior: 'smooth'});
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#101216] text-white">
      <Navbar currentRoute={route} onNavigate={navigate} />

      <main className="flex-1">
        {route === '/' && <HomePage onNavigate={navigate} />}
        {route === '/flake-flooring' && <FlakeFlooringPage onNavigate={navigate} />}
        {route === '/pressure-washing' && <PressureWashingPage onNavigate={navigate} />}
        {route === '/our-work' && <OwnerWorkContactPage onNavigate={navigate} />}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
