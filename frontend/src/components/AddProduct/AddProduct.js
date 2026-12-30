import React, { useEffect, useState } from "react";
import "./addProduct.css";

export default function AddProduct() {
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [pricePerDay, setPricePerDay] = useState("");
  const [status, setStatus] = useState("available");
  const [images, setImages] = useState(null);
  const [categoryId, setCategoryId] = useState("");
  const [userId, setUserId] = useState("");
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("http://localhost:7000/api/categories/allcategories")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error(err));
  }, []);

  const handleAddProduct = async () => {
    if (!name || !brand || !pricePerDay || !status || !images || !categoryId || !userId) {
      alert("Заполните все данные о фотоаппарате");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("brand", brand);
    formData.append("pricePerDay", pricePerDay);
    formData.append("status", status);
    formData.append("categoryId", categoryId);
    formData.append("userId", userId);
    formData.append("images", images);

    try {
      const response = await fetch("http://localhost:7000/api/prokats/addprokat", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Ошибка при добавлении фотоаппарата");
      }

      alert("Фотоаппарат успешно добавлен в прокат");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="addproduct_box">
      <h1>Добавление фотоаппарата в прокат</h1>
      <div className="addproduct_field">
        <label>Модель фотоаппарата</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Canon EOS R6" />
      </div>
      <div className="addproduct_field">
        <label>Бренд</label>
        <input type="text" value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="Canon / Nikon / Sony" />
      </div>
      <div className="addproduct_field">
        <label>Цена аренды за день (₽)</label>
        <input type="number" value={pricePerDay} onChange={(e) => setPricePerDay(e.target.value)} placeholder="Цена за день" />
      </div>
      <div className="addproduct_field">
        <label>Фото фотоаппарата</label>
        <input type="file" onChange={(e) => setImages(e.target.files[0])} />
      </div>
      <div className="addproduct_field">
        <label>Статус проката</label>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="available">Доступен (available)</option>
          <option value="rented">В аренде (rented)</option>
          <option value="maintenance">На обслуживании (maintenance)</option>
        </select>
      </div>
      <div className="addproduct_field">
        <label>Категория</label>
        <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
          <option value="">Выберите категорию</option>
          {categories.map((c) => (
            <option key={c._id} value={c._id}>{c.name}</option>
          ))}
        </select>
      </div>
      <div className="addproduct_field">
        <label>ID пользователя (владельца)</label>
        <input type="text" value={userId} onChange={(e) => setUserId(e.target.value)} placeholder="ID пользователя" />
      </div>
      <button className="addproduct_btn" onClick={handleAddProduct}>Добавить фотоаппарат</button>
    </div>
  );
}