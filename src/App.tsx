import { useState } from "react";
import "./App.css";
import Header from "./Header.tsx";
import Center from "./center.tsx";
import Travel from "./option.tsx";

function App(){
  const list: string[] = ["Main", "Calculate","About"];
  const [selected, setSelected] = useState<string>("");
  const handleClick = (items: string) => {
    setSelected(items);
  };

  const renderContent = () => {
    switch (selected) {
      case "Main":
        return <Header />;
      case "Calculate":
        return <Center />;
      case "About":
        return <Travel />;
      default:
        return <Header />;
    }
  };

  return (
    <div>
      <h1 className="text-4xl italic text-center font-bold text-shadow-2xs">
        Welcome to My App
        </h1>
      <ul className="listcontain">
        {list.map((lists) => (
          <li key={lists} className="li" onClick={() => handleClick(lists)}>
            {lists}
          </li>
        ))}
      </ul>
      <br />
      {renderContent()}
      <Center />
      <Travel />
    </div>
  )
}


export default App;