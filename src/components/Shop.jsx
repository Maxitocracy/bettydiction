
import products from '../data/products'
import ProductCard from './ProductCard'

function Shop() {
  return (
    <section id="shop" className="bg-[#F8F6F0] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">

        {/* Section Heading */}
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A15B]">
            Learning Resources
          </span>

          <h2 className="mt-5 text-4xl font-semibold tracking-tight text-[#172638] md:text-5xl">
            Resources for your
            <span className="mt-2 block font-serif italic text-[#C5A15B]">
              learning journey.
            </span>
          </h2>

          <p className="mt-6 text-base leading-8 text-[#555555]">
            Explore practical learning materials designed to help you
            improve your English, strengthen your communication skills
            and grow in confidence.
          </p>
        </div>

        {/* Product Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </div>
    </section>
  )
}

export default Shop
