import React from 'react';
import { PRODUCT_LIST } from '../data/ProductData';

const ProductCard = (props) => {
  return (
    <div className="fashion-card">
      {props.isBestSeller && (
        <div className="bestseller-badge">{props.isBestSeller}</div>
      )}
      <div className="fashion-image-container">
        <img src={props.image} alt={props.title} />
      </div>
      <div className="fashion-info">
        <div>
          <div className="fashion-title">{props.title}</div>
          <p className="fashion-brand">แบรนด์: {props.author}</p>
        </div>
        <div className="fashion-footer">
          <div className="stock-status">
            <p className="stock-count">คลัง: {props.stock} ชิ้น</p>
            {props.stock > 0 ? (
              <span className="badge-ready">พร้อมขาย</span>
            ) : (
              <span className="badge-empty">สินค้าหมด</span>
            )}
          </div>
          <p className="release-date">วันที่วางจำหน่าย: {props.publishDate}</p>
        </div>
      </div>
    </div>
  );
};

export const ProductList = () => {
  return (
    <div className="fashion-section">
      <div className="fashion-grid">
        {PRODUCT_LIST.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </div>
  );
};