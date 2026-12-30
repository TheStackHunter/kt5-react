import React, { useState } from "react";
import "./authorization.css";

function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Заполните все поля!");
      return;
    }

    const data = { email, password };
    try {
      const response = await fetch("http://localhost:7000/api/user/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Ошибка при авторизации");
      }

      localStorage.setItem("token", result.token);
      alert("Вход выполнен успешно!");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="auth_page">
      <div className="auth_box">
        <h2>Вход в прокат фотоаппаратов</h2>
        <div className="auth_field">
          <label>Введите почту</label>
          <input type="email" placeholder="Почта" onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="auth_field">
          <label>Введите пароль</label>
          <input type="password" placeholder="Пароль" onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button className="auth_btn" onClick={handleLogin}>Войти</button>
      </div>
    </div>
  );
}

export default Auth;