import React from "react";
import { useState } from "react";
import "./App.css";
import Header from "./Header.tsx";

function App(){
  const list: string[] = ["Main", "Calculate", "Options","About"];
  return (
    <div>
      <h1 className="text-4xl italic text-center font-bold text-shadow-2xs">
        Welcome to My App
        </h1>
      <ul className="listcontain">
        {list.map((lists) => (
          <li key={lists} className="li">{lists}</li>
        ))}
      </ul><br />
      <Header />
    </div>
  )
}


export default App;