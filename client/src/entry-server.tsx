import React from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './Redux/Store';

import Home from './Pages/Home';
import Spaces365 from './Pages/Spaces365';
import SolutionsUseCases from './Pages/SolutionsUseCases';
import CSuite from './Pages/CSuite';
import HDRender from './Pages/HDRender';
import PricePage from './Pages/Pricing';
import WhitepaperPage from './Pages/Whitepaper/WhitepaperPage';
import Demos from './Pages/Demos';
import Team from './Pages/Company/Team';
import BookDemo from './Pages/BookDemo/BookDemo';

import { Nav } from './Components/Nav/Nav';
import Footer from './Components/Footer/Footer';

import { type RouteMeta, ROUTES_METADATA } from './Common/routesMetadata';
import { CSUITE_ROLE_IDS } from './Common/csuiteRoles';
export type { RouteMeta };
export { ROUTES_METADATA };

const routeComponentMap: Record<string, React.ReactElement> = {
  '/': <Home />,
  '/spaces365-platform': <Spaces365 />,
  '/solutions-use-cases': <SolutionsUseCases />,
  '/c-suite': <CSuite />,
  '/hd-render': <HDRender />,
  '/pricing': <PricePage />,
  '/executive-brief': <WhitepaperPage />,
  '/demos': <Demos />,
  '/team': <Team />,
  '/book-demo': <BookDemo />,
  ...Object.fromEntries(CSUITE_ROLE_IDS.map((id) => [`/c-suite/${id}`, <CSuite />])),
};

export function render(url: string): { html: string; meta: RouteMeta } {
  const normalizedUrl = url.endsWith('/') && url.length > 1 ? url.slice(0, -1) : url;
  const pageElement = routeComponentMap[normalizedUrl] || <Home />;
  const meta = ROUTES_METADATA[normalizedUrl] || ROUTES_METADATA['/'];

  const html = renderToString(
    <Provider store={store}>
      <MemoryRouter initialEntries={[normalizedUrl]}>
        <Nav />
        {pageElement}
        <Footer />
      </MemoryRouter>
    </Provider>
  );

  return { html, meta };
}
