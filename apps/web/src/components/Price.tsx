import { formatPrice, toCents, type ProductCard, type SizePrice } from '@od/shared';

const money = (value: string) => formatPrice(toCents(value));

/** A short price for tight spaces: "$40" for whole dollars, "$40.50" otherwise. */
export function shortPrice(value: string): string {
  const [whole = '0', cents = '00'] = Number(value).toFixed(2).split('.');
  return cents === '00' ? `$${whole}` : `$${whole}.${cents}`;
}

/** Each size's price on one line, for example "Single $40  Double $50  King $60". */
export function SizePrices({ sizes }: { sizes: SizePrice[] }) {
  return (
    <dl className="size-prices">
      {sizes.map(({ size, price }) => (
        <div key={size}>
          <dt>{size}</dt>
          <dd>{shortPrice(price)}</dd>
        </div>
      ))}
    </dl>
  );
}

/** The price block used on cards and the product page. No price means "request a quote". */
export function Price({
  product,
  className = '',
}: {
  product: Pick<ProductCard, 'price' | 'wasPrice' | 'priceMax'>;
  className?: string;
}) {
  if (product.price === null) {
    return <p className={`price price-quote ${className}`}>Price on request</p>;
  }
  if (product.wasPrice) {
    return (
      <p className={`price ${className}`}>
        <span className="price-sale">
          <span className="visually-hidden">Sale price </span>
          {money(product.price)}
        </span>
        <del className="price-was">
          <span className="visually-hidden">Was </span>
          {money(product.wasPrice)}
        </del>
      </p>
    );
  }
  if (product.priceMax) {
    return (
      <p className={`price ${className}`}>
        <span className="price-from">From </span>
        {money(product.price)}
      </p>
    );
  }
  return <p className={`price ${className}`}>{money(product.price)}</p>;
}

/**
 * Stock in words and colour, never colour alone. Real numbers only: the exact
 * count ("3 left"), or "Arriving soon" for a product that is on its way.
 */
export function StockStatus({
  product,
}: {
  product: Pick<ProductCard, 'stockStatus' | 'stock' | 'price' | 'availability'>;
}) {
  if (product.availability === 'arriving_soon') {
    return <p className="stock stock-arriving">Arriving soon</p>;
  }
  if (product.price === null) return null;
  return (
    <p className={`stock stock-${product.stockStatus}`}>
      {product.stockStatus === 'out_of_stock' ? 'Out of stock' : `${product.stock} left`}
    </p>
  );
}
