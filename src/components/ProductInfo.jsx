import React from 'react';
import { PRODUCT_LIST } from '../data/ProductData';

export const ProductList = () => {
  return (
    <div className="fashion-section">
      <h2>👕 รายการสินค้า</h2>
      <div className="fashion-grid">
        {PRODUCT_LIST.map((product) => (
          <div key={product.id} className="fashion-card">
            {product.isBestSeller && (
              <div className="bestseller-badge">🔥 สินค้าขายดี</div>
            )}
            <div className="fashion-image-container">
              <img src={product.image} alt={product.title} />
            </div>
            <div className="fashion-info">
              <div>
                <div className="fashion-title">{product.title}</div>
                <p className="fashion-brand">แบรนด์: {product.brand}</p>
              </div>
              <div className="fashion-footer">
                <div className="stock-status">
                  <p className="stock-count">คลัง: {product.stock} ชิ้น</p>
                  {product.stock > 0 ? (
                    <span className="badge-ready">🟢 พร้อมขาย</span>
                  ) : (
                    <span className="badge-empty">🔴 สินค้าหมด</span>
                  )}
                </div>
                <p className="release-date">วันที่วางจำหน่าย: {product.releaseDate}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};