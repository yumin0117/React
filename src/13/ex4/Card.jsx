import React, { useState } from "react";
import "./Card.css";

function Card({ title, imageUrl, children }) {
    const [isFavorite, setIsFavorite] = useState(false);

    const toggleFavorite = (e) => {
        e.stopPropagation();
        setIsFavorite(!isFavorite);
    };

    return (
        <div className="Card">
            <div className="Card-image-container">
                <img src={imageUrl} alt={title} className="Card-image" />

                <button className="Card-favorite-btn" onClick={toggleFavorite}>
                    <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M16 28.016l-.13-.105c-6.84-5.59-11.37-9.52-11.37-14.411 0-3.953 3.09-7.043 7.043-7.043 2.11 0 4.195.996 5.457 2.651 1.262-1.655 3.348-2.651 5.457-2.651 3.953 0 7.043 3.09 7.043 7.043 0 4.891-4.53 8.82-11.37 14.411l-.13.105z"
                            fill={isFavorite ? "#ff385c" : "rgba(0, 0, 0, 0.5)"}
                            stroke="#ffffff"
                            strokeWidth="2.5"
                        />
                    </svg>
                </button>
            </div>

            <div className="Card-content">
                <h3 className="Card-title">{title}</h3>
                {children}
            </div>
        </div>
    );
}

export default Card;