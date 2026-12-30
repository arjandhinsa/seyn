// Every page on the site: address, title, description, page. Product pages come from products.js.
import * as about from './content/about'
import * as home from './content/home'
import * as privacy from './content/privacy'
import { products } from './content/products'
import { notFound as missing } from './content/site'
import { About } from './pages/About'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { Privacy } from './pages/Privacy'
import { Product } from './pages/Product'
import { plain } from './parts/Words'

export const routes = [
  { path: '/', title: home.title, description: home.description, page: Home },
  ...products.map((product) => ({
    path: `/${product.slug}`,
    title: `${product.name}: ${plain(product.question)}`,
    description: `${product.summary} ${product.status}.`,
    page: Product,
    product,
  })),
  { path: '/about', title: about.title, description: about.description, page: About },
  { path: '/privacy', title: privacy.title, description: privacy.description, page: Privacy },
]

// Not in the list above, so it stays out of the menu and sitemap.
export const notFound = { path: null, title: missing.title, description: missing.description, page: NotFound }

export const routeFor = (path) => routes.find((r) => r.path === (path.replace(/\/+$/, '') || '/')) ?? notFound
