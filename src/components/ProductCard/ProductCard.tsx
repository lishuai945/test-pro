import Card from '../Card';
import './ProductCard.css';

interface ProductCardProps {
  image?: string;
  name: string;
  description?: string;
  price?: string;
  originalPrice?: string;
  onClick?: () => void;
  horizontal?: boolean;
  className?: string;
}

export default function ProductCard({
  image,
  name,
  description,
  price,
  originalPrice,
  onClick,
  horizontal = false,
  className = '',
}: ProductCardProps) {
  return (
    <Card
      variant="elevated"
      padding="none"
      onClick={onClick}
      className={`product-card ${horizontal ? 'product-card--horizontal' : ''} ${className}`}
    >
      <div className="product-card__image-wrap">
        <div className="product-card__image" style={{ backgroundColor: image ? undefined : '#f0f2f5' }}>
          {image ? (
            <img src={image} alt={name} />
          ) : (
            <span className="material-symbols-rounded product-card__placeholder">shopping_bag</span>
          )}
        </div>
      </div>
      <div className="product-card__info">
        <h3 className="product-card__name">{name}</h3>
        {description && <p className="product-card__desc">{description}</p>}
        {price && (
          <div className="product-card__price-row">
            <span className="product-card__price">¥{price}</span>
            {originalPrice && (
              <span className="product-card__original">¥{originalPrice}</span>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}
