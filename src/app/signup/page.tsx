"use client";
import { useState } from "react";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleSubmit = async () => {
    await fetch("/api/signup", {
      method: "POST",
      body: JSON.stringify(form)
    });
    alert("User created!");
  };

  return (
    <div>
      <h1>Signup</h1>
      <input placeholder="Name" onChange={e => setForm({...form, name: e.target.value})}/>
      <input placeholder="Email" onChange={e => setForm({...form, email: e.target.value})}/>
      <input placeholder="Password" onChange={e => setForm({...form, password: e.target.value})}/>
      <button onClick={handleSubmit}>Signup</button>
    </div>
  );
}