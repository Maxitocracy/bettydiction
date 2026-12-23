
function ProductCard({ product }) {
  return (
    <article className="group rounded-xl border border-[#E9E3D8] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A15B]/50 hover:shadow-xl">

      {/* Product Image */}
      <div className="mb-6 h-52 overflow-hidden rounded-lg bg-[#E9E3D8]">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Product Category */}
      <div>
        <span className="inline-block rounded-full bg-[#E9E3D8] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#8A6D36]">
          {product.category}
        </span>

        <h3 className="mt-3 text-xl font-semibold text-[#172638]">
          {product.name}
        </h3>
      </div>

      {/* Product Description */}
      <p className="mt-3 text-sm leading-7 text-[#555555]">
        {product.description}
      </p>

      {/* Price and Purchase Button */}
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        {/* Product Price */}
        <div className="flex items-baseline gap-2 whitespace-nowrap">
          <span className="text-2xl font-bold text-[#172638]">
            {product.priceLabel
              ? product.priceLabel
              : `₦${product.price.toLocaleString('en-NG')}`}
          </span>

          {product.subscription === 'Monthly' && (
            <span className="text-sm text-[#8A6D36]">
              / month
            </span>
          )}

          {product.subscription === 'One-time' && (
            <span className="text-sm text-[#8A6D36]">
              one-time payment
            </span>
          )}
        </div>

        {/* Purchase Button */}
        {product.paymentLink ? (
          <a
            href={product.paymentLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-md bg-[#172638] px-5 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-[#C5A15B] sm:w-auto"
          >
            {product.buttonLabel ? product.buttonLabel : 'Purchase Resource →'}
          </a>
        ) : (
          <button
            type="button"
            disabled
            className="w-full cursor-not-allowed rounded-md bg-[#E9E3D8] px-5 py-3 text-sm font-medium text-[#777777] sm:w-auto"
          >
            Coming Soon
          </button>
        )}

      </div>
    </article>
  )
}

export default ProductCard
