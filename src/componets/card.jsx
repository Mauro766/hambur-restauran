import '../css/card.css';

export default function Card({ image, title, subtitle, price, tag }) {
    return (
        <div className="card-container">
            {/* Top Left Tag */}
            {tag && <div className="card-tag">{tag}</div>}
            
            {/* Main Image */}
            <div className="card-image-wrapper">
                <img className="card-image" src={image || "/img.png"} alt={title} />
            </div>
            
            {/* Bottom Dark Section */}
            <div className="card-bottom">
                {/* Shopping Cart Bump */}
                <div className="card-bump">
                    <img src="/Shopping-card-piel.png" alt="Add to cart" />
                </div>
                
                {/* Text and Price */}
                <div className="card-info">
                    <div className="card-text">
                        <h3 className="card-title">{title}</h3>
                        <p className="card-subtitle">{subtitle}</p>
                    </div>
                    <div className="card-price">{price}</div>
                </div>
            </div>
        </div>
    )
}