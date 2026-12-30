import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./products.css";

export default function Products() {
  const [products, setProducts] = useState([]);

  const loadProducts = async () => {
    try {
      const res = await fetch("http://localhost:7000/api/prokats/getprokats");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Удалить фотоаппарат из проката?")) return;
    try {
      const res = await fetch(`http://localhost:7000/api/prokats/deleteprokat/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      if (!res.ok) throw new Error("Ошибка удаления фотоаппарата");
      alert("Фотоаппарат удалён");
      loadProducts();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="cards">
      <div className="container">
        <h2>Прокат фотоаппаратов</h2>
        <Link to="/addproduct" className="products_add-link">Добавить фотоаппарат</Link>
        <div className="container__cards">
          {products.map((p) => (
            <div key={p._id} className="card">
              <div className="card__top">
                <div className="card__img">
                  <img
                    src={p.images && p.images.length > 0 ? `http://localhost:7000${p.images[0]}` : "https://via.placeholder.com/200?text=Фотоаппарат"}
                    alt={p.name}
                  />
                </div>
                <span className="card__label">{p.status}</span>
              </div>
              <div className="card__bottom">
                <h3 className="card__title">{p.name}</h3>
                <p>Бренд: {p.brand}</p>
                <div className="card__prices">
                  <div className="card__price card__price--discount">{p.pricePerDay} ₽/день</div>
                </div>
                <div className="products_actions">
                  <Link to={`/product/${p._id}`} className="products_open-link">Открыть</Link>
                  <button className="products_delete-btn" onClick={() => handleDelete(p._id)}>Удалить</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}