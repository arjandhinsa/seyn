import { band } from '../content/home'
import { products } from '../content/products'
import { Band } from '../parts/Band'
import { Opening } from '../parts/Opening'
import { ProductBand } from '../parts/ProductBand'

// One idea to a screen: the line, each product with its puzzle, the ending.
export function Home() {
  return (
    <>
      <Opening />

      {products.map((product, i) => (
        <ProductBand product={product} dark={i % 2 === 1} flip={i % 2 === 1} key={product.slug} />
      ))}

      <Band {...band} />
    </>
  )
}
