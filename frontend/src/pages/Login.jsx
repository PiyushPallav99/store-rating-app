
import api from "../services/api";
import { useState } from "react";

export default function Login(){
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");

  const login=async()=>{
    const res=await api.post("/auth/login",{ email,password });
    alert("Logged in as "+res.data.role);
  };

  return (
    <>
      <input placeholder="Email" onChange={e=>setEmail(e.target.value)} />
      <input placeholder="Password" type="password" onChange={e=>setPassword(e.target.value)} />
      <button onClick={login}>Login</button>
    </>
  );
}
