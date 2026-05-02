"use client";
import { useState } from "react";

type PageType = "home" | "workouts" | "progress" | "diet" | "contact";

export default function Page(){
  const [page,setPage]=useState<PageType>("home");

  const img: Record<PageType,string>={
    home:"https://images.unsplash.com/photo-1558611848-73f7eb4001a1",
    workouts:"https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b",
    progress:"https://images.unsplash.com/photo-1554284126-aa88f22d8b74",
    diet:"https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
    contact:"https://images.unsplash.com/photo-1517245386807-bb43f82c33c4"
  };

  return(
    <div className="min-h-screen flex flex-col bg-gray-900 text-white">
      <nav className="flex justify-between p-4 bg-black">
        <h1>Fitness</h1>
        <div className="flex gap-6">
          {(["home","workouts","progress","diet","contact"] as PageType[]).map(p=>(
            <button key={p} onClick={()=>setPage(p)}>{p}</button>
          ))}
        </div>
      </nav>

      <div className="flex-1 p-6">
        <img src={img[page]} className="rounded"/>
      </div>

      <footer className="text-center p-4 bg-black mt-auto">© 2026</footer>
    </div>
  );
}