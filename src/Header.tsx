import img from "./assets/3009_01.jpg";
import img2 from "./assets/osaka castle.jpg";
import img3 from "./assets/kyoto.webp"
import img4 from "./assets/fuji.jpg";
import "./App.css"
import { useState } from "react";


export default function Header() {
    const images:string[] = [
        img,
        img2,
        img3,
        img4
    ];
    const [index,setIndex] = useState<number>(0);

    const nextImage = () => {
        setIndex((prev) => (prev + 1) % images.length);
    };
    const prevImage = () => {
        setIndex((prev) => prev === 0 ? images.length -1 : prev -1);
    };
    return (
        <div style={{textAlign: "center"}}>
            <h2>Beautiful Place In Japan</h2>
            <img src={images[index]} alt="Description" width="700" height="500" className="header-image"/>
               <div style={{ marginTop:"10px", display:"flex", justifyContent:"center", gap: "15px"}}>
                <button onClick={prevImage} className="Image-button">Previous</button>
                <button onClick={nextImage} className="Image-button">Next</button>
             </div>
              <div style={{ marginTop:"15px"}}>
                {images.map((_, i) => (
                    <span key={i} onClick={() => setIndex(i)} style={{ fontSize:"24px", cursor:"pointer", margin:"0 5px", color: i === index ? "black" : "gray" }}>

                        {i === index ? "•" : "◦"}
                    </span>
                ))}
             </div>
       </div>
    );
}